import { describe, it, expect } from "vitest";
import type { TransformedToken, PlatformConfig } from "style-dictionary/types";
import { generateTokenName, getTokenValueWithUnit } from "./index";

describe("generateTokenName", () => {
  const token: TransformedToken = {
    $value: { value: 75, unit: "rem" },
    filePath: "tokens/dimension/breakpoints.json",
    isSource: true,
    $type: "dimension",
    key: "{breakpoint.desktop-lg}",
    original: {
      $value: { value: 75, unit: "rem" },
      $type: "dimension",
      key: "{breakpoint.desktop-lg}",
    },
    name: "desktop-lg",
    attributes: {},
    path: ["breakpoint", "desktop-lg"],
  };

  const options: PlatformConfig = {
    prefix: "ogds",
    transforms: [],
    buildPath: "",
    files: [],
    log: {},
    actions: [],
  };

  it("should generate token name for breakpoint prefix", () => {
    const result = generateTokenName(token, options);
    expect(result).toBe("ogds-breakpoint-desktop-lg");
  });

  it("should generate token name for spacing prefix", () => {
    const spacingToken: TransformedToken = {
      ...token,
      path: ["site-margins", "width"],
    };
    const result = generateTokenName(spacingToken, options);
    expect(result).toBe("ogds-site-margins-width");
  });

  it("should generate token name for color directory with single path key", () => {
    const colorTokenSingle: TransformedToken = {
      ...token,
      filePath: "tokens/color/primary.json",
      path: ["black"],
    };
    const result = generateTokenName(colorTokenSingle, options);
    expect(result).toBe("ogds-color-black");
  });

  it("should generate token name for color directory with multiple path keys", () => {
    const colorTokenMulti: TransformedToken = {
      ...token,
      filePath: "tokens/color/primary.json",
      path: ["primary", "light"],
    };
    const result = generateTokenName(colorTokenMulti, options);
    expect(result).toBe("ogds-color-primary-light");
  });

  it("should generate token name fallback for other cases", () => {
    const otherToken: TransformedToken = {
      ...token,
      path: ["font", "base-size"],
    };
    const result = generateTokenName(otherToken, options);
    expect(result).toBe("ogds-font-base-size");
  });

  it("should generate token name for font-size", () => {
    const fontSizeToken: TransformedToken = {
      ...token,
      path: ["font-size", "5"],
    };
    const result = generateTokenName(fontSizeToken, options);
    expect(result).toBe("ogds-font-size-5");
  });

  it("should generate token name for line-height", () => {
    const lineHeightToken: TransformedToken = {
      ...token,
      path: ["line-height", "3"],
    };
    const result = generateTokenName(lineHeightToken, options);
    expect(result).toBe("ogds-line-height-3");
  });

  it("should generate token name for font-family", () => {
    const fontFamilyToken: TransformedToken = {
      ...token,
      path: ["font-family", "system"],
    };
    const result = generateTokenName(fontFamilyToken, options);
    expect(result).toBe("ogds-font-family-system");
  });

  it("should generate token name for measure", () => {
    const measureToken: TransformedToken = {
      ...token,
      path: ["measure", "small"],
    };
    const result = generateTokenName(measureToken, options);
    expect(result).toBe("ogds-measure-small");
  });

  it("should generate token name for column-gap", () => {
    const columnGapToken: TransformedToken = {
      ...token,
      path: ["column-gap", "2"],
    };
    const result = generateTokenName(columnGapToken, options);
    expect(result).toBe("ogds-column-gap-2");
  });

  it("should generate token name for input-width", () => {
    const inputWidthToken: TransformedToken = {
      ...token,
      path: ["input-width", "md"],
    };
    const result = generateTokenName(inputWidthToken, options);
    expect(result).toBe("ogds-input-width-md");
  });

  it("should generate token name for grid", () => {
    const gridToken: TransformedToken = {
      ...token,
      path: ["grid", "base"],
    };
    const result = generateTokenName(gridToken, options);
    expect(result).toBe("ogds-grid-base");
  });

  it("should generate token name for theme color with variant suffix", () => {
    const themeColorToken: TransformedToken = {
      ...token,
      filePath: "tokens/theme/color.json",
      path: ["theme-color", "base-lighter"],
    };
    const result = generateTokenName(themeColorToken, options);
    expect(result).toBe("ogds-theme-color-base-lighter");
  });

  it("should generate token name for theme color without variant suffix", () => {
    const themeColorToken: TransformedToken = {
      ...token,
      filePath: "tokens/theme/color.json",
      path: ["theme-color", "primary"],
    };
    const result = generateTokenName(themeColorToken, options);
    expect(result).toBe("ogds-theme-color-primary");
  });

  it("should generate token name for theme color with compound variant", () => {
    const themeColorToken: TransformedToken = {
      ...token,
      filePath: "tokens/theme/color.json",
      path: ["theme-color", "accent-cool-darker"],
    };
    const result = generateTokenName(themeColorToken, options);
    expect(result).toBe("ogds-theme-color-accent-cool-darker");
  });

  it("should generate token name for theme body color", () => {
    const themeBodyToken: TransformedToken = {
      ...token,
      filePath: "tokens/theme/color.json",
      path: ["theme-body", "background-color"],
    };
    const result = generateTokenName(themeBodyToken, options);
    expect(result).toBe("ogds-theme-body-background-color");
  });

  it("should generate token name for theme link color with compound suffix", () => {
    const themeLinkToken: TransformedToken = {
      ...token,
      filePath: "tokens/theme/color.json",
      path: ["theme-link", "reverse-hover-color"],
    };
    const result = generateTokenName(themeLinkToken, options);
    expect(result).toBe("ogds-theme-link-reverse-hover-color");
  });

  it("should generate token name for theme focus color", () => {
    const themeFocusToken: TransformedToken = {
      ...token,
      filePath: "tokens/theme/color.json",
      path: ["theme-focus", "color"],
    };
    const result = generateTokenName(themeFocusToken, options);
    expect(result).toBe("ogds-theme-focus-color");
  });

  it("should generate token name for theme border radius", () => {
    const themeBorderRadiusToken: TransformedToken = {
      ...token,
      filePath: "tokens/theme/spacing.json",
      path: ["theme-border-radius", "md"],
    };
    const result = generateTokenName(themeBorderRadiusToken, options);
    expect(result).toBe("ogds-theme-border-radius-md");
  });

  it("should generate token name for theme site margins", () => {
    const themeSiteMarginsToken: TransformedToken = {
      ...token,
      filePath: "tokens/theme/spacing.json",
      path: ["theme-site-margins", "mobile-width"],
    };
    const result = generateTokenName(themeSiteMarginsToken, options);
    expect(result).toBe("ogds-theme-site-margins-mobile-width");
  });

  it("should generate token name for theme grid container max-width", () => {
    const themeGridToken: TransformedToken = {
      ...token,
      filePath: "tokens/theme/spacing.json",
      path: ["theme-grid-container-max-width"],
    };
    const result = generateTokenName(themeGridToken, options);
    expect(result).toBe("ogds-theme-grid-container-max-width");
  });

  it("should generate token name for theme type scale", () => {
    const themeTypeScaleToken: TransformedToken = {
      ...token,
      filePath: "tokens/theme/typography.json",
      path: ["theme-type-scale", "3xs"],
    };
    const result = generateTokenName(themeTypeScaleToken, options);
    expect(result).toBe("ogds-theme-type-scale-3xs");
  });

  it("should generate token name for theme heading font size", () => {
    const themeH1Token: TransformedToken = {
      ...token,
      filePath: "tokens/theme/typography.json",
      path: ["theme-h1-font-size"],
    };
    const result = generateTokenName(themeH1Token, options);
    expect(result).toBe("ogds-theme-h1-font-size");
  });
});

