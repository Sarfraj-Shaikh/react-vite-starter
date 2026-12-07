// LIMIT THE VALUE
export const truncate = (value: string, length: number = 50): string => {
    return value.length > length ? `${value.slice(0, length)}...` : value;
};

// MAKE URL FRIENDLY VALUE
export const slugify = (value: string): string => {
    return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
};