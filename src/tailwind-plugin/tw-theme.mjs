import plugin from "tailwindcss/plugin";
import themeConfig from "../config/theme.json";

// Helper to extract clean font name
const findFont = (fontStr) =>
  fontStr.replace(/\+/g, " ").replace(/:[^:]+/g, "");

// Font Families Setup
const fontFamilies = Object.entries(themeConfig.fonts.font_family)
  .filter(([key]) => !key.includes("type"))
  .reduce((acc, [key, font]) => {
    acc[key] =
      `${findFont(font)}, ${themeConfig.fonts.font_family[`${key}_type`] || "sans-serif"}`;
    return acc;
  }, {});

// Font Sizes Calculation (Pertahankan logika ini karena sudah bagus)
const baseSize = Number(themeConfig.fonts.font_size.base);
const scale = Number(themeConfig.fonts.font_size.scale);
const calculateFontSizes = (base, scale) => {
  const sizes = {};
  let currentSize = scale;
  const rawSizes = {};
  for (let i = 6; i >= 1; i--) {
    rawSizes[`h${i}`] = currentSize;
    currentSize *= scale;
  }
  // Custom multipliers
  sizes["h1"] = `${rawSizes["h1"] * 1.6667}rem`;
  sizes["h1-sm"] = `${rawSizes["h1"] * 0.9}rem`;
  sizes["h2"] = `${rawSizes["h2"] * 1.525}rem`;
  sizes["h2-sm"] = `${rawSizes["h2"] * 0.9}rem`;
  sizes["h3"] = `${rawSizes["h3"] * 1.4242}rem`;
  sizes["h3-sm"] = `${rawSizes["h3"] * 0.9}rem`;
  sizes["h4"] = `${rawSizes["h4"] * 1.2857}rem`;
  sizes["h5"] = `${rawSizes["h5"] * 1.1739}rem`;
  sizes["h6"] = `${rawSizes["h6"] * 1.1053}rem`;
  sizes.base = `${base}px`;
  sizes["base-sm"] = `${base * 0.8}px`;
  sizes.p = `${base * 1.13}px`;
  sizes["p-sm"] = `${base * 0.8}px`;
  return sizes;
};
const fontSizes = calculateFontSizes(baseSize, scale);

module.exports = plugin.withOptions(() => {
  return function ({ addBase, addUtilities }) {
    // Inject Font Variables ONLY
    const fontVars = {};
    Object.entries(fontFamilies).forEach(([key, font]) => {
      fontVars[`--font-${key}`] = font;
    });
    Object.entries(fontSizes).forEach(([key, value]) => {
      fontVars[`--text-${key}`] = value;
    });

    addBase({ ":root": fontVars });

    // Font Utilities
    const fontUtils = {};
    Object.keys(fontFamilies).forEach((key) => {
      fontUtils[`.font-${key}`] = { fontFamily: `var(--font-${key})` };
    });
    Object.keys(fontSizes).forEach((key) => {
      fontUtils[`.text-${key}`] = { fontSize: `var(--text-${key})` };
    });
    
    addUtilities(fontUtils, {
      variants: ["responsive", "hover", "focus"],
    });
  };
});