describe("getTokenValueWithUnit", () => {
  const defaultToken: TransformedToken = {
    $value: { value: 75, unit: "rem" },
    $type: "dimension",
    isSource: true,
    key: "desktop-lg",
    filePath: "tokens/dimension/breakpoints.json",
    name: "desktop-lg",
    attributes: {},
    path: ["breakpoint", "desktop-lg"],
    original: {
      $value: { value: 75, unit: "rem" },
      $type: "dimension",
      key: "desktop-lg",
    },
  };

  it("should return value + unit for dimension tokens with object value", () => {
    const result = getTokenValueWithUnit(defaultToken);
    expect(result).toBe("75rem");
  });

  it("should return value string when unit is missing in dimension object", () => {
    const token = {
      ...defaultToken,
      $value: { value: 30 },
    };
    const result = getTokenValueWithUnit(token);
    expect(result).toBe("30");
  });

  it("should return raw value if token type is not dimension", () => {
    const token = { ...defaultToken, $value: "#fff2f5", $type: "color" };
    const result = getTokenValueWithUnit(token);
    expect(result).toBe("#fff2f5");
  });

  it("should return fontFamily value as-is", () => {
    const token = {
      ...defaultToken,
      $value: 'Georgia, Cambria, "Times New Roman", Times, serif',
      $type: "fontFamily",
    };
    const result = getTokenValueWithUnit(token);
    expect(result).toBe('Georgia, Cambria, "Times New Roman", Times, serif');
  });

  it("should join a fontFamily array and quote names that contain spaces", () => {
    const token = {
      ...defaultToken,
      $value: ["-apple-system", "Segoe UI", "Roboto", "sans-serif"],
      $type: "fontFamily",
    };
    const result = getTokenValueWithUnit(token);
    expect(result).toBe('-apple-system, "Segoe UI", Roboto, sans-serif');
  });

  it("should keep the unit when a dimension value is 0", () => {
    const token = { ...defaultToken, $value: { value: 0, unit: "px" } };
    const result = getTokenValueWithUnit(token);
    expect(result).toBe("0px");
  });

  it("should return number value as-is", () => {
    const token = { ...defaultToken, $value: 1.5, $type: "number" };
    const result = getTokenValueWithUnit(token);
    expect(result).toBe(1.5);
  });

  it("should return raw string value for dimension tokens with a string value", () => {
    const token = { ...defaultToken, $value: "2px" };
    const result = getTokenValueWithUnit(token);
    expect(result).toBe("2px");
  });
});
