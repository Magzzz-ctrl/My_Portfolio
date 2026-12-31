import { useEffect, useState } from 'react';
import { Award, CheckCircle2, ExternalLink, FileText, X } from 'lucide-react';

export default function CertificateModal({ certificate, ownerName = 'Nagesha H', onClose }) {
  const [fileAvailable, setFileAvailable] = useState(false);
  const [isImage, setIsImage] = useState(false);
  const [checkingFile, setCheckingFile] = useState(false);

  useEffect(() => {
    if (!certificate) return undefined;

    function handleKeyDown(e) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [certificate, onClose]);

  useEffect(() => {
    let active = true;
    setFileAvailable(false);
    setIsImage(false);

    if (!certificate?.fileUrl) {
      setCheckingFile(false);
      return undefined;
    }

    setCheckingFile(true);
    fetch(certificate.fileUrl, { method: 'HEAD' })
      .then((res) => {
        if (!active || !res.ok) return;
        const type = (res.headers.get('content-type') || '').toLowerCase();
        if (type.includes('application/pdf')) {
          setFileAvailable(true);
          setIsImage(false);
        } else if (type.startsWith('image/')) {
          setFileAvailable(true);
          setIsImage(true);
        }
      })
      .catch(() => {
        // Fall back to styled credential preview card
      })
      .finally(() => {
        if (active) setCheckingFile(false);
      });

    return () => {
      active = false;
    };
  }, [certificate]);

  if (!certificate) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/50 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${certificate.title} certificate preview`}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-start justify-between gap-4 border-b border-[#E5E7EB] pb-4">
          <div className="min-w-0">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#4F46E5]">
              {certificate.issuer} · {certificate.year}
            </p>
            <h3 className="mt-1 text-lg font-bold leading-snug text-[#111827]">
              {certificate.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate preview"
            className="shrink-0 rounded-lg border border-[#E5E7EB] bg-white p-1.5 text-gray-500 transition hover:bg-gray-50 hover:text-[#111827]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Embedded PDF/Image when file exists in client/public/certificates/ */}
        {checkingFile ? (
          <div className="flex h-64 items-center justify-center rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] text-xs text-gray-500">
            Loading certificate preview...
          </div>
        ) : fileAvailable ? (
          <div className="overflow-hidden rounded-xl border border-[#E5E7EB] bg-gray-50">
            {isImage ? (
              <img
                src={certificate.fileUrl}
                alt={`${certificate.title} certificate`}
                className="h-auto max-h-[62vh] w-full object-contain"
              />
            ) : (
              <iframe
                src={certificate.fileUrl}
                title={`${certificate.title} certificate PDF`}
                className="h-[62vh] w-full border-0"
              />
            )}
          </div>
        ) : (
          /* Styled Verified Credential Card Preview */
          <div className="relative overflow-hidden rounded-2xl border-2 border-indigo-100 bg-gradient-to-br from-[#F8FAFF] via-white to-indigo-50/40 px-6 py-10 text-center sm:px-10">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-indigo-50 text-[#4F46E5]">
              <Award className="h-6 w-6" />
            </div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#4F46E5]">
              Certificate of Completion
            </p>
            <p className="mt-4 text-xs text-gray-500">Awarded to</p>
            <p className="mt-1 text-2xl font-bold tracking-tight text-[#111827]">{ownerName}</p>
            <p className="mt-4 text-xs text-gray-500">for successfully completing</p>
            <p className="mx-auto mt-1.5 max-w-xl text-base font-bold leading-snug text-[#111827] sm:text-lg">
              {certificate.title}
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-xs text-gray-600">
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-medium text-emerald-700">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Issued by {certificate.issuer}
              </span>
              {certificate.issuedDate && (
                <span className="rounded-full border border-[#E5E7EB] bg-white px-3 py-1 font-mono text-[11px]">
                  {certificate.issuedDate}
                </span>
              )}
              {certificate.credentialId && (
                <span className="rounded-full border border-[#E5E7EB] bg-white px-3 py-1 font-mono text-[11px]">
                  ID: {certificate.credentialId}
                </span>
              )}
            </div>
          </div>
        )}

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E7EB] pt-4">
          <p className="text-xs text-gray-500">{certificate.focus}</p>
          <div className="flex flex-wrap items-center gap-2">
            {fileAvailable && (
              <a
                href={certificate.fileUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-2 text-xs font-semibold text-[#111827] transition hover:bg-gray-50"
              >
                <FileText className="h-3.5 w-3.5 text-[#4F46E5]" />
                Open File
              </a>
            )}
            {certificate.verifyUrl && (
              <a
                href={certificate.verifyUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#4F46E5] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#4338CA]"
              >
                Verify Credential
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
