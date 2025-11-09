import { NextResponse } from "next/server";

import { getProject, writeProjectFile } from "@/lib/projects";

type PutPayload = {
  fileId: string;
  content: string;
};

export async function GET(_: Request, context: { params: { slug: string } }) {
  const project = await getProject(context.params.slug);
  return NextResponse.json({ project });
}

export async function PUT(request: Request, context: { params: { slug: string } }) {
  const authToken = request.headers.get("x-once-admin-token");
  const expectedToken = process.env.ADMIN_SESSION_TOKEN;

  if (!authToken || !expectedToken || authToken !== expectedToken) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const payload = (await request.json()) as PutPayload;

  if (!payload.fileId || !payload.content) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  await writeProjectFile(context.params.slug, payload.fileId, payload.content);
  return NextResponse.json({ ok: true });
}
