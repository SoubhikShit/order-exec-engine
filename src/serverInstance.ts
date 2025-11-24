import Fastify from "fastify";
import websocket from "@fastify/websocket";

const server = Fastify({ logger: true });

server.decorate("websocketClients", {});
server.register(websocket);

export default server;

declare module "fastify" {
  interface FastifyInstance {
    websocketClients: Record<string, any>;
  }
}
