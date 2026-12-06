import { Database } from "bun:sqlite";
import type { LOG_QUERY, LOG_DATA } from "../data/log.d.ts";

interface DB_API{
	getUser:(username:string) => Promise<string | null>;
	createUser:(user:string) => Promise<{ user:string, hash:string }>;
	create:(key:string, hash:string) => boolean; 
	deleteProject:(key:string) => void; 
	deleteAllProjects:() => void;
	getPreviewLogs:(key:string) => Promise<Array<LOG_QUERY>>; // obtains 40 of the most previous logs 
	getAllLogs:(key:string) => Promise<Array<LOG_QUERY>>;
	getAnalytics:(key:string) => Promise<{ debug:number, warn:number, error:number, fatal:number }>;
	write:(key:string, logs:Array<LOG_DATA>) => Promise<boolean>;
	getLogsUsingQuery:(key:string, query:string) => Promise<Array<LOG_QUERY>>;
};

export { DB_API }
