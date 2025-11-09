import { NextResponse } from "next/server";

import { readProjectFile } from "@/lib/projects";

type RouteParams = {
  params: {
    slug: string;
    fileId: string;
  };
};

function validateAuth(request: Request) {
  const providedToken = request.headers.get("x-once-admin-token");
  const expectedToken = process.env.ADMIN_SESSION_TOKEN;
  if (!expectedToken || !providedToken || providedToken !== expectedToken) {
    return false;
  }
  return true;
}

export async function GET(request: Request, { params }: RouteParams) {
  if (!validateAuth(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { file, content } = await readProjectFile(params.slug, params.fileId);
    return NextResponse.json({
      file: {
        id: file.id,
        label: file.label,
        path: file.path,
        language: file.language,
      },
      content,
    });
  } catch (error) {
    return NextResponse.json({ error: "File not found" }, { status: 404 });
  }
}
