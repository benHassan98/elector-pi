import * as z from "zod";

export const UpdateTaskSchema = z.object({
  id: z.coerce.number().int().gt(0),

  title: z.string().trim().min(3).max(30),

  descritpion: z.string().trim().max(400),

  projectId: z.coerce.number().int().gt(0),

  priority: z.enum(["HIGH", "MID", "LOW"]),

  status: z.enum(["PENDING", "IN_PROGRESS", "DONE"]),

  dueDate: z.date()
})
  .partial({
    title: true,
    descritpion: true,
    priority: true,
    status: true,
    dueDate: true
  });

export type UpdateTaskDto = z.output<typeof UpdateTaskSchema>;
