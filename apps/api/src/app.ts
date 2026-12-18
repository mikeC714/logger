import "dotenv/config";
import fastify from "fastify";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import fastifyRateLimit from "@fastify/rate-limit";
import { ERR_PLUGIN } from "./plugins/err.plugin.ts";
import { SOCKET_PLUGIN } from "./plugins/ws.plugin.ts";
import { logRoutes } from "./module/log.routes.ts";
import { healthRoutes } from "./module/health.routes.ts";
import type { FastifyInstance } from "fastify";


export async function build(opts = {}){
	let app:FastifyInstance;
	const file = process.env.LOG_PATH;

	app = fastify({
			logger:{ 
				file: file ?? "/var/log/tlog"
			},
			https:{
				key:readFileSync(join("")),
				cert:readFileSync(join("")),
			},
			...opts 
	});
	app.register(ERR_PLUGIN);

	await app.register(fastifyRateLimit, {
		max:100,
		timeWindow:"2 minutes"
	});
	await app.register(SOCKET_PLUGIN);
	await app.register(logRoutes, { prefix: "/api" });
	await app.register(healthRoutes, { prefix:"/api" })

	return app;
};
