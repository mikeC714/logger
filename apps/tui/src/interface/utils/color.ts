import { PALETTE } from "./palette.ts";

export function levelColor(level:string){
	switch(level){
		case "info":
			return PALETTE.msgColor.info;
		case "good":
			return PALETTE.msgColor.good;
		case "warn":
			return PALETTE.msgColor.warn;
		case "error":
			return PALETTE.msgColor.error;
		case "fatal":
			return PALETTE.msgColor.fatal;
		case "debug": 
			return PALETTE.msgColor.debug
		default:
			return PALETTE.text;
	};
}
