type LOG_LVLS = "info" | "warn" | "error" | "fatal"| "debug";

interface LOG_NOTI_CONFIG{
	send:boolean;
	logTypes:{
		[key:string]: string 
	} | string;	
	recipient:string;
};

interface LOG_META_OPTS{
	[key:string]: string | number | null;
	userId:string;
	username:string;
	role:string;
	enviroment:string;
	version:string;
	errorCode:string;
	errorStatus:number;
	timeStamp:null | string
}

interface LOG_CONFIG{
	userKey:string;
	projectKey:string;
	notifications:LOG_NOTI_CONFIG;
};

interface LOG_OPTS{
	[key:string]: string | LOG_META_OPTS;
	lvl:LOG_LVLS;
	msg:string;
	meta:LOG_META_OPTS;
};

interface LOGGER{
	log:(log:LOG_OPTS) => Promise<void>;	
};

export { LOG_CONFIG, LOG_NOTI_CONFIG, LOG_META_OPTS, LOG_LVLS, LOG_OPTS, LOGGER };
