import * as z from "zod";

export const CreateUserSchema = z.object({
  name: z.string().trim().min(3).max(100),

  email: z.email().trim().max(100),

  password: z.string().trim().min(4).max(100),

  role: z.enum(["ADMIN", "MEMBER"]).default("MEMBER")
});

export type CreateUserDto = z.output<typeof CreateUserSchema>;

