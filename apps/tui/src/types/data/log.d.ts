import type { META } from "./meta.d.ts";

interface LOG_DATA{
	lvl:string,
	msg:string,
	meta:string | object,
}

interface LOG_QUERY{ 
	id:string,
	projectKey:string,
	level:string,
	msg:string,
	meta:string | object,
	created_at:string 
}

export { LOG_QUERY, LOG_DATA };
