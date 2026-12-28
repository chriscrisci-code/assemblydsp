/** Default marketing copy. public/content.json is the live override. */

export const defaultContent = {
  theme: {
    background: "#f3f4f2",
  },
  meta: {
    title: "Assembly-Smash Channel and CHUNK | Assembly DSP",
    description: "Assembly-Smash Channel for the 1010 Music Bento. CHUNK is a free Windows VST3 channel strip.",
  },
  header: {
    logo: "Assembly DSP",
    navChunk: "CHUNK",
    navLayers: "Layers",
    navDownload: "Download",
    navSupport: "Support",
    download: "Download",
  },
  smash: {
    name: "Assembly-Smash Channel",
    version: "Version 0.12.2 for the 1010 Music Bento.",
    body: "Smash at 100% is the extreme leveler. The smashed signal comes back at half level.",
    install:
      "Copy the Assembly folder into the Plugins folder on the card. The effect list shows Assembly-Smash Channel.",
    download: "Download Smash Channel",
    downloadChunk: "Download CHUNK",
    tipHeading: "Buy me a coffee.",
    tipCoffee: "$5 for a coffee",
    tipWebsite: "$10 to help with website costs",
    tipDevelopment: "$25 to help fund more development",
    tipCustom: "Choose your own amount",
  },
  hero: {
    brand: "Assembly DSP",
    productName: "CHUNK",
    lede: "EQ, compressor, and resonance suppressor. One graph.",
    ctaDownload: "Download CHUNK",
    ctaLearn: "See what it does",
  },
  product: {
    headline: "A channel strip.",
    lede: "",
    chainIn: "In",
    chainHarmonics: "Harmonics",
    chainEq: "EQ",
    chainComp: "COMP",
    chainRs: "RS",
    chainWidth: "Width",
    chainOut: "Out",
  },
  layers: {
    eyebrow: "Layers",
    headline: "EQ, COMP, and RS.",
    eqName: "EQ",
    eqHeadline: "Eight bands.",
    eqBody: "Drag a node, shape it, solo it.",
    eqAlt: "CHUNK EQ window — multiband equalizer with spectrum graph and band controls",
    compName: "COMP",
    compHeadline: "Six bands.",
    compBody: "Gate and sidechain on each. External, or another band.",
    compAlt: "CHUNK COMP window — multiband compressor with transfer curve and dynamics controls",
    rsName: "RS",
    rsHeadline: "Resonance.",
    rsBody:
      "Up to four regions. Each splits into about 80 narrow bands and pulls resonances as they show up.",
    rsAlt: "CHUNK RS window — resonance suppressor with spectral gain reduction",
  },
  extras: {
    eyebrow: "",
    headline: "Also included.",
    item1: "In/out saturation (even/odd)",
    item2: "Width and phase",
    item3: "Ceiling / clipper",
    item4: "Spectrum on every page",
    item5: "Windows VST3. Mac later.",
    inAlt: "CHUNK input page — level, harmonics, gain, and phase",
    outAlt: "CHUNK output page — level, brickwall limiter, width, and harmonics",
  },
  pricing: {
    eyebrow: "Get CHUNK",
    headline: "CHUNK is free.",
    lede: "",
    was: "",
    now: "",
    note: "Windows VST3. No license key.",
    trial: "",
    buy: "",
    contactEmail: "support@assemblydsp.com",
  },
  footer: {
    logo: "Assembly DSP",
    tag: "Home of the CHUNK. More on the way.",
    copyright: "Assembly DSP. CHUNK is a trademark of Assembly DSP.",
    vst: "VST is a trademark of Steinberg Media Technologies GmbH.",
  },
};

