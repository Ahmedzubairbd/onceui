"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { z } from "zod";

import { writeProjectFile } from "@/lib/projects";

type UpdateState = {
  error?: string;
  success?: boolean;
};

const updateSchema = z.object({
  slug: z.string().min(1),
  fileId: z.string().min(1),
  content: z.string(),
});

export async function updateProjectFile(_: UpdateState, formData: FormData): Promise<UpdateState> {
  const authToken = (await cookies()).get("once_admin_token")?.value;
  const expectedToken = process.env.ADMIN_SESSION_TOKEN;

  if (!authToken || !expectedToken || authToken !== expectedToken) {
    return { error: "Unauthorized" };
  }

  const parsed = updateSchema.safeParse({
    slug: formData.get("slug"),
    fileId: formData.get("fileId"),
    content: formData.get("content"),
  });

  if (!parsed.success) {
    return { error: parsed.error.errors[0]?.message ?? "Invalid payload" };
  }

  const { slug, fileId, content } = parsed.data;
  await writeProjectFile(slug, fileId, content);
  revalidatePath(`/dashboard/projects/${slug}`);
  revalidatePath(`/dashboard/projects/${slug}/files/${fileId}`);
  return { success: true };
}

export type { UpdateState };
