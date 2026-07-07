import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export function loadEnvironmentFile(filePath = ".env") {
  const currentFilePath = fileURLToPath(import.meta.url);
  const currentDirectory = dirname(currentFilePath);
  const projectRoot = resolve(currentDirectory, "..");
  const possiblePaths = [
    resolve(process.cwd(), filePath),
    resolve(projectRoot, filePath)
  ];

  const absolutePath = possiblePaths.find((path) => existsSync(path));

  if (!absolutePath) {
    return;
  }

  const lines = readFileSync(absolutePath, "utf8").split(/\r?\n/);

  for (const line of lines) {
    const trimmedLine = line.trim();

    if (!trimmedLine || trimmedLine.startsWith("#")) {
      continue;
    }

    const separatorIndex = trimmedLine.indexOf("=");

    if (separatorIndex === -1) {
      continue;
    }

    const key = trimmedLine.slice(0, separatorIndex).trim();
    const value = trimmedLine
      .slice(separatorIndex + 1)
      .trim()
      .replace(/^["']|["']$/g, "");

    if (key && process.env[key] === undefined) {
      process.env[key] = value;
    }
  }
}

loadEnvironmentFile();
