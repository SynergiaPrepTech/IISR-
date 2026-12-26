import type { z } from "zod";
import type { thinkTankSchema } from "../schemas/think-tank.schema";
export type Person = z.infer<typeof thinkTankSchema>[number];
