#!/usr/bin/env node
import "dotenv/config";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

const root = process.cwd();
const configPath = path.join(root, "cms.config.json");

async function loadConfig() {
  try {
    const raw = await readFile(configPath, "utf-8");
    return JSON.parse(raw);
  } catch {
    console.warn("[cms] cms.config.json missing. Skipping sync.");
    return null;
  }
}

async function fetchFile(apiBase, token, slug, fileId) {
  const response = await fetch(`${apiBase}/projects/${slug}/files/${fileId}`, {
    headers: {
      "x-once-admin-token": token,
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch ${fileId}: ${response.status} ${response.statusText}`);
  }

  const payload = await response.json();
  return payload.content ?? "";
}

async function main() {
  const config = await loadConfig();
  if (!config) return;

  const apiBase = process.env.ONCE_ADMIN_API_URL || "http://localhost:3333/api";
  const token = process.env.ONCE_ADMIN_TOKEN || process.env.ADMIN_SESSION_TOKEN;

  if (!apiBase || !token) {
    console.warn("[cms] ONCE_ADMIN_API_URL or ONCE_ADMIN_TOKEN missing. Skipping sync.");
    return;
  }

  for (const file of config.files) {
    try {
      const content = await fetchFile(apiBase, token, config.slug, file.id);
      const destination = path.join(root, file.path);
      await mkdir(path.dirname(destination), { recursive: true });
      await writeFile(destination, content, "utf-8");
      console.log(`[cms] Updated ${file.path}`);
    } catch (error) {
      console.error(`[cms] ${error.message}`);
    }
  }
}

main().catch((error) => {
  console.error("[cms] Sync failed:", error);
  process.exit(1);
});
