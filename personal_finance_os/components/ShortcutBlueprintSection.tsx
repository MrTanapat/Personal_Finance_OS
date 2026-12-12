"use client";

import { useState } from "react";
import { CopyButton } from "./CopyButton";
import {
  IconGitBranch,
  IconImage,
  IconMessageSms,
  IconPlayScript,
  IconScanText,
  IconZap,
} from "./Icons";

interface ShortcutBlueprintSectionProps {
  scriptName: string;
  shortcutName: string;
  shortcutIcloudUrl: string;
}

export function ShortcutBlueprintSection({
  scriptName,
  shortcutName,
  shortcutIcloudUrl,
}: ShortcutBlueprintSectionProps) {
  const [activeTab, setActiveTab] = useState<"slip" | "sms">("slip");
  const trimmedUrl = shortcutIcloudUrl.trim();

  return (
    <section
      id="shortcut"
      className="glass-card"
      aria-labelledby="shortcut-title"
    >
      <div className="blueprint-top-bar">
        <div className="bento-head">
          <span className="icon-chip icon-chip-purple">
            <IconZap size={19} />
          </span>
          <div>
            <h2 id="shortcut-title">iOS Shortcuts Blueprint</h2>
            <p>คัดลอกชื่อให้ตรงเป๊ะ แล้วต่อบล็อกตามภาพ</p>
          </div>
        </div>

        {/* Segmented Tab Switcher */}
        <div className="seg-tabs" role="tablist" aria-label="ประเภท Shortcut">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "slip"}
            className={`seg-tab ${activeTab === "slip" ? "active" : ""}`}
            onClick={() => setActiveTab("slip")}
          >
            <IconScanText size={15} />
            <span>สแกนรูปสลิป</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "sms"}
            className={`seg-tab ${activeTab === "sms" ? "active" : ""}`}
            onClick={() => setActiveTab("sms")}
          >
            <IconMessageSms size={15} />
            <span>SMS บัตรเครดิต</span>
          </button>
        </div>
      </div>

      {/* Exact Name Quick Copy Chips */}
      <div className="name-copy-grid">
        <div className="name-chip">
          <div className="name-chip-meta">
            <span className="name-chip-label">Script Name</span>
            <span className="name-chip-val">{scriptName}</span>
          </div>
          <CopyButton text={scriptName} label="ชื่อ Script" />
        </div>

        <div className="name-chip">
          <div className="name-chip-meta">
            <span className="name-chip-label">Shortcut Name</span>
            <span className="name-chip-val">{shortcutName}</span>
          </div>
          <CopyButton text={shortcutName} label="ชื่อ Shortcut" />
        </div>
      </div>

      {trimmedUrl ? (
        <a
          href={trimmedUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-shortcut"
          style={{ marginBottom: 16 }}
        >
          <IconZap size={18} />
          <span>ติดตั้ง Shortcut {shortcutName} (iCloud 1-Click)</span>
        </a>
      ) : null}

      {activeTab === "slip" ? (
        <div className="ios-pipeline" role="tabpanel">
          <div className="ios-node">
            <span className="ios-node-icon blk-control">
              <IconGitBranch size={15} />
            </span>
            <div className="ios-node-content">
              <strong>If</strong>{" "}
              <span className="ios-token">Shortcut Input</span>{" "}
              <strong>is</strong>{" "}
              <span className="ios-token ios-token-purple">picker</span>
            </div>
          </div>

          <div className="ios-node indent">
            <span className="ios-node-icon blk-photos">
              <IconImage size={15} />
            </span>
            <div className="ios-node-content">
              <strong>Select Photos</strong>
              <span className="ios-hint">เลือกรูปเดี่ยว (ปิด Multiple)</span>
            </div>
          </div>

          <div className="ios-node">
            <span className="ios-node-icon blk-control">
              <IconGitBranch size={15} />
            </span>
            <div className="ios-node-content">
              <strong>Otherwise</strong>
            </div>
          </div>

          <div className="ios-node indent">
            <span className="ios-node-icon blk-photos">
              <IconImage size={15} />
            </span>
            <div className="ios-node-content">
              <strong>Get Latest Photos</strong> →{" "}
              <span className="ios-token">1 Photo</span>
            </div>
          </div>

          <div className="ios-node">
            <span className="ios-node-icon blk-control">
              <IconGitBranch size={15} />
            </span>
            <div className="ios-node-content">
              <strong>End If</strong>
            </div>
          </div>

          <div className="ios-node">
            <span className="ios-node-icon blk-ocr">
              <IconScanText size={15} />
            </span>
            <div className="ios-node-content">
              <strong>Extract Text from Image</strong> →{" "}
              <span className="ios-token">If Result</span>
            </div>
          </div>

          <div className="ios-node">
            <span className="ios-node-icon blk-scriptable">
              <IconPlayScript size={15} />
            </span>
            <div className="ios-node-content">
              <strong>Run Script</strong>{" "}
              <span className="ios-token ios-token-green">{scriptName}</span>
              <span className="ios-hint">
                Parameter: <strong>Text from Image</strong> • เปิด Run In App
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div className="ios-pipeline" role="tabpanel">
          <div className="ios-node">
            <span className="ios-node-icon blk-sms">
              <IconMessageSms size={15} />
            </span>
            <div className="ios-node-content">
              <strong>Automation → Message</strong>
              <span className="ios-hint">
                Contains: <code>บัตรเครดิต</code>, <code>KTC</code>,{" "}
                <code>SCB</code>, <code>KBank</code>
              </span>
            </div>
          </div>

          <div className="ios-node">
            <span className="ios-node-icon blk-control">
              <IconZap size={15} />
            </span>
            <div className="ios-node-content">
              <strong>Run Immediately</strong>
              <span className="ios-hint">ทำงานอัตโนมัติโดยไม่ต้องกดยืนยัน</span>
            </div>
          </div>

          <div className="ios-node">
            <span className="ios-node-icon blk-scriptable">
              <IconPlayScript size={15} />
            </span>
            <div className="ios-node-content">
              <strong>Run Script</strong>{" "}
              <span className="ios-token ios-token-green">{scriptName}</span>
              <span className="ios-hint">
                Parameter: <strong>Shortcut Input</strong> (ข้อความ SMS)
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
