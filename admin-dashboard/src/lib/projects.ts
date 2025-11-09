import fs from "node:fs/promises";
import path from "node:path";
import { cache } from "react";

const dataFile = path.join(process.cwd(), "data", "projects.json");
const workspaceRoot = path.resolve(process.cwd(), "..");

export type ProjectScript = {
  label: string;
  command: string;
  cwd: string;
};

export type ProjectFile = {
  id: string;
  label: string;
  path: string;
  language: string;
};

export type ProjectEnv = {
  key: string;
  description: string;
};

export type Project = {
  slug: string;
  name: string;
  description: string;
  documentation?: string;
  repoPath: string;
  tags?: string[];
  files: ProjectFile[];
  env: ProjectEnv[];
  scripts: ProjectScript[];
};

const readProjects = cache(async (): Promise<Project[]> => {
  const raw = await fs.readFile(dataFile, "utf-8");
  return JSON.parse(raw) as Project[];
});

export async function getProjects(): Promise<Project[]> {
  return readProjects();
}

export async function getProject(slug: string): Promise<Project> {
  const projects = await getProjects();
  const project = projects.find((item) => item.slug === slug);
  if (!project) {
    throw new Error(`Project ${slug} not found`);
  }
  return project;
}

export async function getProjectFile(slug: string, fileId: string) {
  const project = await getProject(slug);
  const file = project.files.find((entry) => entry.id === fileId);
  if (!file) {
    throw new Error(`File ${fileId} not registered for ${slug}`);
  }

  const absolutePath = path.resolve(workspaceRoot, file.path);
  return { project, file, absolutePath };
}

export async function readProjectFile(slug: string, fileId: string) {
  const { project, file, absolutePath } = await getProjectFile(slug, fileId);
  const content = await fs.readFile(absolutePath, "utf-8");
  return { project, file, absolutePath, content };
}

export async function writeProjectFile(slug: string, fileId: string, content: string) {
  const { absolutePath } = await getProjectFile(slug, fileId);
  await fs.writeFile(absolutePath, content, "utf-8");
  return absolutePath;
}
