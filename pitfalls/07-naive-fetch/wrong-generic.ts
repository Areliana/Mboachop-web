import { z } from "zod";
import { ProductSchema } from "../../src/model/schemas.ts";
import type { Order } from "../../src/model/orders.ts";
import { fetchJson } from "../../src/lib/fetch-json.ts";

// Wrong: the schema says Product[], the variable says Order[].
export const orders: Order[] = await fetchJson(
  "/data/orders.json",
  z.array(ProductSchema),
);
