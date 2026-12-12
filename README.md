<div align="center">

# Personal Finance OS — SlipDashboard

**แดชบอร์ดบันทึกรายรับ-รายจ่าย สแกนสลิปธนาคารไทย และ SMS บัตรเครดิตอัตโนมัติบน iPhone**  
ขับเคลื่อนด้วย **Scriptable + iOS Shortcuts** เก็บข้อมูลส่วนตัวบน **iCloud Drive ของคุณเอง 100%**

[![Version](https://img.shields.io/badge/SlipDashboard-v7.4.0-0077FF?style=flat-square)](./personal_finance_os/public/SlipDashboard.scriptable)
[![Next.js](https://img.shields.io/badge/Next.js-16.5-000000?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.3-149ECA?style=flat-square&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![Privacy](https://img.shields.io/badge/Privacy-100%25_On--iCloud-24B450?style=flat-square)](#privacy--data-storage)

</div>

---

## Overview

Repository นี้เป็น **Web Portal สำหรับแชร์และติดตั้งแอป `SlipDashboard`** (พัฒนาด้วย Next.js 16 App Router + Cache Components ดีไซน์สไตล์ iOS Liquid Glass) เพื่อให้ผู้ใช้งานบน iPhone สามารถกด **Copy Script 1 คลิก**, ดาวน์โหลดไฟล์ `.scriptable`, ตรวจสอบซอร์สโค้ดต้นฉบับ และดูแบบแปลนตั้งค่า iOS Shortcuts ได้ในหน้าเดียว

### Key Highlights

| ฟีเจอร์ | รายละเอียด |
| :--- | :--- |
| **Thai Slip & Credit SMS Parser** | อ่านยอดเงิน ผู้รับ วันที่ และแยกธนาคารต้นทางอัตโนมัติ รองรับ 12 ธนาคารไทย (K+, SCB, Krungthai NEXT, BBL, ttb, KMA, MyMo, UOB, ธ.ก.ส., KKP, TISCO, LH Bank), PromptPay และ SMS บัตรเครดิต |
| **Smart Account Sync** | ผูกสลิปและตัดยอดคงเหลือตรงบัญชีธนาคารอัตโนมัติ พร้อมปุ่มแตะเลือกบัญชีย้อนหลังใน 1 แตะ และรองรับการโอนเงินระหว่างบัญชี |
| **7-Day iOS Home Widget** | Widget ขนาด Medium / Small แสดงยอดใช้วันนี้ ยอดสะสมรายเดือน และกราฟแท่ง 7 วัน ซิงก์ธีม Light / Dark / Auto และสีหลักจากในแอป |
| **Persistent Liquid Glass UI** | สลับหน้า จดสด ตั้งงบรายเดือน เป้าหมายการออม แจ้งเตือนบิลประจำ และส่งออกไฟล์ CSV / JSON ได้ลื่นไหลโดยไม่รีเซ็ตหน้า |
| **100% iCloud Private** | ไม่ส่งข้อมูลการเงินออกไปยังเซิร์ฟเวอร์ภายนอกใดๆ พร้อมระบบ Atomic Verified Writes, File Lock และ Rolling Backups อัตโนมัติ 10 ชุด |

---

## System Architecture

```mermaid
flowchart LR
  subgraph iPhone["iPhone (On-Device & iCloud)"]
    A["รูปสลิปโอนเงิน / SMS บัตร"] --> B["iOS Shortcuts (OCR / Automation)"]
    B --> C["SlipDashboard (Scriptable)"]
    C <--> D[("iCloud Drive JSON + Rolling Backups")]
    C --> E["Liquid Glass Dashboard & 7-Day Widget"]
  end

  subgraph Web["Share & Install Web Portal (Next.js 16)"]
    W["personal_finance_os"] -->|1-Tap Copy / Download .scriptable| C
  end
```

---

## Quick Install (สำหรับผู้ใช้ iPhone)

1. **ติดตั้งแอป [Scriptable](https://apps.apple.com/app/scriptable/id1405459188)** ฟรีจาก App Store
2. **นำเข้าสคริปต์ `SlipDashboard`** (เลือกวิธีใดวิธีหนึ่ง):
   - **ผ่านหน้าเว็บ:** กดปุ่ม **Copy Script ทั้งหมด** → เปิด Scriptable กด `+` → วางโค้ดและตั้งชื่อสคริปต์ว่า `SlipDashboard`
   - **ผ่านไฟล์โดยตรง:** ดาวน์โหลด [`SlipDashboard.scriptable`](./personal_finance_os/public/SlipDashboard.scriptable) แล้วกด Share ไปยังแอป Scriptable
3. **เชื่อมต่อ Shortcut `ScanSlipToApp`:** กดรันสคริปต์ครั้งแรกเพื่อตั้งค่าธีมและบัญชีธนาคาร จากนั้นต่อบล็อก Shortcut ตามแบบแปลนบนหน้าเว็บเพื่อเริ่มสแกนสลิปและรับ SMS บัตรเครดิตอัตโนมัติ

---

## Repository Structure

```text
Personal_Finance_OS/
├── README.md
└── personal_finance_os/                  # Next.js 16.5 Web Application (Root Directory สำหรับ Deploy)
    ├── app/
    │   ├── globals.css                   # iOS Liquid Glass design system & responsive layout
    │   ├── layout.tsx                    # Noto Sans Thai + Geist Mono & zero-FOUC theme script
    │   └── page.tsx                      # Static prerendered landing page
    ├── components/
    │   ├── Icons.tsx                     # Zero-dependency custom vector SVG icon set
    │   ├── HeroCard.tsx                  # Split Hero + iOS Widget/Slip preview + Bento Grid
    │   ├── CodePreviewModal.tsx          # On-demand lazy source code auditor modal
    │   ├── InstallStepsSection.tsx       # 3-step horizontal setup cards
    │   ├── ShortcutBlueprintSection.tsx  # Tabbed iOS Shortcuts & SMS Automation pipeline
    │   ├── WidgetGuideSection.tsx        # Home Screen Widget configuration card
    │   ├── FaqSection.tsx                # Compact FAQ accordion
    │   ├── ThemeToggle.tsx               # CSS-driven Light / Dark mode toggle
    │   ├── CopyButton.tsx                # Clipboard trigger with visual confirmation
    │   └── ToastProvider.tsx             # Floating glass toast notification context
    ├── lib/
    │   ├── site-config.ts                # App title & optional 1-click SHORTCUT_ICLOUD_URL
    │   ├── scriptable.ts                 # Cached server loader ("use cache") reading .scriptable bundle
    │   └── clipboard.ts                  # Clipboard API + iOS Safari execCommand fallback
    └── public/
        └── SlipDashboard.scriptable      # Latest compiled Scriptable bundle
```

---

## Local Development

ต้องใช้ **Node.js 20+**

```bash
# 1. เข้าไปยังโฟลเดอร์แอป Next.js
cd personal_finance_os

# 2. ติดตั้ง Dependencies
npm install

# 3. รัน Dev Server (http://localhost:3000)
npm run dev
```

### คำสั่งตรวจสอบก่อน Deploy

```bash
cd personal_finance_os
npm run lint
npm run build
```

### การเพิ่มปุ่มติดตั้ง iCloud Shortcut แบบ 1 คลิก

หากต้องการแสดงปุ่มติดตั้ง Shortcut `ScanSlipToApp` ผ่านลิงก์ iCloud บนหน้าเว็บ ให้แก้ไขไฟล์ [`personal_finance_os/lib/site-config.ts`](./personal_finance_os/lib/site-config.ts):

```ts
export const SITE_CONFIG = {
  SHORTCUT_ICLOUD_URL: "https://www.icloud.com/shortcuts/xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
  // ...
} as const;
```

---

## Deployment (Vercel / Cloudflare)

> **สำคัญ:** เนื่องจากโปรเจค Next.js อยู่ในโฟลเดอร์ย่อย `personal_finance_os` เมื่อนำขึ้น **Vercel** ให้ตั้งค่า **Root Directory** เป็น `personal_finance_os` (Framework Preset: `Next.js`, Build Command: `npm run build`)

---

## Privacy & Data Storage

ตัวแอป `SlipDashboard` ทำงานแบบ **Local & iCloud-First 100%** ไม่มี Backend รับข้อมูลธุรกรรม โดยไฟล์ทั้งหมดจะถูกจัดเก็บอยู่ใน `iCloud Drive/Scriptable/` ของผู้ใช้เอง:

- `expense_slips_db.json` — ประวัติธุรกรรมทั้งหมด
- `expense_accounts.json` — รายการบัญชีธนาคาร เงินสด และยอดตั้งต้น
- `expense_features.json` — งบประมาณ เป้าหมายการออม และรายการแจ้งเตือนบิลประจำ
- `expense_settings.json` — ธีม สีหลัก และบัญชีเริ่มต้นสำหรับสแกนสลิป
- `PersonalFinanceOS_Backups/` — สำเนาสำรองฐานข้อมูลอัตโนมัติย้อนหลังสูงสุด 10 ชุด
