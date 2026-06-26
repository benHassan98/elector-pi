import * as z from "zod";

export const CreateTaskSchema = z.object({
  title: z.string().trim().min(3).max(30),

  description: z.string().trim().nonempty(),

  projectId: z.coerce.number().int().gt(0),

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
});

export type CreateTaskDto = z.output<typeof CreateTaskSchema>;

