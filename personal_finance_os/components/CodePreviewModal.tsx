"use client";

import { useEffect } from "react";
import { copyTextToClipboard } from "@/lib/clipboard";
import { IconClose, IconCode, IconCopy, IconDownload } from "./Icons";
import { useToast } from "./ToastProvider";

interface CodePreviewModalProps {
  open: boolean;
  onClose: () => void;
  scriptName: string;
  version: string;
  scriptText: string;
  lineCountFormatted: string;
  scriptSizeKB: string;
  downloadPath: string;
}

export function CodePreviewModal({
  open,
  onClose,
  scriptName,
  version,
  scriptText,
  lineCountFormatted,
  scriptSizeKB,
  downloadPath,
}: CodePreviewModalProps) {
  const { showToast } = useToast();

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleCopy = async () => {
    const ok = await copyTextToClipboard(scriptText);
    showToast(
      ok
        ? `คัดลอกซอร์สโค้ด ${lineCountFormatted} บรรทัดแล้ว`
        : "ไม่สามารถคัดลอกอัตโนมัติได้ กรุณาดาวน์โหลดไฟล์แทน"
    );
  };

  return (
    <div
      className="code-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="code-modal-title"
      onClick={onClose}
    >
      <div
        className="code-modal-panel"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="code-modal-header">
          <div className="code-modal-title-group">
            <span className="icon-chip icon-chip-blue">
              <IconCode size={17} />
            </span>
            <div>
              <h3 id="code-modal-title">
                {scriptName}.js <span className="muted-tag">{version}</span>
              </h3>
              <p>
                {lineCountFormatted} lines • {scriptSizeKB} KB • Open Source
                Audit
              </p>
            </div>
          </div>

          <div className="code-modal-actions">
            <button
              type="button"
              onClick={handleCopy}
              className="btn-inline btn-inline-primary"
            >
              <IconCopy size={15} />
              <span>Copy</span>
            </button>
            <a
              href={downloadPath}
              download={`${scriptName}.scriptable`}
              className="btn-inline"
            >
              <IconDownload size={15} />
              <span>.scriptable</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              className="btn-icon-circle"
              aria-label="ปิดหน้าต่างดูโค้ด"
            >
              <IconClose size={18} />
            </button>
          </div>
        </div>

        <pre className="code-modal-pre">
          <code>{scriptText}</code>
        </pre>
      </div>
    </div>
  );
}
