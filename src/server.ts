import server from "./serverInstance";
import ordersRoute from "./routes/orders";

server.register(ordersRoute, { prefix: "/api/orders" });

server.get("/", async () => {
  return { message: "Order Execution Engine Running" };
});

const start = async () => {
  try {
    await server.listen({ port: 3000, host: "0.0.0.0" });
    console.log("🚀 Server running at http://localhost:3000");
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

start();
