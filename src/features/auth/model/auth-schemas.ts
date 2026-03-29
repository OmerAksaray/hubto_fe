import { z } from "zod";

export const loginSchema = z.object({
  identifier: z
    .string()
    .min(3, "Kullanici adi veya e-posta en az 3 karakter olmalidir."),
  password: z.string().min(8, "Sifre en az 8 karakter olmalidir."),
});

export const registerSchema = z.object({
  username: z
    .string()
    .min(3, "Kullanici adi en az 3 karakter olmalidir.")
    .max(50, "Kullanici adi en fazla 50 karakter olabilir."),
  email: z.email("Gecerli bir e-posta giriniz."),
  password: z
    .string()
    .min(8, "Sifre en az 8 karakter olmalidir.")
    .regex(/[A-Z]/, "Sifre en az bir buyuk harf icermelidir.")
    .regex(/[0-9]/, "Sifre en az bir rakam icermelidir."),
  preferredLanguage: z.enum(["tr", "en"]),
});

export const profileSchema = z.object({
  username: z
    .string()
    .min(3, "Kullanici adi en az 3 karakter olmalidir.")
    .max(50, "Kullanici adi en fazla 50 karakter olabilir."),
  preferredLanguage: z.enum(["tr", "en"]),
  profileImageUrl: z.url("Gecerli bir URL giriniz.").optional().or(z.literal("")),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
export type RegisterFormValues = z.infer<typeof registerSchema>;
export type ProfileFormValues = z.infer<typeof profileSchema>;
