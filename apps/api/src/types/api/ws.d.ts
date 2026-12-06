import type { Server } from "socket.io";
import type { MSG_DATA } from "../data/msgData.d.ts";
import type { FastifyBaseLogger } from "fastify";

interface SOCKET_API{
	socket:Server;
	log:FastifyBaseLogger;	
	writeToClient:(key:string, body:{ projectKey:string, logs:Array<MSG_DATA> }) => Promise<void>; 	
};

export { SOCKET_API };
