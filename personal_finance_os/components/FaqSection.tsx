import { IconChevronDown, IconHelpCircle } from "./Icons";

interface FaqSectionProps {
  scriptName: string;
  shortcutName: string;
}

export function FaqSection({ scriptName, shortcutName }: FaqSectionProps) {
  return (
    <section
      id="faq"
      className="glass-card bottom-col-card"
      aria-labelledby="faq-title"
    >
      <div className="bento-head">
        <span className="icon-chip icon-chip-orange">
          <IconHelpCircle size={18} />
        </span>
        <div>
          <h2 id="faq-title">FAQ</h2>
          <p>ความปลอดภัยและการอัปเดต</p>
        </div>
      </div>

      <div className="faq-list">
        <details className="faq-item">
          <summary>
            <span>ข้อมูลสลิปถูกส่งออกไปที่อื่นไหม?</span>
            <IconChevronDown size={16} className="summary-chevron" />
          </summary>
          <p>
            ไม่ส่งออก 100% ทุกไฟล์เก็บเป็น JSON ใน{" "}
            <strong>iCloud Drive → Scriptable</strong> ของคุณเองเท่านั้น
          </p>
        </details>

        <details className="faq-item">
          <summary>
            <span>สแกนสลิปแล้วยอดในบัญชีไม่ลด?</span>
            <IconChevronDown size={16} className="summary-chevron" />
          </summary>
          <p>
            เลือกธนาคารของบัญชีในปุ่ม <strong>ตั้งยอด</strong>{" "}
            หรือแตะป้ายเลือกบัญชีบนรายการเก่าเพื่อตัดยอดย้อนหลังได้ทันที
          </p>
        </details>

        <details className="faq-item">
          <summary>
            <span>กดสแกนในแอปแล้วไม่เปิด Shortcut?</span>
            <IconChevronDown size={16} className="summary-chevron" />
          </summary>
          <p>
            เช็คชื่อสคริปต์ <code>{scriptName}</code> และ Shortcut{" "}
            <code>{shortcutName}</code> ให้ตรงตัวพิมพ์เล็ก-ใหญ่ทุกตัวอักษร
          </p>
        </details>

        <details className="faq-item">
          <summary>
            <span>วางโค้ดเวอร์ชันใหม่ทับ ข้อมูลเดิมหายไหม?</span>
            <IconChevronDown size={16} className="summary-chevron" />
          </summary>
          <p>
            ไม่หาย ข้อมูลแยกเก็บใน <code>expense_slips_db.json</code> พร้อม{" "}
            Rolling Backup อัตโนมัติใน <code>PersonalFinanceOS_Backups</code>
          </p>
        </details>
      </div>
    </section>
  );
}
