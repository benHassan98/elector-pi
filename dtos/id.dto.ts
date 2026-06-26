import * as z from "zod";

export const IdSchema = z.object({
  id: z.coerce.number().int().gt(0)
});

export type IdDto = z.output<typeof IdSchema>;



