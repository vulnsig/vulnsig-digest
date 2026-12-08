import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { HighlightProducts } from "../src/email/components/HighlightProducts.js";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/**
 * Render HighlightProducts and return the list of text fragments that were
 * wrapped in a highlight <span> (i.e. the parts treated as product matches).
 */
function highlighted(text: string, products: string[]): string[] {
  const html = renderToStaticMarkup(
    <HighlightProducts text={text} products={new Set(products)} />,
  );
  return [...html.matchAll(/<span[^>]*>([^<]*)<\/span>/g)].map((m) => m[1]);
}

// ---------------------------------------------------------------------------
// HighlightProducts
// ---------------------------------------------------------------------------

describe("HighlightProducts", () => {
  it("highlights a whole product name", () => {
    expect(
      highlighted("A flaw in Steam Audio was found", ["Steam Audio"]),
    ).toEqual(["Steam Audio"]);
  });

  it("highlights multi-word product names as a unit", () => {
    expect(
      highlighted("Patch Gigabyte Control Center now", [
        "Gigabyte Control Center",
      ]),
    ).toEqual(["Gigabyte Control Center"]);
  });

  it("does not match a substring in the middle of a word", () => {
    // "sc" is a real product but must not match inside "disclosures"
    expect(highlighted("public disclosures were made", ["sc"])).toEqual([]);
  });

  it("does not match a product that is a prefix of a larger word", () => {
    // "team" must not match inside "Steam"
    expect(highlighted("The Steam client crashed", ["team"])).toEqual([]);
  });

  it("does not match a product that is a suffix of a larger word", () => {
    expect(highlighted("an endless loop", ["less"])).toEqual([]);
  });

  it("highlights the root of a possessive, leaving the 's", () => {
    const html = renderToStaticMarkup(
      <HighlightProducts
        text="OpenOlat's login page"
        products={new Set(["OpenOlat"])}
      />,
    );
    expect(highlighted("OpenOlat's login page", ["OpenOlat"])).toEqual([
      "OpenOlat",
    ]);
    // the possessive suffix stays outside the highlight span
    expect(html).toContain("</span>&#x27;s login page");
  });

  it("matches case-insensitively while preserving original casing", () => {
    expect(highlighted("the openolat instance", ["OpenOlat"])).toEqual([
      "openolat",
    ]);
  });

  it("highlights every occurrence by default", () => {
    expect(
      highlighted("Steam Audio and Steam Audio again", ["Steam Audio"]),
    ).toEqual(["Steam Audio", "Steam Audio"]);
  });

  it("highlights only the first occurrence when firstOnly is set", () => {
    const html = renderToStaticMarkup(
      <HighlightProducts
        text="Steam Audio and Steam Audio again"
        products={new Set(["Steam Audio"])}
        firstOnly
      />,
    );
    expect([...html.matchAll(/<span[^>]*>([^<]*)<\/span>/g)]).toHaveLength(1);
  });

  it("prefers the longest product when names overlap", () => {
    expect(
      highlighted("Steam Audio is affected", ["Steam Audio", "Steam"]),
    ).toEqual(["Steam Audio"]);
  });

  it("returns text unchanged when there are no products", () => {
    expect(highlighted("nothing to see here", [])).toEqual([]);
  });

  describe("linkProducts", () => {
    it("wraps highlights in a vulnsig search link when enabled", () => {
      const html = renderToStaticMarkup(
        <HighlightProducts
          text="affecting OpenOlat today"
          products={new Set(["OpenOlat"])}
          linkProducts
        />,
      );
      expect(html).toContain(
        '<a href="https://vulnsig.io/?tab=search&amp;q=OpenOlat"',
      );
      expect(html).toContain(">OpenOlat</a>");
    });

    it("url-encodes multi-word product names", () => {
      const html = renderToStaticMarkup(
        <HighlightProducts
          text="patch Gigabyte Control Center"
          products={new Set(["Gigabyte Control Center"])}
          linkProducts
        />,
      );
      expect(html).toContain("q=Gigabyte%20Control%20Center");
    });

    it("links the possessive root, not the 's", () => {
      const html = renderToStaticMarkup(
        <HighlightProducts
          text="OpenOlat's login page"
          products={new Set(["OpenOlat"])}
          linkProducts
        />,
      );
      expect(html).toContain("q=OpenOlat");
      expect(html).not.toContain("q=OpenOlat%27s");
      expect(html).toContain("</a>&#x27;s login page");
    });

    it("renders plain spans (no anchors) when disabled", () => {
      const html = renderToStaticMarkup(
        <HighlightProducts
          text="affecting OpenOlat today"
          products={new Set(["OpenOlat"])}
        />,
      );
      expect(html).not.toContain("<a ");
      expect(html).toContain("<span");
    });
  });
});
