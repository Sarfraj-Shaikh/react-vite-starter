// REMOVE SPACES
export const removeSpaces = (value?: string): string | undefined => {
  if (typeof value !== "string") return undefined;
  return value.replace(/\s/g, "");
};

// CAPITALIZED EVERY WORDS FIRST LETTER
export const capitalize = (str: string): string => {
  return str.toLowerCase().replace(/\b\w/g, (char) => char.toUpperCase());
};

// SITE NAME & LOGO
export const siteName = import.meta.env.VITE_SITE_NAME || "My Site";
export const siteLogo = import.meta.env.VITE_SITE_LOGO || "https://placehold.co/500x500?text=LOGO";