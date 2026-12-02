import { encrypt, apiFetch } from "@tlog/lib";
import { ConfigurationError } from "./errors.ts";
import type { LOG_CONFIG, LOG_NOTI_CONFIG, LOG_META_OPTS, LOG_LVLS, LOG_OPTS } from "./types/config.d.ts";

export class Logger{
	//TODO
	// change to real host 
	private server:string = "some server host";
	private readonly batchLimit:number = 20;
	private readonly timeLimit:number = 5000;
	private timer:any = null;
	private batch:Array<object> = []; 
	private LEVELS:Array<string> = ["info","warn","error","fatal","debug",];
	private metaOpts:LOG_META_OPTS = {
		userId:"",
		username:"",
		role:"",
		enviroment:"",
		version:"",
		errorCode:"",
		errorStatus:0,
		timeStamp:null
	};
	private defaultConfig :LOG_CONFIG = {
		userKey:"",
		projectKey:"",
		notifications:{
			send:false,
			logTypes:"all",
			recipient:""
		}
	};
	config:LOG_CONFIG;

	constructor(userConfig:LOG_CONFIG){
		this.config = {
			...userConfig,
			...this.defaultConfig
		};
		this._verify();
	}

	private _verify(){
		//check the keys
		//if any are not defined an error will be thrown

		if(this.config.userKey === "" || this.config.projectKey === "") throw new ConfigurationError("Failed to provide all necessary keys in order to utilize logger.");
	};

	private _validate(options:LOG_OPTS){
		if(!this.LEVELS.includes(options.lvl)) throw new Error(`${options.lvl} parameter isn't a value for LVL: ${this.LEVELS}`);
		if(Object.keys(this.metaOpts).every((key) => this.metaOpts[key] !== options[key])) throw new Error(`${JSON.stringify(options)} don't match the given fields ${JSON.stringify(this.metaOpts)}`); 
	};

	public log = async(options:LOG_OPTS):Promise<void | any> => {
		// validate the shape of the parameters
		this._validate(options);	

		// check the length of the batch 
		// if the batch length isn't at limit push item into batch
		// clear timer if there were any previous additions to the batch previously
		if(this.batch.length !== this.batchLimit && this.timer !== null){
			this.batch.push(options);
			clearTimeout(this.timer);
		};

		try{
			// if batch length is at limit call flush
			if(this.batch.length >= this.batchLimit){ 
				return await this.flush();	
			};

			// if limit isn't met but there are logs don't allow them to go stale
			// instead run a timer that calls flush when expiration limit ends (5seconds); 
			return this.timer = new Promise((res) => setTimeout(async() => res(await this.flush()), this.timeLimit));
		}catch{}

	};

	private notify = async(lvl:string, msg:string, meta:object = this.metaOpts) => {
		if(this.config.notifications.send !== false && this.config.notifications.recipient !== "" || this.config.notifications.recipient !== null){
			try{
			// use notifcations library 
			}catch(err){
				//logger err to alerts
			}
		}
	};

	private flush = async() => {
		try{
			// encrypt the user's keys since this is vunerable
			const key = await encrypt(this.config.userKey);

			const res:any = await fetch(this.server,{
				method:"POST",
				headers:{
					"Content-Type": "application/json"
				},
				body: JSON.stringify({key, projectKey:this.config.projectKey, logs:this.batch})
			}).then(res => res.json());	


			// check the response success
			// FAIL try again in 2 1/2 seconds
			// SUCCESS clear batch
			if(res.ok !== true){
				setTimeout(async() => {
					await this.flush();
				}, 2500);
			}else if(res.ok === true){
				this.batch = [];
			}
		}catch{ }
	};
}
