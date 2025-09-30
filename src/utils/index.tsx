export const formatNumber = (value: number | string | undefined | null) => {
    if (value === null || value === undefined) return "-";
    // if already a dash or non-numeric label, return as-is
    if (value === "-" || typeof value === "string" && value.trim() === "") return "-";

    // Try to parse numeric value
    const num = Number(String(value).replace(/,/g, ""));
    if (Number.isNaN(num)) {
        // Not a plain number (maybe "1.2K" or other), return original string
        return String(value);
    }
    // Intl.NumberFormat adds commas for thousands (local-aware)
    return new Intl.NumberFormat().format(num);
};