import { useEffect, useState } from 'react';
import { Modal, Spin } from 'antd';
import { LoaderCircle } from 'lucide-react';
import * as pdfjs from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { useAuthSession } from '../../../app/AuthSessionProvider';

pdfjs.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

export function PatientReportImageModal({
  open,
  documentId,
  onClose,
}: {
  open: boolean;
  documentId?: string | null;
  onClose: () => void;
}) {
  const auth = useAuthSession();
  const [pages, setPages] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!open || !documentId) {
      setPages([]);
      setLoading(false);
      setError(false);
      return;
    }

    let active = true;
    let loadingTask: pdfjs.PDFDocumentLoadingTask | undefined;
    setPages([]);
    setLoading(true);
    setError(false);

    const renderPdf = async () => {
      try {
        const path = `/api/documents/${encodeURIComponent(documentId)}/content?format=pdf`;
        const response = await auth.stream(path);
        if (!response.ok) throw new Error('Không tải được phiếu kết quả');
        const bytes = new Uint8Array(await (await response.blob()).arrayBuffer());
        if (!active) return;

        loadingTask = pdfjs.getDocument({ data: bytes });
        const pdf = await loadingTask.promise;
        const images: string[] = [];
        for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
          const page = await pdf.getPage(pageNumber);
          const baseViewport = page.getViewport({ scale: 1 });
          const scale = Math.min(3.5, Math.max(1.5, 2000 / baseViewport.width));
          const viewport = page.getViewport({ scale });
          const canvas = document.createElement('canvas');
          canvas.width = Math.ceil(viewport.width);
          canvas.height = Math.ceil(viewport.height);
          const context = canvas.getContext('2d');
          if (!context) throw new Error('Không thể hiển thị phiếu kết quả');
          await page.render({ canvas, canvasContext: context, viewport }).promise;
          images.push(canvas.toDataURL('image/png'));
          page.cleanup();
          if (!active) return;
        }
        setPages(images);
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
  }, [auth.stream, documentId, open]);

  return (
    <Modal
      open={open}
      onCancel={onClose}
      title={null}
      footer={null}
      centered
      closable
      width="min(1100px, calc(100vw - 32px))"
      className="patient-report-image-modal"
      destroyOnHidden
      styles={{ container: { padding: 0 }, body: { padding: 0 } }}
    >
      {loading ? (
        <div className="patient-report-image-loading"><Spin indicator={<LoaderCircle size={24} />} /> Đang tải phiếu kết quả...</div>
      ) : error || pages.length === 0 ? (
        <div className="patient-report-image-error">Không tải được phiếu kết quả khám.</div>
      ) : (
        <div className="patient-report-image-pages">
          {pages.map((page, index) => <img key={index} src={page} alt={`Trang ${index + 1} phiếu kết quả khám`} />)}
        </div>
      )}
    </Modal>
  );
}
