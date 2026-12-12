"use client";

import { useRef, useState } from "react";
import { copyTextToClipboard } from "@/lib/clipboard";
import { CodePreviewModal } from "./CodePreviewModal";
import {
  IconBarChart,
  IconCheck,
  IconCloud,
  IconCode,
  IconCopy,
  IconCreditCard,
  IconDownload,
  IconShieldLock,
  IconSparkles,
  IconWallet,
  IconZap,
} from "./Icons";
import { useToast } from "./ToastProvider";

interface HeroCardProps {
  scriptName: string;
  version: string;
  scriptText: string;
  lineCountFormatted: string;
  scriptSizeKB: string;
  fileSizeKB: string;
  downloadPath: string;
}

const BANK_CHIPS = [
  { code: "K+", cls: "bank-kbank" },
  { code: "SCB", cls: "bank-scb" },
  { code: "KTB", cls: "bank-ktb" },
  { code: "BBL", cls: "bank-bbl" },
  { code: "ttb", cls: "bank-ttb" },
  { code: "KMA", cls: "bank-bay" },
  { code: "MyMo", cls: "bank-pink" },
  { code: "UOB", cls: "bank-ktb" },
  { code: "PromptPay", cls: "bank-bbl" },
  { code: "Credit SMS", cls: "bank-ttb" },
];

const DEMO_BARS = [
  { label: "7", h: "34%", active: false },
  { label: "8", h: "58%", active: false },
  { label: "9", h: "24%", active: false },
  { label: "10", h: "76%", active: false },
  { label: "11", h: "45%", active: false },
  { label: "12", h: "52%", active: false },
  { label: "Today", h: "88%", active: true },
];

