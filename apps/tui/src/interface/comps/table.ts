import { ScrollBoxRenderable, BoxRenderable, TextTableRenderable, fg } from "@opentui/core";
import * as FORMAT from "../utils/format.ts"; 
import { levelColor } from "../utils/color.ts";
import { PALETTE } from "../utils/palette.ts";
import type { LOG_ENTRY } from "../../types/log.d.ts";



export const LOG_COLUMNS = ["Status", "Timestamp", "Message"] as const;

export function LogTable(main:any, projectKey:string){
	const container = new BoxRenderable(main, {
		id: "logTableContainer",
		flexGrow: 1,
		height: "100%",
		border: true,
		borderColor: PALETTE.border,
		focusedBorderColor: PALETTE.text,
		title: projectKey,
		titleAlignment: "left",
		flexDirection: "column",
	});

	const scrollBox = new ScrollBoxRenderable(main, {
		id: "logTableScroll",
		width: "100%",
		height: "100%",
		border: false,
		scrollY: true,
		scrollX: false,
		stickyScroll: false,
		flexDirection:"column",
		alignItems:"center",
	});

	const table = new TextTableRenderable(main, {
		id: "body-table",
		width: "100%",
		columnWidthMode:"content",
		showBorders: true,
		outerBorder: false,
		selectable: false,
		borderColor: PALETTE.border,
		justifyContent:"center",
		alignItems:"center",
		content: [FORMAT.headerFormat(fg, { status:20, time:40, msg:128 })],
	});

	function showLog(projectKey: string, entries: Array<LOG_ENTRY>) {
		container.title = `${projectKey}: (${entries.length})`;
		table.content = [FORMAT.headerFormat(fg, { status:20, time:40, msg:128 }), ...entries.map((entry) => FORMAT.dataTable(entry, fg, levelColor))];
		scrollBox.scrollTop = 0;
	};

	function showEmpty(projectKey:string) {
		container.title = `${projectKey}: 0`;
		table.content = [];
	};

	scrollBox.content.add(table);
	container.add(scrollBox);

	return { table:container, showLog, showEmpty };
}
