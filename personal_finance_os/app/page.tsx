import { FaqSection } from "@/components/FaqSection";
import { HeroCard } from "@/components/HeroCard";
import { IconBahtLogo, IconShieldLock } from "@/components/Icons";
import { InstallStepsSection } from "@/components/InstallStepsSection";
import { ShortcutBlueprintSection } from "@/components/ShortcutBlueprintSection";
import { ThemeToggle } from "@/components/ThemeToggle";
import { WidgetGuideSection } from "@/components/WidgetGuideSection";
import { getScriptableBundle } from "@/lib/scriptable";
import { SITE_CONFIG } from "@/lib/site-config";

export default async function Home() {
  const bundle = await getScriptableBundle();

  return (
    <>
      <div className="ambient-bg" aria-hidden="true">
        <div className="ambient-grid" />
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
      </div>

      {/* Sticky Floating Glass Navbar */}
      <header className="nav-wrap">
        <nav className="glass-nav" aria-label="เมนูหลัก">
          <a href="#" className="nav-brand">
            <span className="nav-logo">
              <IconBahtLogo size={18} />
            </span>
            <span className="nav-brand-text">SlipDashboard</span>
            <span className="nav-ver">{bundle.version}</span>
          </a>

          <div className="nav-links">
            <a href="#features">ฟีเจอร์</a>
            <a href="#install">ติดตั้ง</a>
            <a href="#shortcut">Shortcut</a>
            <a href="#faq">FAQ</a>
          </div>

          <div className="nav-right">
            <span className="nav-privacy-badge">
              <IconShieldLock size={13} />
              <span>iCloud Only</span>
            </span>
            <ThemeToggle />
          </div>
        </nav>
      </header>

      <main className="page-container">
        <HeroCard
          scriptName={bundle.scriptName}
          version={bundle.version}
          scriptText={bundle.scriptText}
          lineCountFormatted={bundle.lineCountFormatted}
          scriptSizeKB={bundle.scriptSizeKB}
          fileSizeKB={bundle.fileSizeKB}
          downloadPath={SITE_CONFIG.SCRIPTABLE_DOWNLOAD_PATH}
        />

        <InstallStepsSection
          scriptName={bundle.scriptName}
          shortcutName={bundle.shortcutName}
          appStoreUrl={SITE_CONFIG.SCRIPTABLE_APP_STORE_URL}
        />

        <ShortcutBlueprintSection
          scriptName={bundle.scriptName}
          shortcutName={bundle.shortcutName}
          shortcutIcloudUrl={SITE_CONFIG.SHORTCUT_ICLOUD_URL}
        />

        <div className="bottom-two-col">
          <WidgetGuideSection scriptName={bundle.scriptName} />
          <FaqSection
            scriptName={bundle.scriptName}
            shortcutName={bundle.shortcutName}
          />
        </div>

        <footer className="site-footer">
          <div className="footer-left">
            <IconBahtLogo size={16} />
            <span>
              {bundle.appTitle} • {bundle.version}
            </span>
          </div>
          <span>Designed for iPhone Safari &amp; Scriptable</span>
        </footer>
      </main>
    </>
  );
}
