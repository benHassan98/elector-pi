import * as z from "zod";

export const CreateTaskSchema = z.object({
  title: z.string().trim().min(3).max(30),

  descritpion: z.string().trim().max(400),

  projectId: z.coerce.number().int().gt(0),

  priority: z.enum(["HIGH", "MID", "LOW"]),

  status: z.enum(["PENDING", "IN_PROGRESS", "DONE"]),

  dueDate: z.date()
});

export type CreateTaskDto = z.output<typeof CreateTaskSchema>;

