import { IconSmartphone } from "./Icons";

interface WidgetGuideSectionProps {
  scriptName: string;
}

export function WidgetGuideSection({ scriptName }: WidgetGuideSectionProps) {
  return (
    <section
      id="widget"
      className="glass-card bottom-col-card"
      aria-labelledby="widget-title"
    >
      <div className="bento-head">
        <span className="icon-chip icon-chip-green">
          <IconSmartphone size={18} />
        </span>
        <div>
          <h2 id="widget-title">Home Screen Widget</h2>
          <p>กดค้างหน้าจอโฮม → + → Scriptable (Medium)</p>
        </div>
      </div>

      <div className="widget-spec-list">
        <div className="widget-spec-row">
          <span className="spec-key">Script</span>
          <code className="spec-val">{scriptName}</code>
        </div>
        <div className="widget-spec-row">
          <span className="spec-key">When Interacting</span>
          <span className="spec-val">Run Script</span>
        </div>
        <div className="widget-spec-row">
          <span className="spec-key">Theme &amp; Accent</span>
          <span className="spec-val">Auto-Sync จากแอป</span>
        </div>
      </div>
    </section>
  );
}
