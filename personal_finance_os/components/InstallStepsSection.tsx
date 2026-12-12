import {
  IconCopy,
  IconDownload,
  IconExternalLink,
  IconZap,
} from "./Icons";

interface InstallStepsSectionProps {
  scriptName: string;
  shortcutName: string;
  appStoreUrl: string;
}

export function InstallStepsSection({
  scriptName,
  shortcutName,
  appStoreUrl,
}: InstallStepsSectionProps) {
  return (
    <section
      id="install"
      className="section-block"
      aria-labelledby="install-title"
    >
      <div className="section-head-compact">
        <div>
          <span className="section-kicker">QUICK START</span>
          <h2 id="install-title">พร้อมใช้งานใน 3 ขั้นตอน</h2>
        </div>
        <span className="time-pill">~2 นาที</span>
      </div>

      <div className="steps-horizontal-grid">
        <article className="step-visual-card">
          <div className="step-card-top">
            <span className="icon-chip icon-chip-blue">
              <IconDownload size={19} />
            </span>
            <span className="step-index">01</span>
          </div>
          <h3>ติดตั้งแอป Scriptable</h3>
          <p>ดาวน์โหลดฟรีบน iPhone จาก App Store</p>
          <a
            className="step-action-link"
            href={appStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>เปิด App Store</span>
            <IconExternalLink size={14} />
          </a>
        </article>

        <article className="step-visual-card">
          <div className="step-card-top">
            <span className="icon-chip icon-chip-green">
              <IconCopy size={19} />
            </span>
            <span className="step-index">02</span>
          </div>
          <h3>วางโค้ด &amp; ตั้งชื่อ</h3>
          <p>
            กด <strong>+</strong> ใน Scriptable วางโค้ดและตั้งชื่อ{" "}
            <code>{scriptName}</code>
          </p>
        </article>

        <article className="step-visual-card">
          <div className="step-card-top">
            <span className="icon-chip icon-chip-purple">
              <IconZap size={19} />
            </span>
            <span className="step-index">03</span>
          </div>
          <h3>ตั้งบัญชี &amp; Shortcut</h3>
          <p>
            กดรันเพื่อเลือกธนาคาร แล้วเชื่อม <code>{shortcutName}</code>
          </p>
        </article>
      </div>
    </section>
  );
}
