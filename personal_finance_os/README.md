# Personal Finance OS — Share & Install Web App (Next.js 16)

เว็บแชร์และคู่มือติดตั้งแอป **SlipDashboard** สำหรับ **Scriptable บน iPhone** พัฒนาด้วย **Next.js 16.5 (App Router + Cache Components) + React 19 + TypeScript + Tailwind CSS v4** ดีไซน์สไตล์ **iOS Liquid Glass** (รองรับ Light / Dark Mode)

## โครงสร้างหลัก

```text
.
├── public/
│   └── SlipDashboard.scriptable        # [Synced] ไฟล์ติดตั้งหลัก (ซิงก์อัตโนมัติจาก D:\SandBox\ScriptTable)
├── lib/
│   ├── site-config.ts                  # ตั้งค่าชื่อแอป และลิงก์ iCloud Shortcut (SHORTCUT_ICLOUD_URL)
│   ├── scriptable.ts                   # Cached Server loader ("use cache") อ่านโค้ด/เวอร์ชัน/ขนาดไฟล์
│   └── clipboard.ts                    # คัดลอกข้อความพร้อม iOS Safari fallback
├── components/                         # UI Components แยกส่วน (HeroCard, ThemeToggle, Blueprint, Widget, FAQ)
└── app/
    ├── globals.css                     # iOS Liquid Glass design tokens & styles
    ├── layout.tsx                      # ฟอนต์ Noto Sans Thai + Geist Mono + ป้องกันจอกะพริบตอนโหลดธีม
    └── page.tsx                        # หน้าหลัก (Server Component)
```

## คำสั่งรันโปรเจค

```bash
# รันโหมดพัฒนา (http://localhost:3000)
npm run dev

# ตรวจโค้ดด้วย ESLint
npm run lint

# Build สำหรับ Production
npm run build
```

## การอัปเดตตัวสคริปต์ `SlipDashboard`

เมื่อแก้ไขซอร์สโค้ดของแอปใน `D:\SandBox\ScriptTable\src\` ให้รัน:

```bash
cd D:\SandBox\ScriptTable
npm run build
```

ไฟล์ `public/SlipDashboard.scriptable` ในโปรเจคนี้จะถูกอัปเดตเป็นเวอร์ชันล่าสุดให้อัตโนมัติทันที

## การเพิ่มปุ่มติดตั้ง iCloud Shortcut แบบ 1 คลิก

เปิดไฟล์ `lib/site-config.ts` แล้ววางลิงก์ใน `SHORTCUT_ICLOUD_URL` — หน้าเว็บจะแสดงปุ่ม **⚡ ติดตั้ง Shortcut ScanSlipToApp (iCloud)** ให้อัตโนมัติ
