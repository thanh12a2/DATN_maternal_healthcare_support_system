import { useEffect, useState } from 'react';
import { Alert, Modal, Spin } from 'antd';
import { ArrowLeft, FileText, LoaderCircle } from 'lucide-react';
import * as pdfjs from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { useAuthSession } from '../../../app/AuthSessionProvider';
import { AppLink, navigate } from '../../../app/navigation';
import { PublicPortalFooter } from '../../../shared/components/portal/PublicPortalFooter';
import { PublicPortalHeader } from '../../../shared/components/portal/PublicPortalHeader';
import { getAppointment } from '../../../services/appointment';
import { getEncounterReport, type GeneratedReportResult } from '../../../services/clinicalReport';
import '../../../styles/patient-appointment-results.css';

pdfjs.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

function InlineDocument({
  path,
  stream,
}: {
  path: string;
  stream: (path: string) => Promise<Response>;
}) {
  const [pages, setPages] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    let loadingTask: pdfjs.PDFDocumentLoadingTask | undefined;
    setLoading(true);
    setError(false);
    setPages([]);

    const renderPdf = async () => {
      try {
        const response = await stream(path);
        if (!response.ok) throw new Error('Không tải được phiếu PDF');
        const blob = await response.blob();
        if (!active) return;

        loadingTask = pdfjs.getDocument({ data: new Uint8Array(await blob.arrayBuffer()) });
        const pdf = await loadingTask.promise;
        const renderedPages: string[] = [];

        for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
          const page = await pdf.getPage(pageNumber);
          const baseViewport = page.getViewport({ scale: 1 });
          const scale = Math.min(3.5, Math.max(1.5, 2000 / baseViewport.width));
          const viewport = page.getViewport({ scale });
          const canvas = document.createElement('canvas');
          canvas.width = Math.ceil(viewport.width);
          canvas.height = Math.ceil(viewport.height);
          const context = canvas.getContext('2d');
          if (!context) throw new Error('Không thể hiển thị trang PDF');

          await page.render({ canvas, canvasContext: context, viewport }).promise;
          renderedPages.push(canvas.toDataURL('image/png'));
          page.cleanup();
          if (!active) return;
        }

        setPages(renderedPages);
      } catch {
        if (active) setError(true);
      } finally {
        if (active) setLoading(false);
      }
    };

    void renderPdf();
    return () => {
      active = false;
      void loadingTask?.destroy();
    };
  }, [path, stream]);

  if (loading) {
    return <div className="par-file-loading is-large"><Spin indicator={<LoaderCircle className="par-spin" size={22} />} /> Đang tải phiếu PDF...</div>;
  }
  if (error || pages.length === 0) {
    return <div className="par-file-error">Không tải được phiếu PDF. Vui lòng thử tải lại trang.</div>;
  }

  return (
    <div className="par-pdf-pages" aria-label="Phiếu PDF kết quả khám bệnh">
      {pages.map((page, index) => (
        <img key={index} src={page} alt={`Trang ${index + 1} của phiếu kết quả khám`} />
      ))}
    </div>
  );
}

export function PatientAppointmentResultsPage({ appointmentId }: { appointmentId: string }) {
  const auth = useAuthSession();
  const [report, setReport] = useState<GeneratedReportResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    const load = async () => {
      setLoading(true);
      setError('');
      try {
        const appointment = await getAppointment(auth.request, appointmentId);
        const encounterId = appointment.encounterId ? String(appointment.encounterId) : '';
        const result = encounterId
          ? await getEncounterReport(auth.request, encounterId)
          : null;
        if (active) setReport(result);
      } catch (reason: any) {
        if (active) setError(reason?.message || 'Không thể tải phiếu PDF kết quả khám.');
      } finally {
        if (active) setLoading(false);
      }
    };
    void load();
    return () => { active = false; };
  }, [auth.request, appointmentId]);

  if (loading) {
    return <div className="patient-modern-portal-shell"><PublicPortalHeader /><main className="patient-modern-portal-main par-page"><div className="par-loading-page"><Spin size="large" /><h2>Đang tải phiếu PDF...</h2></div></main><PublicPortalFooter /></div>;
  }

  return (
    <div className="patient-modern-portal-shell">
      <PublicPortalHeader />
      <main className="patient-modern-portal-main par-page">
        <div className="portal-container par-container">
          <div className="par-breadcrumbs">
            <AppLink href="/lich-hen" className="par-back-link"><ArrowLeft size={16} /> Lịch hẹn của tôi</AppLink>
          </div>

          {error ? (
            <div className="par-error-page">
              <Alert type="error" showIcon message="Không thể mở phiếu kết quả khám" description={error} />
              <AppLink href="/lich-hen" className="par-back-link"><ArrowLeft size={16} /> Quay lại lịch hẹn</AppLink>
            </div>
          ) : report ? (
            <Modal
              open
              title={null}
              footer={null}
              centered
              closable
              width="min(1100px, calc(100vw - 32px))"
              className="par-pdf-modal"
              onCancel={() => navigate('/lich-hen')}
              styles={{ container: { padding: 0 }, body: { padding: 0 } }}
            >
              <InlineDocument
                path={report.viewUrl || `/api/documents/${encodeURIComponent(report.documentId)}/content?format=pdf`}
                stream={auth.stream}
              />
            </Modal>
          ) : (
            <section className="par-card par-section par-pdf-empty">
              <FileText size={28} />
              <h2>Chưa có phiếu PDF kết quả khám</h2>
              <p>Phiếu kết quả khám bệnh chưa được lưu trong hồ sơ này.</p>
            </section>
          )}
        </div>
      </main>
      <PublicPortalFooter />
    </div>
  );
}
