"use client";

import { useRef, useState } from "react";
import { copyTextToClipboard } from "@/lib/clipboard";
import { IconCheck, IconCopy } from "./Icons";
import { useToast } from "./ToastProvider";

interface CopyButtonProps {
  text: string;
  label: string;
  buttonText?: string;
  className?: string;
}

export function CopyButton({
  text,
  label,
  buttonText = "Copy",
  className = "copy-mini-btn",
}: CopyButtonProps) {
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleClick = async () => {
    const ok = await copyTextToClipboard(text);
    if (ok) {
      setCopied(true);
      showToast(`คัดลอก${label} "${text}" แล้ว`);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 1800);
    } else {
      showToast(`คัดลอกด้วยตนเอง: ${text}`);
    }
  };

  return (
    <button
      type="button"
      className={`${className} ${copied ? "copied" : ""}`}
      onClick={handleClick}
    >
      {copied ? <IconCheck size={14} /> : <IconCopy size={14} />}
      <span>{copied ? "Copied" : buttonText}</span>
    </button>
  );
}
