import { Queue, Worker } from "bullmq";
import IORedis from "ioredis";
import { Order } from "../types";
import { processOrder } from "../services/orderProcessor";
import server from "../serverInstance";

const connection = new IORedis({
  host: "localhost",
  port: 6379,
  maxRetriesPerRequest: null,   // REQUIRED for BullMQ on Docker/Windows
  enableReadyCheck: false       // Prevents ReadyCheck errors
});

export const orderQueue = new Queue("orders", { connection });

// Worker - processes jobs from queue
export const orderWorker = new Worker(
  "orders",
  async (job) => {
    const order: Order = job.data;

    // Process order through processor service
    await processOrder(order, (update: any) => {
      const ws = server.websocketClients[order.orderId];
      if (ws && ws.readyState === 1) {
        ws.send(JSON.stringify(update));
      }
    });
  },
  { connection }
);

// Log worker events
orderWorker.on("completed", (job) => {
  console.log(`✔ Job completed: ${job.id}`);
});

orderWorker.on("failed", (job, err) => {
  console.log(`❌ Job failed: ${job?.id}`, err);
});
