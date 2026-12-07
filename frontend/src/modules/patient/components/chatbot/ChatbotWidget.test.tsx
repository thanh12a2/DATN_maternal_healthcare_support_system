import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { ChatbotWidget } from './ChatbotWidget';

const mocks = vi.hoisted(() => ({
  send: vi.fn(),
  revoke: vi.fn().mockResolvedValue(undefined),
}));

vi.mock('../../../../services/chatbot', () => ({
  ChatbotRequestError: Error,
  readChatSession: () => null,
  saveChatSession: vi.fn(),
  revokeChatSession: mocks.revoke,
  sendChatMessage: mocks.send,
}));

beforeEach(() => {
  mocks.send.mockReset();
  vi.stubGlobal('crypto', { randomUUID: () => 'test-session' });
  Element.prototype.scrollIntoView = vi.fn();
});

afterEach(() => vi.unstubAllGlobals());

function ask(text: string) {
  fireEvent.change(screen.getByRole('textbox', { name: 'Nhập câu hỏi' }), { target: { value: text } });
  fireEvent.click(screen.getByRole('button', { name: 'Gửi câu hỏi' }));
}

it('renders a comparison table and keeps both labelled values in the narrow layout', async () => {
  mocks.send.mockResolvedValueOnce({ answer: '| Phương án A | Phương án B |\n| --- | --- |\n| Nội dung A | Nội dung B |' });
  render(<ChatbotWidget open onClose={vi.fn()} />);
  ask('So sánh');
  const desktop = await screen.findByRole('table');
  expect(within(desktop).getByRole('columnheader', { name: 'Phương án A' })).toBeInTheDocument();
  const mobile = document.querySelector('.chatbot-comparison-cards') as HTMLElement;
  expect(within(mobile).getByText('Phương án A').tagName).toBe('DT');
  expect(within(mobile).getByText('Nội dung A').tagName).toBe('DD');
  expect(within(mobile).getByText('Phương án B').tagName).toBe('DT');
  expect(within(mobile).getByText('Nội dung B').tagName).toBe('DD');
});

it('retries an incomplete response without duplicating the user question', async () => {
  mocks.send
    .mockResolvedValueOnce({ answer: 'Mình chưa gửi được câu trả lời hoàn chỉnh.', response_type: 'provider_incomplete' })
    .mockResolvedValueOnce({ answer: 'Đây là câu trả lời hoàn chỉnh.' });
  render(<ChatbotWidget open onClose={vi.fn()} />);
  ask('Câu hỏi thử');
  fireEvent.click(await screen.findByRole('button', { name: 'Thử lại' }));
  expect(await screen.findByText('Đây là câu trả lời hoàn chỉnh.')).toBeInTheDocument();
  expect(screen.getAllByText('Câu hỏi thử')).toHaveLength(1);
  expect(screen.queryByText('Mình chưa gửi được câu trả lời hoàn chỉnh.')).not.toBeInTheDocument();
});
