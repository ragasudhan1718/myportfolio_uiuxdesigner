/*const { execSync } = require("child_process");
const path = require("path");
const fs = require("fs");

const distPath = path.resolve(__dirname, "dist/spa");

try {
  console.log("Deploying to GitHub Pages...");

  // Check if dist/spa exists
  if (!fs.existsSync(distPath)) {
    throw new Error("dist/spa folder not found. Run npm run build:client first.");
  }

  // Detect GitHub remote URL
  const originUrl = execSync("git config --get remote.origin.url", { encoding: "utf-8" }).trim();
  if (!originUrl) throw new Error("GitHub origin not found. Please set a remote origin.");

  console.log("Detected GitHub repo:", originUrl);

  // Initialize temporary repo in dist/spa
  execSync(`git init`, { cwd: distPath, stdio: "inherit" });

  // Add and commit build files (force to bypass .gitignore)
  execSync(`git add -f .`, { cwd: distPath, stdio: "inherit" });
  execSync(`git commit -m "Deploy build"`, { cwd: distPath, stdio: "inherit" });

  // Add remote and force push to gh-pages
  execSync(`git remote add origin ${originUrl}`, { cwd: distPath, stdio: "inherit" });
  execSync(`git branch -M main`, { cwd: distPath, stdio: "inherit" });
  execSync(`git push -f origin main:gh-pages`, { cwd: distPath, stdio: "inherit" });

  console.log("✅ Deployment complete!");

  // Cleanup temporary .git folder
  const gitFolder = path.join(distPath, ".git");
  if (fs.existsSync(gitFolder)) {
    fs.rmSync(gitFolder, { recursive: true, force: true });
    console.log("🧹 Cleaned up temporary .git folder.");
  }

} catch (err) {
  console.error("❌ Deployment failed:", err.message);
}*/

/*import { execSync } from "child_process";
import { existsSync } from "fs";

console.log("Building project...");
execSync("npm run build", { stdio: "inherit" });

if (!existsSync("dist")) {
  console.error("dist folder not found! Build failed.");
  process.exit(1);
}

console.log("Deploying to GitHub Pages...");
execSync("npx gh-pages -d dist", { stdio: "inherit" });

console.log("Deployment complete!");*/

import { execSync } from "child_process";

function run(command) {
  try {
    console.log(`Running: ${command}`);
    execSync(command, { stdio: "inherit" });
  } catch (err) {
    console.error(`Error executing command: ${command}`);
    process.exit(1);
  }
}

console.log("Step 1: Install missing dependencies...");
run("npm install react react-dom vite typescript @vitejs/plugin-react-swc tailwindcss postcss autoprefixer gh-pages dotenv express zod --save-dev");

console.log("Step 2: Stash uncommitted changes (if any)...");
try {
  execSync("git stash push -u", { stdio: "inherit" });
} catch (err) {
  console.log("No changes to stash.");
}

console.log("Step 3: Build the project...");
run("npm run build");

console.log("Step 4: Deploy to GitHub Pages...");
run("npx gh-pages -d dist -b gh-pages");

console.log("Step 5: Restore stashed changes...");
try {
  execSync("git stash pop", { stdio: "inherit" });
} catch (err) {
  console.log("No stashed changes to restore.");
}

console.log("✅ Deployment complete! Your site should be live.");
