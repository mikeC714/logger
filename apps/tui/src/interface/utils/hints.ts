import type { HINTS } from "../../types/hints.d.ts";

const DISPLAY_HINTS:Omit<HINTS, "create" | "delete" | "clear"> = {
	normal:  "[r] refresh   [/] filter",
	filter:  "SEARCH — type a filter, Enter to apply, Esc to cancel",
	refresh: "REFRESH — refresh log",
};

const HOME_HINTS:HINTS = {
	normal: "[n] create   [d] delete   [h] hide/unhide   [r] refresh   [/] filter   [c] clear filter" ,
	create: "CREATE — type a logName, Enter to confirm, Esc to cancel",
	refresh: "REFRESH — refresh possible stale logs",
	delete: "DELETE — retype the logName to confirm, Esc to cancel",
	filter: "SEARCH — type a filter, Enter to apply, Esc to cancel",
	clear:  "CLEAR SEARCH — clear the current filter"
};

export { DISPLAY_HINTS, HOME_HINTS };
