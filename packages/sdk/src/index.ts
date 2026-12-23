import { encrypt, apiFetch } from "@tlog/lib";
import { ConfigurationError } from "./errors.ts";
import type { LOG_CONFIG, LOG_NOTI_CONFIG, LOG_META_OPTS, LOG_LVLS, LOG_OPTS, LOGGER } from "./types/config.d.ts";

export class Logger implements LOGGER{
	//TODO
	// change to real host 
	private readonly server:string = "some server host";
	private readonly batchLimit:number = 20;
	private readonly timeLimit:number = 5000;
	private timer:ReturnType<typeof setTimeout> | null = null;
	private batch:Array<LOG_OPTS> = []; 
	private LEVELS:Array<LOG_LVLS> = ["info","warn","error","fatal","debug",];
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

	private _verify = () => {
		//check the keys
		//if any are not defined an error will be thrown
		if(this.config.userKey === "" || this.config.projectKey === "") throw new ConfigurationError("Failed to provide all necessary keys in order to utilize logger.");
	};

	private _validate = (options:LOG_OPTS) => {
		if(!this.LEVELS.includes(options.lvl)) throw new Error(`${options.lvl} parameter isn't a value for LVL: ${this.LEVELS}`);
		if(Object.keys(this.metaOpts).every((key) => this.metaOpts[key] !== options[key])) throw new Error(`${JSON.stringify(options)} don't match the given fields ${JSON.stringify(this.metaOpts)}`); 
	};

	public log = async(log:LOG_OPTS):Promise<void> => {
		// validate the shape of the parameters
		this._validate(log);	

		// clear timer if there were any previous additions to the batch 
		if(this.timer !== null) clearTimeout(this.timer);

		try{
			// if batch length is at limit call flush
			if(this.batch.length >= this.batchLimit) await this._flush();

			// push log to batch
			this.batch.push(log);

			// if batch isn't empty start timer to prevent logs from going stale within batch		
			if(this.batch.length > 0){
				this.timer = setTimeout(async() => {
					try{
						await this._flush();
					}catch(e:Error | any){
						throw e;
					};
				}, this.timeLimit);
			};

		}catch{ }
	};

	private notify = async(lvl:string, msg:string, meta:object = this.metaOpts) => {
		if(this.config.notifications.send !== false && this.config.notifications.recipient !== "" || this.config.notifications.recipient !== null){
			try{
			// use notifcations library 
			}catch(err){
				// logger err to alerts
			}
		}
	};

	private _flush = async() => {
		// reset timer
		this.timer = null;

		try{
			// encrypt the user's keys since this is vunerable
			const key = await encrypt(this.config.userKey);

			const res = await fetch(this.server,{
				method:"POST",
				headers:{
					"Content-Type": "application/json"
				},
				body: JSON.stringify({ key, projectKey:this.config.projectKey, logs:this.batch })
			}).then(res => res.json());	


			// check the response success
			// FAIL try again in 2 1/2 seconds
			// SUCCESS clear batch
			if(res.ok !== true){
				await new Promise((res, rej) => {
					setTimeout(async() => {
						try{
							res(await this._flush());
						}catch(e:Error | any){
							rej(e)
						}
					}, 2500);
				});
			}else if(res.ok === true){
				this.batch = [];
			}
		}catch{ }
	};
}
