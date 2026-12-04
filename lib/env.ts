import "server-only";
import { z } from "zod";

const serverEnvSchema = z.object({
  BLOGGER_BLOG_ID: z
    .string()
    .trim()
    .regex(/^\d+$/, "BLOGGER_BLOG_ID harus berupa string digit angka")
    .optional(),
  BLOGGER_API_KEY: z.string().trim().min(1).optional(),
});

const publicEnvSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z
    .url("NEXT_PUBLIC_SITE_URL harus berupa URL valid")
    .default("https://www.sdn2palapi.sch.id"),
  NEXT_PUBLIC_CONTENT_PROTECTION: z
    .enum(["true", "false"])
    .default("false")
    .transform((val) => val === "true"),
});

export interface ValidatedBloggerCredentials {
  blogId: string;
  apiKey: string;
}

export function parsePublicEnv(rawEnv: Record<string, string | undefined> = process.env) {
  const parsed = publicEnvSchema.safeParse({
    NEXT_PUBLIC_SITE_URL: rawEnv.NEXT_PUBLIC_SITE_URL || undefined,
    NEXT_PUBLIC_CONTENT_PROTECTION:
      rawEnv.NEXT_PUBLIC_CONTENT_PROTECTION || undefined,
  });

  if (!parsed.success) {
    throw new Error("Konfigurasi environment publik tidak valid.");
  }

  return parsed.data;
}

export function getRequiredBloggerCredentials(
  rawEnv: Record<string, string | undefined> = process.env,
): ValidatedBloggerCredentials {
  const parsed = serverEnvSchema.safeParse({
    BLOGGER_BLOG_ID: rawEnv.BLOGGER_BLOG_ID || undefined,
    BLOGGER_API_KEY: rawEnv.BLOGGER_API_KEY || undefined,
  });

  if (!parsed.success || !parsed.data.BLOGGER_BLOG_ID || !parsed.data.BLOGGER_API_KEY) {
    throw new Error(
      "Kredensial server Blogger belum dikonfigurasi atau format tidak valid.",
    );
  }

  return {
    blogId: parsed.data.BLOGGER_BLOG_ID,
    apiKey: parsed.data.BLOGGER_API_KEY,
  };
}
