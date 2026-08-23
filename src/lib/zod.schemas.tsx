import { z } from "zod";

export const loginZodSchema = z.object({
  email: z.email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters long"),
});

export const RegisterZodSchema = z
  .object({
    email: z.email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters long"),
    displayName: z
      .string()
      .min(1, "Display name is required")
      .max(50, "Display name must be at most 50 characters long"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const profileZodSchema = z.object({
  displayName: z
    .string()
    .trim()
    .min(1, "El nickname debe tener al menos 2 caracteres")
    .max(50, "El nickname no puede superar los 30 caracteres"),
  email: z.email("Invalid email address"),
  photoURL: z.url("La URL de la imagen no es válida").or(z.literal("")),
});

export type LoginZodSchemaType = z.infer<typeof loginZodSchema>;
export type registerZodSchemaType = z.infer<typeof RegisterZodSchema>;
export type profileZodSchemaType = z.infer<typeof profileZodSchema>;
