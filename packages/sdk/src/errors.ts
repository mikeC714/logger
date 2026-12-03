export class ConfigurationError extends Error{
	statusCode:number;
	code:string | number;

	constructor(msg:string, statusCode:number = 400, code:string | number = "CONF_ERR"){
		super(msg);
		this.statusCode = statusCode;
		this.code = code;
	}
};
