import { PALETTE } from "./palette.ts";


function center(text: string, width?: number){
	const total = Math.max(0, width! - text.length);
	const left = Math.floor(total / 2);
	return " ".repeat(left) + text + " ".repeat(total - left);
}


function headerFormat(fg:any, rows:{status:number, time:number, msg:number}){
	return [
		[fg(PALETTE.text)(center("Status", rows.status))],
		[fg(PALETTE.text)(center("Timestamp", rows.time))],
		[fg(PALETTE.text)(center("Message", rows.msg))],
	];
};

function formatMeta(meta?: Record<string, unknown>){
	if (!meta) return "";
	return Object.entries(meta)
		.map(([k, v]) => `${k}: ${typeof v === "object" ? JSON.stringify(v) : v}`)
		.join("  ");
}

function dataTable(entry:any, fg:any, levelColor:any){
	const meta = formatMeta(entry.meta);
	return [
		[fg(PALETTE.text)(center(entry.created_at, 40))],
		[
			fg(levelColor(entry.level))(entry.msg),
			...(meta ? [fg(PALETTE.text)(`  ${meta}`)] : []),
		],
	];
}

function dataPreview(entry:any, fg:any, levelColor:any) {
	return [
		[fg(levelColor(entry?.level))(center(entry.level.toUpperCase(), 20))],
		[fg(PALETTE.text)(center(entry.created_at, 40))],
		[fg(PALETTE.text)(entry.msg)],
	];
};

export { center, headerFormat, formatMeta, dataTable, dataPreview };
