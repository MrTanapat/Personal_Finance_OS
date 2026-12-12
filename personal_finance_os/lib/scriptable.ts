import { readFile } from "node:fs/promises";
import path from "node:path";
import { SITE_CONFIG } from "./site-config";

export interface ScriptableBundleInfo {
  scriptName: string;
  shortcutName: string;
  appTitle: string;
  version: string;
  scriptText: string;
  lineCount: number;
  lineCountFormatted: string;
  scriptSizeKB: string;
  fileSizeKB: string;
}

function extractVersion(scriptText: string): string {
  const match =
    scriptText.match(/Personal Finance OS\s+(v\d+\.\d+(?:\.\d+)?)/i) ??
    scriptText.match(/\b(v\d+\.\d+\.\d+)\b/i);
  return match ? match[1] : "v7.4.0";
}

export async function getScriptableBundle(): Promise<ScriptableBundleInfo> {
  "use cache";

  const filePath = path.join(process.cwd(), "public", `${SITE_CONFIG.SCRIPT_NAME}.scriptable`);
  const rawFileText = await readFile(filePath, "utf8");
  const parsed = JSON.parse(rawFileText) as {
    name?: string;
    script?: string;
  };

  if (typeof parsed.script !== "string" || parsed.script.length === 0) {
    throw new Error("SlipDashboard.scriptable ไม่มี property 'script' ที่ถูกต้อง");
  }

  const scriptText = parsed.script;
  const lineCount = scriptText.split("\n").length;
  const scriptBytes = Buffer.byteLength(scriptText, "utf8");
  const rawFileBytes = Buffer.byteLength(rawFileText, "utf8");

  return {
    scriptName: parsed.name || SITE_CONFIG.SCRIPT_NAME,
    shortcutName: SITE_CONFIG.SHORTCUT_NAME,
    appTitle: SITE_CONFIG.APP_TITLE,
    version: extractVersion(scriptText),
    scriptText,
    lineCount,
    lineCountFormatted: lineCount.toLocaleString("en-US"),
    scriptSizeKB: (scriptBytes / 1024).toFixed(1),
    fileSizeKB: (rawFileBytes / 1024).toFixed(1),
  };
}
