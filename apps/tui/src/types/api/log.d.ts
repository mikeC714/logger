import type { MSG_DATA } from "../data/msgData.d.ts";
import type { LOG_QUERY } from "../data/log.d.ts";

interface LOG_API{
	init:() => Promise<void>;
	list:() => Array<string>; 
	filter:(query:string) => Promise<Array<string, string>>;
	create:(projectKey:string) => Promise<boolean | void>; 	
	delete:(projectKey:string) => Promise<void>;
	write:(data:MSG_DATA) => Promise<void>; 
	preview:(projectKey:string) => Promise<Array<string>>; 
	getAllLogs:(projectKey:string) => Promise<Array<string>>;
	getLogAnalytics:(projectKey:string) => Promise<{ debug:number, warn:number, error:number, fatal:number }>;
	filterLog:(projectKey:string, query:string) => Promise<Array<LOG_QUERY>>; 
};

export type { LOG_API }