export const contentFields = [
  { section: "Theme", key: "theme.background", label: "Background", type: "color" },
  { section: "Meta", key: "meta.title", label: "Browser title", type: "text" },
  { section: "Meta", key: "meta.description", label: "Search description", type: "textarea" },
  { section: "Header", key: "header.logo", label: "Logo", type: "text" },
  { section: "Header", key: "header.navChunk", label: "Nav: CHUNK", type: "text" },
  { section: "Header", key: "header.navLayers", label: "Nav: Layers", type: "text" },
  { section: "Header", key: "header.navDownload", label: "Nav: Download", type: "text" },
  { section: "Header", key: "header.navSupport", label: "Nav: Support", type: "text" },
  { section: "Header", key: "header.download", label: "Download button", type: "text" },
  { section: "Smash Channel", key: "smash.name", label: "Name", type: "text" },
  { section: "Smash Channel", key: "smash.version", label: "Version line", type: "text" },
  { section: "Smash Channel", key: "smash.body", label: "Body", type: "textarea" },
  { section: "Smash Channel", key: "smash.install", label: "Install line", type: "textarea" },
  { section: "Smash Channel", key: "smash.download", label: "Download Smash Channel", type: "text" },
  { section: "Smash Channel", key: "smash.downloadChunk", label: "Download CHUNK", type: "text" },
  { section: "Smash Channel", key: "smash.tipHeading", label: "Coffee heading", type: "text" },
  { section: "Smash Channel", key: "smash.tipCoffee", label: "$5 link", type: "text" },
  { section: "Smash Channel", key: "smash.tipWebsite", label: "$10 link", type: "text" },
  { section: "Smash Channel", key: "smash.tipDevelopment", label: "$25 link", type: "text" },
  { section: "Smash Channel", key: "smash.tipCustom", label: "Choose your own amount", type: "text" },
  { section: "Hero", key: "hero.brand", label: "Brand", type: "text" },
  { section: "Hero", key: "hero.productName", label: "Product name", type: "text" },
  { section: "Hero", key: "hero.lede", label: "Supporting line", type: "textarea" },
  { section: "Hero", key: "hero.ctaDownload", label: "Download button", type: "text" },
  { section: "Hero", key: "hero.ctaLearn", label: "Learn button", type: "text" },
  { section: "Product", key: "product.headline", label: "Headline", type: "textarea" },
  { section: "Product", key: "product.lede", label: "Body", type: "textarea" },
  { section: "Product", key: "product.chainIn", label: "Chain: In", type: "text" },
  { section: "Product", key: "product.chainHarmonics", label: "Chain: Harmonics", type: "text" },
  { section: "Product", key: "product.chainEq", label: "Chain: EQ", type: "text" },
  { section: "Product", key: "product.chainComp", label: "Chain: COMP", type: "text" },
  { section: "Product", key: "product.chainRs", label: "Chain: RS", type: "text" },
  { section: "Product", key: "product.chainWidth", label: "Chain: Width", type: "text" },
  { section: "Product", key: "product.chainOut", label: "Chain: Out", type: "text" },
  { section: "Layers", key: "layers.eyebrow", label: "Eyebrow", type: "text" },
  { section: "Layers", key: "layers.headline", label: "Headline", type: "text" },
  { section: "Layers", key: "layers.eqName", label: "EQ name", type: "text" },
  { section: "Layers", key: "layers.eqHeadline", label: "EQ headline", type: "text" },
  { section: "Layers", key: "layers.eqBody", label: "EQ body", type: "textarea" },
  { section: "Layers", key: "layers.eqAlt", label: "EQ image alt", type: "text" },
  { section: "Layers", key: "layers.compName", label: "COMP name", type: "text" },
  { section: "Layers", key: "layers.compHeadline", label: "COMP headline", type: "text" },
  { section: "Layers", key: "layers.compBody", label: "COMP body", type: "textarea" },
  { section: "Layers", key: "layers.compAlt", label: "COMP image alt", type: "text" },
  { section: "Layers", key: "layers.rsName", label: "RS name", type: "text" },
  { section: "Layers", key: "layers.rsHeadline", label: "RS headline", type: "text" },
  { section: "Layers", key: "layers.rsBody", label: "RS body", type: "textarea" },
  { section: "Layers", key: "layers.rsAlt", label: "RS image alt", type: "text" },
  { section: "Extras", key: "extras.eyebrow", label: "Eyebrow", type: "text" },
  { section: "Extras", key: "extras.headline", label: "Headline", type: "text" },
  { section: "Extras", key: "extras.item1", label: "Item 1", type: "text" },
  { section: "Extras", key: "extras.item2", label: "Item 2", type: "text" },
  { section: "Extras", key: "extras.item3", label: "Item 3", type: "text" },
  { section: "Extras", key: "extras.item4", label: "Item 4", type: "text" },
  { section: "Extras", key: "extras.item5", label: "Item 5", type: "text" },
  { section: "Extras", key: "extras.inAlt", label: "Input image alt", type: "text" },
  { section: "Extras", key: "extras.outAlt", label: "Output image alt", type: "text" },
  { section: "Pricing", key: "pricing.eyebrow", label: "Eyebrow", type: "text" },
  { section: "Pricing", key: "pricing.headline", label: "Headline", type: "text" },
  { section: "Pricing", key: "pricing.lede", label: "Body", type: "textarea" },
  { section: "Pricing", key: "pricing.note", label: "Note", type: "text" },
  { section: "Pricing", key: "pricing.contactEmail", label: "Contact email", type: "text" },
  { section: "Footer", key: "footer.logo", label: "Logo", type: "text" },
  { section: "Footer", key: "footer.tag", label: "Tagline", type: "text" },
  { section: "Footer", key: "footer.copyright", label: "Copyright line (year is added automatically)", type: "text" },
  { section: "Footer", key: "footer.vst", label: "VST trademark line", type: "text" },
];

export function getPath(obj, path) {
  return path.split(".").reduce((cur, key) => cur?.[key], obj);
}

export function setPath(obj, path, value) {
  const keys = path.split(".");
  let cur = obj;
  for (let i = 0; i < keys.length - 1; i++) {
    const key = keys[i];
    if (cur[key] == null || typeof cur[key] !== "object") cur[key] = {};
    cur = cur[key];
  }
  cur[keys[keys.length - 1]] = value;
}

export function mergeContent(overlay) {
  return structuredClone
    ? structuredClone({ ...deepMerge(defaultContent, overlay || {}) })
    : deepMerge(defaultContent, overlay || {});
}

function deepMerge(base, overlay) {
  const out = { ...base };
  if (!overlay || typeof overlay !== "object") return out;
  for (const [key, value] of Object.entries(overlay)) {
    if (value && typeof value === "object" && !Array.isArray(value)) {
      out[key] = deepMerge(base[key] && typeof base[key] === "object" ? base[key] : {}, value);
    } else if (value != null) {
      out[key] = value;
    }
  }
  return out;
}
