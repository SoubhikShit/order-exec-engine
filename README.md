🚀 Order Execution Engine (Mock DEX + BullMQ + WebSockets)



This is a simplified Order Execution Engine implemented for the backend challenge.

It demonstrates:



🔄 Order submission API



📡 Real-time WebSocket order status updates



🧵 BullMQ queue worker for asynchronous processing



⚙️ Mock DEX routing (Raydium / Meteora)



⚡ Execution lifecycle



pending



routing



building



submitted



confirmed



🏗 Tech Stack



Node.js + TypeScript



Fastify (API + WebSocket)



BullMQ (Queue)



Redis (Docker) (Job backend)



Mock DEX router



UUID



wscat / Postman for testing



⚡ Architecture

Client → POST /api/orders/execute → Queue → Worker → DEX Router → WebSocket → Client





Client submits order



Order is enqueued into BullMQ



Worker processes job



Worker emits status updates through WebSocket



Client receives live updates



📡 Order Lifecycle



Each order goes through:



pending



routing



building



submitted



confirmed



🐳 Running Redis (Docker)

docker run -d --name redis -p 6379:6379 redis



▶️ Run the Backend

npm install

npm run start





Server runs at:



http://localhost:3000



🧪 Testing Order Submission

1\. Submit Order

curl -Method POST -Uri "http://localhost:3000/api/orders/execute" -Body '{ "tokenIn": "USDC", "tokenOut": "SOL", "amount": 10 }' -ContentType "application/json"





Response:



{

&nbsp; "orderId": "xxxx",

&nbsp; "wsUrl": "/api/orders/ws/xxxx"

}



2\. Connect WebSocket

wscat -c ws://localhost:3000/api/orders/ws/<orderId>



3\. Watch status updates:

{"status":"pending"}

{"status":"routing"}

{"status":"building","dex":"raydium"}

{"status":"submitted","txHash":"0xabc123"}

{"status":"confirmed","txHash":"0xabc123"}



🧠 Design Decisions

🟢 Why Market Orders?



They best demonstrate:



fast routing



immediate execution



full lifecycle



easy mock pricing



easy for demo



Limit/sniper would require price watchers \& triggers → unnecessary for this challenge.



🟢 Why BullMQ?



queue retries



concurrency



realistic backend



event-based worker



best for asynchronous processing



🟢 Why mock DEX routing?



The assignment allows mock implementations.

Mock DEX is:



deterministic



easier for demo



easier to test



no blockchain RPC needed

