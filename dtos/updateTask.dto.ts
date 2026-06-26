import * as z from "zod";

export const UpdateTaskSchema = z.object({
  id: z.coerce.number().int().gt(0),

  title: z.string().trim().min(3).max(30),

  description: z.string().trim().nonempty(),

  priority: z.enum(["HIGH", "MID", "LOW"]),

  status: z.enum(["PENDING", "IN_PROGRESS", "DONE"]),

  dueDate: z.string().refine(data => {
    const [year, month] = data.split("/");
    const yearNumber = Number.parseInt(year);
    const monthNumber = Number.parseInt(month);
    if (yearNumber < 2026 || yearNumber > 2030) return false;
    if (monthNumber > 12 || monthNumber < 1) return false;
    return true;
  })
})
  .partial({
    title: true,
    description: true,
    priority: true,
    status: true,
    dueDate: true
  });

export type UpdateTaskDto = z.output<typeof UpdateTaskSchema>;
