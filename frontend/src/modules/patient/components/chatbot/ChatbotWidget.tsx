import { Children, isValidElement, type ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import ReactMarkdown, { type Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import type { ChatbotMessage, ChatSessionHandle } from '../../../../services/chatbot';
import { ChatbotRequestError, readChatSession, revokeChatSession, saveChatSession, sendChatMessage } from '../../../../services/chatbot';
import '../../../../styles/chatbot-widget.css';

interface ChatbotWidgetProps {
  open: boolean;
  onClose: () => void;
  userId?: string | null;
  accessToken?: string | null;
  refreshAccessToken?: () => Promise<string | null>;
}

let msgIdCounter = 0;
function newId() {
  return `msg-${++msgIdCounter}`;
}

function responseStateLabel(type?: ChatbotMessage['responseType'], safetyLevel?: string | null): string | null {
  switch (type) {
    case 'safety_alert': return safetyLevel === 'emergency' ? 'Cảnh báo khẩn cấp' : 'Cảnh báo an toàn';
    case 'clarification': return 'Cần bạn làm rõ';
    case 'retrieval_empty':
    case 'below_threshold': return 'Chưa đủ cơ sở để trả lời';
    case 'provider_incomplete':
    case 'incomplete_evidence': return 'Câu trả lời chưa hoàn tất';
    case 'missing_context': return 'Không có ngữ cảnh để trả lời';
    case 'generator_refusal': return 'Trợ lý chưa thể trả lời';
    case 'out_of_scope': return 'Câu hỏi nằm ngoài phạm vi hỗ trợ';
    case 'service_error': return 'Trợ lý đang gặp sự cố';
    default: return null;
  }
}

function safeMarkdownUrl(value: string): string {
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed.href : '';
  } catch {
    return '';
  }
}

function elementChildren(node: ReactNode): ReactNode[] {
  return isValidElement<{ children?: ReactNode }>(node) ? Children.toArray(node.props.children) : [];
}

function ComparisonTable({ children }: { children?: ReactNode }) {
  const sections = Children.toArray(children);
  const [head, ...body] = sections;
  const headers = elementChildren(elementChildren(head)[0]).map(cell => elementChildren(cell));
  const rows = body.flatMap(section => elementChildren(section));
  if (!headers.length || !rows.length) return <table>{children}</table>;

  return (
    <>
      <div className="chatbot-markdown-table-wrap">
        <table>{children}</table>
      </div>
      <div className="chatbot-comparison-cards" role="region" aria-label="Bảng so sánh">
        {rows.map((row, rowIndex) => (
          <dl key={rowIndex}>
            {elementChildren(row).map((cell, colIndex) => (
              <div key={colIndex}>
                <dt>{headers[colIndex]}</dt>
                <dd>{elementChildren(cell)}</dd>
              </div>
            ))}
          </dl>
        ))}
      </div>
    </>
  );
}

const markdownComponents: Components = {
  a: ({ href, children }) => href
    ? <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
    : <>{children}</>,
  img: () => null,
  table: ({ children }) => <ComparisonTable>{children}</ComparisonTable>,
};

const GREETING: ChatbotMessage = {
  id: 'greeting',
  role: 'assistant',
  text: 'Chào bạn! Mình có thể giúp bạn tìm hiểu về thai kỳ, chăm sóc sau sinh và trẻ sơ sinh. Bạn muốn hỏi điều gì?',
  timestamp: new Date(),
};

export function ChatbotWidget({ open, onClose, userId = null, accessToken = null, refreshAccessToken }: ChatbotWidgetProps) {
  const [messages, setMessages] = useState<ChatbotMessage[]>([GREETING]);
  const [chatSession, setChatSession] = useState<ChatSessionHandle | null>(() => readChatSession(userId));
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [retryAvailable, setRetryAvailable] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const widgetRef = useRef<HTMLDivElement>(null);
  const requestControllerRef = useRef<AbortController | null>(null);
  const conversationEpochRef = useRef(0);
  const lastUserMessageRef = useRef('');

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (open) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, open]);

  // Focus input when opened
  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [open]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !widgetRef.current) return;
      const focusable = [...widgetRef.current.querySelectorAll<HTMLElement>(
        'button:not(:disabled), textarea:not(:disabled), a[href], [tabindex]:not([tabindex="-1"])',
      )].filter((element) => element.getClientRects().length > 0);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && (document.activeElement === first || !widgetRef.current.contains(document.activeElement))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (document.activeElement === last || !widgetRef.current.contains(document.activeElement))) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, onClose]);

  const submitMessage = useCallback(async (message: string, retry = false) => {
    const trimmed = message.trim();
    if (!trimmed || loading) return;

    if (!retry) {
      const userMsg: ChatbotMessage = {
        id: newId(),
        role: 'user',
        text: trimmed,
        timestamp: new Date(),
      };
      lastUserMessageRef.current = trimmed;
      setMessages((prev) => [...prev, userMsg]);
      setInput('');
    }
    setError(null);
    setRetryAvailable(false);
    setLoading(true);
    const requestEpoch = conversationEpochRef.current;
    const controller = new AbortController();
    requestControllerRef.current = controller;
    const activeSession = chatSession ?? {
      conversationId: globalThis.crypto.randomUUID(),
      ...(accessToken ? {} : { guestSessionToken: globalThis.crypto.randomUUID() }),
    };
    if (!chatSession) {
      setChatSession(activeSession);
      saveChatSession(userId, activeSession);
    }

    try {
      const response = await sendChatMessage(trimmed, {
        accessToken,
        refreshAccessToken,
        session: activeSession,
        signal: controller.signal,
      });
      if (requestEpoch !== conversationEpochRef.current) return;
      const nextSession: ChatSessionHandle = {
        conversationId: response.conversation_id ?? activeSession.conversationId,
        guestSessionToken: activeSession.guestSessionToken ?? response.guest_session_token,
      };
      setChatSession(nextSession);
      saveChatSession(userId, nextSession);
      const botMsg: ChatbotMessage = {
        id: newId(),
        role: 'assistant',
        text: response.answer,
        insufficient: response.insufficient_evidence,
        responseType: response.response_type,
        safetyLevel: response.safety_level,
        requestId: response.request_id,
        timestamp: new Date(),
      };
      setMessages((prev) => [
        ...(retry && prev.at(-1)?.responseType === 'provider_incomplete' ? prev.slice(0, -1) : prev),
        botMsg,
      ]);
    } catch (err: unknown) {
      if (requestEpoch !== conversationEpochRef.current || controller.signal.aborted) return;
      const msg = err instanceof ChatbotRequestError && err.requestId
        ? `${err.message} (M\u00e3 y\u00eau c\u1ea7u: ${err.requestId})`
        : err instanceof Error ? err.message : 'Có lỗi xảy ra. Vui lòng thử lại.';
      setError(msg);
      setRetryAvailable(true);
    } finally {
      if (requestEpoch === conversationEpochRef.current) setLoading(false);
      if (requestControllerRef.current === controller) requestControllerRef.current = null;
    }
  }, [loading, chatSession, userId, accessToken, refreshAccessToken]);

  const handleSend = useCallback(() => { void submitMessage(input); }, [input, submitMessage]);

  const handleRetry = useCallback(() => {
    if (lastUserMessageRef.current) void submitMessage(lastUserMessageRef.current, true);
  }, [submitMessage]);

  const handleStop = useCallback(() => {
    requestControllerRef.current?.abort();
    setLoading(false);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleClear = () => {
    conversationEpochRef.current += 1;
    requestControllerRef.current?.abort();
    requestControllerRef.current = null;
    void revokeChatSession(userId, accessToken);
    setChatSession(null);
    setLoading(false);
    setMessages([GREETING]);
    setError(null);
    setRetryAvailable(false);
    setInput('');
    lastUserMessageRef.current = '';
  };

  if (!open) return null;

  return (
    <div
      className="chatbot-widget"
      id="chatbot-widget-dialog"
      role="dialog"
      aria-label="Trợ lý ảo chăm sóc sức khỏe"
      aria-modal="true"
      aria-describedby="chatbot-widget-disclaimer"
      aria-busy={loading}
      ref={widgetRef}
    >
      {/* Header */}
      <div className="chatbot-widget-header">
        <div className="chatbot-widget-header-info">
          <div
            className="chatbot-widget-avatar"
            aria-hidden="true"
            style={{ overflow: 'hidden' }}
          >
            <span
              style={{
                width: 32,
                height: 32,
                display: 'block',
                backgroundImage: 'url(/mascots/crt-directions.webp)',
                backgroundSize: '300% 300%',
                backgroundPosition: '50% 50%',
                backgroundRepeat: 'no-repeat',
              }}
            />
          </div>
          <div>
            <strong>Trợ lý ảo</strong>
            <span className="chatbot-widget-status">
              <i className="chatbot-status-dot" aria-hidden="true" />
              Sẵn sàng hỗ trợ
            </span>
          </div>
        </div>
        <div className="chatbot-widget-header-actions">
          <button
            type="button"
            className="chatbot-widget-icon-btn"
            onClick={handleClear}
            title="Cuộc trò chuyện mới"
            aria-label="Cuộc trò chuyện mới"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
              <path d="M3 3v5h5" />
            </svg>
          </button>
          <button
            type="button"
            className="chatbot-widget-icon-btn chatbot-widget-close"
            onClick={onClose}
            title="Đóng"
            aria-label="Đóng trợ lý ảo"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      {/* Messages */}
      <div
        className="chatbot-widget-messages"
        role="log"
        aria-live="polite"
        aria-label="Tin nhắn"
        tabIndex={0}
      >
        {messages.map((msg) => (
          <div key={msg.id} className={`chatbot-msg chatbot-msg--${msg.role}`}>
            {msg.role === 'assistant' && (
              <div className="chatbot-msg-avatar" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M12 2a10 10 0 0 1 10 10c0 5.52-4.48 10-10 10S2 17.52 2 12 6.48 2 12 2Z" />
                  <path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01" />
                </svg>
              </div>
            )}
            <div
              className={`chatbot-msg-bubble ${msg.insufficient ? 'chatbot-msg-bubble--warn' : ''}`}
            >
              {responseStateLabel(msg.responseType, msg.safetyLevel) && (
                <span
                  className="chatbot-msg-state"
                  data-response-type={msg.responseType}
                  data-safety-level={msg.safetyLevel ?? undefined}
                  role={msg.responseType === 'safety_alert' ? 'alert' : 'status'}
                >
                  {responseStateLabel(msg.responseType, msg.safetyLevel)}
                </span>
              )}
              <div className="chatbot-msg-content">
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  skipHtml
                  urlTransform={safeMarkdownUrl}
                  components={markdownComponents}
                >
                  {msg.text}
                </ReactMarkdown>
              </div>
              {msg.responseType === 'provider_incomplete' && msg === messages.at(-1) && !loading && (
                <button type="button" className="chatbot-error-retry" onClick={handleRetry}>Thử lại</button>
              )}
              <time className="chatbot-msg-time">
                {msg.timestamp.toLocaleTimeString('vi-VN', {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </time>
            </div>
          </div>
        ))}

        {/* Loading indicator */}
        {loading && (
          <div
            className="chatbot-msg chatbot-msg--assistant"
            aria-label="Đang xử lý"
          >
            <div className="chatbot-msg-avatar" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M12 2a10 10 0 0 1 10 10c0 5.52-4.48 10-10 10S2 17.52 2 12 6.48 2 12 2Z" />
                <path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01" />
              </svg>
            </div>
            <div
              className="chatbot-msg-bubble chatbot-msg-bubble--loading"
              aria-hidden="true"
            >
              <span />
              <span />
              <span />
            </div>
          </div>
        )}

        {/* Error message */}
        {error && (
          <div className="chatbot-error" role="alert">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <span>{error}</span>
            {retryAvailable && lastUserMessageRef.current && !loading && (
              <button type="button" className="chatbot-error-retry" onClick={handleRetry}>Thử lại</button>
            )}
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input area */}
      <div className="chatbot-widget-input-area">
        <textarea
          ref={inputRef}
          className="chatbot-widget-input"
          placeholder="Nhập câu hỏi của bạn... (Enter để gửi)"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          rows={1}
          disabled={loading}
          aria-label="Nhập câu hỏi"
          maxLength={1000}
        />
        {loading ? (
          <button type="button" className="chatbot-widget-stop" onClick={handleStop} aria-label="Dừng câu trả lời">
            Dừng
          </button>
        ) : (
          <button
            type="button"
            className="chatbot-widget-send"
            onClick={handleSend}
            disabled={!input.trim()}
            aria-label="Gửi câu hỏi"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="m22 2-7 20-4-9-9-4Z" />
              <path d="M22 2 11 13" />
            </svg>
          </button>
        )}
      </div>
      <p className="chatbot-widget-disclaimer" id="chatbot-widget-disclaimer">
        Trợ lý ảo có thể mắc lỗi. Hãy kiểm tra với bác sĩ cho các quyết định y
        tế.
      </p>
    </div>
  );
}
