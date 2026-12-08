import type { SOCKET_API } from "./ws.d.ts";
import type { FastifyRequest, FastifyReply } from "fastify"


interface LOG_API{
	socketService:SOCKET_API;	
	log:(req:FastifyRequest<{Body:REQ_BODY}>, res:FastifyReply) => Promise<void>; 
};

export { REQ_BODY, LOG_API };
