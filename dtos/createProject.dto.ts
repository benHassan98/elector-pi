import * as z from "zod";

export const CreateProjectSchema = z.object({
  title: z.string().trim().min(3).max(30),

  description: z.string().trim().nonempty(),

  status: z.enum(["ACTIVE", "DONE"]).default("ACTIVE")
});

export type CreateProjectDto = z.output<typeof CreateProjectSchema>;
