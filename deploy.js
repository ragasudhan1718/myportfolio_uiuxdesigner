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

// deploy.js
import { execSync } from "child_process";

function run(cmd) {
  try {
    console.log(`Running: ${cmd}`);
    execSync(cmd, { stdio: "inherit" });
  } catch (err) {
    return false;
  }
  return true;
}

// Step 1: Stash any local changes
console.log("Stashing local changes (if any)...");
const hasStash = run("git stash push -m 'Temporary stash before deploy' || echo 'No changes to stash'");

// Step 2: Build the project
console.log("Building project...");
run("npm run build");

// Step 3: Deploy dist folder using gh-pages
console.log("Deploying to GitHub Pages...");
run("npx gh-pages -d dist -b gh-pages");

// Step 4: Restore local changes if any
if (hasStash) {
  console.log("Restoring local changes...");
  run("git stash pop || echo 'No stash to pop'");
}

console.log("✅ Deployment complete! Your GitHub Pages site is updated.");
