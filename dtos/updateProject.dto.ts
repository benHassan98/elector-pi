import * as z from "zod";

export const UpdateProjectSchema = z.object({
  id: z.coerce.number().int().gt(0),

  title: z.string().trim().min(3).max(30),

  descritpion: z.string().trim().max(400),

  status: z.enum(["ACTIVE", "DONE"])
})
  .partial({
    title: true,
    descritpion: true,
    status: true
  });

export type UpdateProjectDto = z.output<typeof UpdateProjectSchema>;

