import { FastifyInstance } from "fastify";
import { v4 as uuidv4 } from "uuid";
import { Order } from "../types";
import { orderQueue } from "../queue/orderQueue";

export default async function (fastify: FastifyInstance) {
  fastify.get("/ws/:orderId", { websocket: true }, (connection, req) => {
    const orderId = req.params.orderId;
    fastify.websocketClients[orderId] = connection.socket;
  });

  fastify.post("/execute", async (req, reply) => {
    const body = req.body as Partial<Order>;

    if (!body.amount || !body.tokenIn || !body.tokenOut) {
      return reply.status(400).send({ error: "Invalid order" });
    }

    const orderId = uuidv4();

    const order: Order = {
      orderId,
      tokenIn: body.tokenIn,
      tokenOut: body.tokenOut,
      amount: body.amount,
    };

    await orderQueue.add("executeOrder", order);

    return {
      orderId,
      wsUrl: `/api/orders/ws/${orderId}`,
    };
  });
}