export function HeroCard({
  scriptName,
  version,
  scriptText,
  lineCountFormatted,
  scriptSizeKB,
  fileSizeKB,
  downloadPath,
}: HeroCardProps) {
  const { showToast } = useToast();
  const [copiedHero, setCopiedHero] = useState(false);
  const [codeModalOpen, setCodeModalOpen] = useState(false);
  const copyResetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleCopyFullScript = async () => {
    const ok = await copyTextToClipboard(scriptText);
    if (ok) {
      showToast(`คัดลอกโค้ด ${lineCountFormatted} บรรทัดแล้ว วางใน Scriptable ได้เลย`);
      setCopiedHero(true);
      if (copyResetTimer.current) clearTimeout(copyResetTimer.current);
      copyResetTimer.current = setTimeout(() => setCopiedHero(false), 2200);
    } else {
      showToast("คัดลอกอัตโนมัติไม่สำเร็จ กรุณากดดูโค้ดหรือดาวน์โหลดไฟล์แทน");
    }
  };

  return (
    <>
      {/* Split Hero Section */}
      <section className="hero-shell" aria-labelledby="app-title">
        <div className="hero-pitch">
          <div className="eyebrow-row">
            <span className="pill pill-version">
              <IconSparkles size={13} />
              <span>Finance OS {version}</span>
            </span>
            <span className="pill pill-green">
              <IconShieldLock size={13} />
              <span>100% On-iCloud</span>
            </span>
          </div>

          <h1 id="app-title" className="hero-heading">
            สแกนสลิปไทยอัตโนมัติ
            <span className="hero-gradient-text">ส่วนตัวบน iPhone คุณ</span>
          </h1>

          <p className="hero-lead">
            เปลี่ยนแอป <strong>Scriptable</strong> เป็นแดชบอร์ดการเงิน{" "}
            Liquid Glass ตัดยอดตรงธนาคารทันทีโดยไม่ส่งข้อมูลออกนอกเครื่อง
          </p>

          <div className="feature-tags">
            <span className="feature-tag">
              <IconCreditCard size={14} />
              <span>สลิปโอน &amp; SMS บัตร</span>
            </span>
            <span className="feature-tag">
              <IconWallet size={14} />
              <span>ผูกบัญชีอัตโนมัติ</span>
            </span>
            <span className="feature-tag">
              <IconBarChart size={14} />
              <span>7-Day Widget</span>
            </span>
          </div>

          <div className="hero-actions">
            <button
              type="button"
              onClick={handleCopyFullScript}
              className="btn btn-primary hero-btn-main"
            >
              {copiedHero ? <IconCheck size={19} /> : <IconCopy size={19} />}
              <span>{copiedHero ? "Copied Script!" : "Copy Script ทั้งหมด"}</span>
            </button>

            <div className="hero-secondary-row">
              <a
                href={downloadPath}
                download={`${scriptName}.scriptable`}
                onClick={() =>
                  showToast(`กำลังดาวน์โหลด ${scriptName}.scriptable`)
                }
                className="btn btn-secondary"
              >
                <IconDownload size={17} />
                <span>.scriptable ({fileSizeKB} KB)</span>
              </a>

              <button
                type="button"
                onClick={() => setCodeModalOpen(true)}
                className="btn btn-secondary"
              >
                <IconCode size={17} />
                <span>ดูโค้ด ({lineCountFormatted})</span>
              </button>
            </div>
          </div>
        </div>

        {/* Visual Product Mockup (Widget + Live Parsed Slips) */}
        <div className="hero-showcase" aria-hidden="true">
          <div className="mockup-glow" />

          {/* Simulated iOS Medium Widget */}
          <div className="widget-preview-card">
            <div className="widget-preview-top">
              <span className="widget-preview-brand">
                <IconCreditCard size={12} />
                <span>EXPENSE TRACKER</span>
              </span>
              <span className="widget-preview-date">ส. 12 ธ.ค.</span>
            </div>

            <div className="widget-metrics-row">
              <div className="widget-metric">
                <span className="widget-metric-lbl">ใช้วันนี้</span>
                <strong className="widget-metric-val val-red">฿334.50</strong>
              </div>
              <div className="widget-metric">
                <span className="widget-metric-lbl">ใช้เดือนนี้</span>
                <strong className="widget-metric-val val-orange">
                  ฿12,480.00
                </strong>
              </div>
            </div>

            <div className="widget-bars-box">
              {DEMO_BARS.map((bar) => (
                <div key={bar.label} className="widget-bar-col">
                  <div className="widget-bar-track">
                    <div
                      className={`widget-bar-fill ${bar.active ? "today" : ""}`}
                      style={{ height: bar.h }}
                    />
                  </div>
                  <span
                    className={`widget-bar-lbl ${bar.active ? "today" : ""}`}
                  >
                    {bar.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Simulated Auto-Matched Transaction Cards */}
          <div className="tx-preview-stack">
            <div className="tx-preview-row">
              <span className="tx-chip bank-scb">SCB</span>
              <div className="tx-preview-meta">
                <strong>ข้าวมันไก่เจ๊แดง</strong>
                <span>อาหาร • หักบัญชี SCB</span>
              </div>
              <strong className="tx-preview-amt">-฿85.00</strong>
            </div>

            <div className="tx-preview-row">
              <span className="tx-chip bank-ttb">KTC *1234</span>
              <div className="tx-preview-meta">
                <strong>STARBUCKS COFFEE</strong>
                <span>SMS บัตรเครดิตอัตโนมัติ</span>
              </div>
              <strong className="tx-preview-amt">-฿249.50</strong>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Bento Grid */}
      <section id="features" className="bento-grid" aria-label="จุดเด่นหลัก">
        <div className="bento-card bento-span-7">
          <div className="bento-head">
            <span className="icon-chip icon-chip-blue">
              <IconSparkles size={18} />
            </span>
            <div>
              <h2>อ่านสลิปไทย &amp; SMS บัตรแม่นยำ</h2>
              <p>แยกธนาคารผู้โอน ยอดเงิน และจัดหมวดหมู่อัตโนมัติ</p>
            </div>
          </div>
          <div className="bank-pills-wrap">
            {BANK_CHIPS.map((b) => (
              <span key={b.code} className={`tx-chip ${b.cls}`}>
                {b.code}
              </span>
            ))}
          </div>
        </div>

        <div className="bento-card bento-span-5">
          <div className="bento-head">
            <span className="icon-chip icon-chip-green">
              <IconCloud size={18} />
            </span>
            <div>
              <h2>iCloud Private 100%</h2>
              <p>ไร้เซิร์ฟเวอร์ • สำรองไฟล์อัตโนมัติ 10 ชุด</p>
            </div>
          </div>
          <div className="privacy-visual">
            <span className="privacy-node">iPhone</span>
            <span className="privacy-line" />
            <span className="privacy-node active">
              <IconShieldLock size={13} />
              <span>iCloud Drive</span>
            </span>
          </div>
        </div>

        <div className="bento-card bento-span-5">
          <div className="bento-head">
            <span className="icon-chip icon-chip-purple">
              <IconWallet size={18} />
            </span>
            <div>
              <h2>ตัดยอดตรงบัญชี</h2>
              <p>ผูกบัญชีตามสลิป หรือแตะเลือกย้อนหลังได้ใน 1 แตะ</p>
            </div>
          </div>
          <div className="flow-mini-pill">
            <span className="tx-chip bank-kbank">K+ Slip</span>
            <span className="flow-arrow">→</span>
            <span className="acct-mini-tag">บัญชีกสิกร (-฿125)</span>
          </div>
        </div>

        <div className="bento-card bento-span-7">
          <div className="bento-head">
            <span className="icon-chip icon-chip-orange">
              <IconZap size={18} />
            </span>
            <div>
              <h2>Persistent App UI &amp; Export</h2>
              <p>ตั้งงบ เป้าหมายออม แจ้งเตือนบิลประจำ และส่งออก CSV / JSON</p>
            </div>
          </div>
          <div className="capability-pills">
            <span>งบรายเดือน</span>
            <span>เป้าหมายออม</span>
            <span>โอนระหว่างบัญชี</span>
            <span>CSV / JSON</span>
            <span>Dark / Light</span>
          </div>
        </div>
      </section>

      <CodePreviewModal
        open={codeModalOpen}
        onClose={() => setCodeModalOpen(false)}
        scriptName={scriptName}
        version={version}
        scriptText={scriptText}
        lineCountFormatted={lineCountFormatted}
        scriptSizeKB={scriptSizeKB}
        downloadPath={downloadPath}
      />
    </>
  );
}
