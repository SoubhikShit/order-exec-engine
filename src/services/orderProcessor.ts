import { Order } from "../types";

export async function processOrder(
  order: Order,
  emit: (update: any) => void
) {
  emit({ status: "pending" });

  await sleep(500);
  emit({ status: "routing" });

  const dex = Math.random() > 0.5 ? "raydium" : "meteora";
  await sleep(1000);

  emit({ status: "building", dex });

  await sleep(1500);
  const txHash = "0x" + Math.random().toString(16).slice(2, 12);

  emit({ status: "submitted", txHash });

  await sleep(1000);

  emit({ status: "confirmed", txHash });
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
