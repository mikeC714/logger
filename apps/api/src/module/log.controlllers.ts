import type { SOCKET_API } from "../types/api/ws.d.ts"; 
import type { FastifyRequest, FastifyReply } from "fastify"
import type { LOG_API } from "../types/api/log.d.ts";
import type { LOG_REQ } from "../types/server/req.d.ts";



export class Log implements LOG_API{
	socketService:SOCKET_API;

	constructor(socketService:SOCKET_API){
		this.socketService = socketService;
	}

	log = async(req:FastifyRequest<{Body:LOG_REQ}>, rep:FastifyReply) => {
		const { key, projectKey, logs } = req.body;
		const body = { projectKey, logs };
		await this.socketService.writeToClient(key, body);
		return rep.code(201).send({ ok:true })
	};
}

