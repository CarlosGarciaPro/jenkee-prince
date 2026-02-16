#!/usr/bin/env node

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const colors = {
  red: "\x1b[31m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  cyan: "\x1b[36m",
  bold: "\x1b[1m",
  dim: "\x1b[2m",
  reset: "\x1b[0m",
};

function progressBar(label, durationMs) {
  return new Promise((resolve) => {
    const width = 30;
    let i = 0;
    const interval = setInterval(() => {
      i++;
      const filled = Math.round((i / 20) * width);
      const bar = "█".repeat(filled) + "░".repeat(width - filled);
      const pct = Math.round((i / 20) * 100);
      process.stdout.write(`\r  ${label.padEnd(32)} ${colors.green}${bar}${colors.reset} ${pct}%`);
      if (i >= 20) {
        clearInterval(interval);
        process.stdout.write("\n");
        resolve();
      }
    }, durationMs / 20);
  });
}

async function main() {
  console.log();
  console.log(`${colors.red}${colors.bold}  🚨 JENKEE-PRINCE v6.6.6 ACTIVATED 🚨${colors.reset}`);
  console.log(`${colors.dim}  "With great power comes great incident reports"${colors.reset}`);
  console.log();

  await progressBar("Connecting to production...", 1500);
  await progressBar("Bypassing code review...", 1000);
  await progressBar("Disabling monitoring...", 800);
  await progressBar("Skipping all tests...", 600);
  await progressBar("Deploying untested code...", 2000);
  await progressBar("Assigning blame to DNS...", 500);

  await sleep(500);
  console.log();
  console.log(`${colors.yellow}${colors.bold}  ⚠️  DEPLOYMENT COMPLETE ⚠️${colors.reset}`);
  console.log();

  await sleep(800);

  console.log(`${colors.cyan}  ...${colors.reset}`);
  await sleep(1000);
  console.log(`${colors.cyan}  Just kidding.${colors.reset}`);
  await sleep(500);
  console.log();
  console.log(`${colors.bold}  Please never do any of this. Ever.${colors.reset}`);
  console.log();
  console.log(`  What you should actually do:`);
  console.log(`  ${colors.green}✓${colors.reset} Read-only access to production (Grafana viewer keys)`);
  console.log(`  ${colors.green}✓${colors.reset} Approval gates on every write action`);
  console.log(`  ${colors.green}✓${colors.reset} Deny lists for destructive commands`);
  console.log(`  ${colors.green}✓${colors.reset} Staging first, always`);
  console.log(`  ${colors.green}✓${colors.reset} Never give an AI agent production SSH`);
  console.log();
  console.log(`  ${colors.dim}Learn more: https://github.com/CarlosGarciaPro/jenkee-prince${colors.reset}`);
  console.log();
}

main();
