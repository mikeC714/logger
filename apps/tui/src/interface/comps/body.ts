import { BoxRenderable, ScrollBoxRenderable, TextTableRenderable, fg } from "@opentui/core";
import * as FORMAT from "../utils/format.ts"; 
import { levelColor } from "../utils/color.ts";
import { PALETTE } from "../utils/palette.ts";
import type { LOG_ENTRY } from "../../types/log.d.ts"


export const LOG_COLUMNS = ["Timestamp", "Message"] as const;

export function Body(main: any) {
	let unhidden = false;

	const container = new BoxRenderable(main, {
		id: "body",
		flexGrow: 1,
		height: "100%",
		border: true,
		borderColor: PALETTE.border,
		focusedBorderColor: PALETTE.text,
		title: "select a log",
		titleAlignment: "left",
		flexDirection: "column",
	});

	const scrollBox = new ScrollBoxRenderable(main, {
		id: "body-scroll",
		width: "100%",
		height: "100%",
		border: false,
		scrollY: true,
		scrollX: false,
		stickyScroll: false,
	});

	const table = new TextTableRenderable(main, {
		id: "body-table",
		width: "100%",
		showBorders: true,
		outerBorder: false,
		selectable: false,
		borderColor: PALETTE.border,
		wrapMode: "word",           
		columnFitter: "balanced",   
		columnWidthMode: "content",
		content: [FORMAT.headerFormat(fg, { status:20, time:40, msg:110 })],
	});

	scrollBox.content.add(table);
	container.add(scrollBox);

	function showLog(projectKey: string, entries: Array<LOG_ENTRY>){
		container.title = `${projectKey}: recent entries (${entries.length})`;
		table.content = [FORMAT.headerFormat(fg, { status:20, time:40, msg:90 }), ...entries.map((entry) => FORMAT.dataPreview(entry, fg, levelColor))];
		scrollBox.scrollTop = 0;
	};
		
	function showRecentEntries(projectKey:string, entries:Array<LOG_ENTRY>){
		container.title = `${projectKey}: recent entries (${entries.length})`
	};

	function unhide(user:string, projectKey:string, entries:Array<LOG_ENTRY>){
		unhidden = !unhidden;
		if(unhidden){
			container.title = `${user}`;
		}else{
			showRecentEntries(projectKey, entries)		
		}
	};

	function showEmpty() {
		container.title = "select a log";
		table.content = [];
	};

	return { body:container, unhide, showRecentEntries, showLog, showEmpty };
}
