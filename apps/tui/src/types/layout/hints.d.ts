type FOOTER_MODE = "normal" | "create" | "refresh" | "delete" | "filter" | "clear";
type HINTS = Record<FOOTER_MODE, string>;
type DISPLAY_HINTS = Omit<HINTS, "create" | "delete" | "clear">;

export { HINTS, DISPLAY_HINTS, FOOTER_MODE };
