import { colors, fonts, spacing } from "../styles.js";

const { zinc950, zinc800, zinc500, zinc400, zinc300, gray400 } = colors;
const { sans, mono } = fonts;
const { xs, sm, md, lg, xl } = spacing;

export function GlobalStyles() {
  const css = [
    // Header
    `.hdr{background:${zinc950};padding:${lg}px ${xl}px;text-align:center;border-bottom:1px solid ${zinc800}}`,
    `.hdr-title{color:${zinc300};font-family:${sans};font-size:28px;font-weight:700;letter-spacing:.05em;margin:0}`,
    `.hdr-tagline{color:${zinc500};font-family:${sans};font-size:13px;font-style:italic;margin:${xs}px 0 0}`,
    `.hdr-date{color:${zinc500};font-family:${sans};font-size:12px;margin:${sm}px 0 0}`,
    // Summary
    `.sum{padding:${lg}px ${xl}px ${xs}px;border-top:1px solid ${zinc800}}`,
    `.sum-badge{font-family:${mono};font-size:10px;font-weight:700;color:${zinc500};letter-spacing:.08em;text-transform:uppercase;margin:0 0 ${sm}px}`,
    `.sum-body{font-family:${sans};font-size:14px;color:${zinc300};line-height:22px;margin:0 0 ${md}px}`,
    `.sum-fallback{font-family:${sans};font-size:12px;font-style:italic;color:${zinc500};margin:${sm}px 0 0}`,
    // Section (shared by KevSection + CveSection)
    `.sec{padding:${lg}px ${xl}px;border-top:1px solid ${zinc800}}`,
    `.sec-h2{font-family:${sans};font-size:15px;font-weight:700;color:${zinc400};margin:0}`,
    `.sec-sub{font-family:${sans};font-size:13px;color:${zinc500};margin:${xs}px 0 ${md}px}`,
    // VulnRow
    `.vr{padding:${sm}px 0}`,
    `.vr-gc{width:80px;vertical-align:top;padding-right:${md}px}`,
    `.vr-img{border-radius:6px;display:block}`,
    `.vr-dc{vertical-align:top}`,
    `.vr-id{font-family:${mono};font-size:13px;font-weight:700;margin:0 0 ${xs}px}`,
    `.vr-a{color:${zinc300};text-decoration:none}`,
    `.vr-sub{font-family:${mono};font-size:11px;color:${zinc500};margin:${xs}px 0 0;letter-spacing:.02em}`,
    `.vr-desc{font-family:${sans};font-size:13px;color:${zinc400};margin:${xs}px 0 0;line-height:19px;word-break:break-word;overflow-wrap:break-word}`,
    `.vr-rel{font-family:${mono};font-size:11px;color:${zinc500};line-height:19px;margin:${xs}px 0 0}`,
    // SeverityBadge — bg/color stay inline (score-dependent)
    `.badge{font-family:${mono};font-size:11px;font-weight:700;padding:2px 8px;border-radius:4px;display:inline-block;margin:0;line-height:18px;letter-spacing:.04em}`,
    // HighlightProducts
    `.hl{color:${zinc300};font-weight:600}`,
    `.hl-s{color:${gray400};font-weight:600}`,
    // Footer
    `.ftr{background:${zinc950};padding:${md}px ${xl}px;border-top:1px solid ${zinc800};text-align:center}`,
    `.ftr-t{font-family:${sans};font-size:13px;margin:0}`,
    `.ftr-a{color:${zinc400}}`,
    `.ftr-m{font-family:${sans};font-size:11px;color:${zinc500};margin:${sm}px 0 0}`,
  ].join("");

  return <style>{css}</style>;
}
