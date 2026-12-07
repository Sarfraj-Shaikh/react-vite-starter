import { nanoid, customAlphabet } from "nanoid";

// GENERATE NORMAL ID
export const generateId = (size = 21): string => {
    return nanoid(size);
};

// GENERATE SHORT ID
export const generateShortId = (size = 8): string => {
    return nanoid(size);
};

// GENERATE CUSTOM ALPHA-NUMERIC ID
export const generateAlphanumericId = (size = 8): string => {
    const alphabet = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    return customAlphabet(alphabet, size)();
};

// GENERATE NUMERIC ID
export const generateNumericId = (size = 8): string => {
    return customAlphabet("0123456789", size)();
};

// GENERATE UPPERCASE ID
export const generateAlphabeticId = (size = 8): string => {
    return customAlphabet("ABCDEFGHIJKLMNOPQRSTUVWXYZ", size)();
};

// GENERATE LOWERCASE ID
export const generateLowercaseId = (size = 8): string => {
    return customAlphabet("abcdefghijklmnopqrstuvwxyz", size)();
};

// GENERATE HEXA-DECIMAL ID
export const generateHexId = (size = 8): string => {
    return customAlphabet("0123456789abcdef", size)();
};

// GENERATE ID USING CUSTOM ALPHABETS
export const generateCustomId = (alphabet: string, size = 10): string => {
    if (!alphabet.length) {
        throw new Error("Generate Custom ID: Alphabet Cannot Be Empty.");
    };

    return customAlphabet(alphabet, size)();
};

// GENERATE PREFIX ID
export const generatePrefixedId = (prefix: string, size = 12): string => {
    return `${prefix}_${nanoid(size)}`;
};

// GENERATE UUID LIKE ID
export const generateFormattedId = (): string => {
    return [nanoid(8), nanoid(4), nanoid(4), nanoid(4), nanoid(12),].join("-");
};

// GENERATE MULTIPLES UNIQUE ID
export const generateMultipleIds = (count: number, size = 21): string[] => {
    if (!Number.isInteger(count) || count < 0) {
        throw new Error("Generate MMultiples ID: Count Must Be a Non-Negative Integer.");
    };

    return Array.from({ length: count }, () => nanoid(size));
};

// GENERATE ID + URL SAFE CHARACTERS
export const generateUrlSafeId = (size = 12): string => {
    return nanoid(size);
};