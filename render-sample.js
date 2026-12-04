// Headless test: node render-sample.js  (needs playwright-core + Chrome)
const { chromium } = require(process.env.PW_CORE || "/node_modules/playwright-core");
const http = require("http"), fs = require("fs"), path = require("path");
const root = __dirname;
const mime = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".png": "image/png" };
const srv = http.createServer((q, s) => {
  const f = path.join(root, q.url === "/" ? "index.html" : q.url.split("?")[0]);
  fs.readFile(f, (e, d) => { if (e) { s.writeHead(404); s.end(); } else { s.writeHead(200, { "content-type": mime[path.extname(f)] || "application/octet-stream" }); s.end(d); } });
}).listen(0, async () => {
  const url = `http://127.0.0.1:${srv.address().port}/index.html`;
  const b = await chromium.launch({ channel: "chrome", headless: true });
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, acceptDownloads: true });
  const p = await ctx.newPage();
  const errs = []; p.on("pageerror", (e) => errs.push(e.message)); p.on("console", (m) => m.type() === "error" && errs.push(m.text()));
  p.on("dialog", (d) => d.accept());
  await p.goto(url, { waitUntil: "networkidle" });
  await p.waitForFunction("window.__ready === true");
  const save = async (name) => {
    const d = await p.evaluate(() => document.getElementById("fantasy").toDataURL("image/png"));
    fs.writeFileSync(path.join(root, name), Buffer.from(d.split(",")[1], "base64"));
  };
  // 1. rule enforcement: try to add 5 WK (max 4) by tapping WK rows
  await p.click('#chips .chip:nth-child(2)'); // WK
  const nrows = (await p.$$("#roster .pname")).length;
  for (let i = 0; i < nrows; i++) await p.locator("#roster .pname").nth(i).click();
  let st = await p.evaluate(() => window.__app.tally());
  console.log("after tapping all India WK:", JSON.stringify(st.roles), "(expect WK<=4)");
  // 2. auto-pick x300 validity
  const bad = await p.evaluate(() => {
    let bad = 0, teamSplit = {};
    for (let i = 0; i < 300; i++) {
      window.__app.autoPick();
      const v = window.__app.validate(), t = window.__app.tally();
      const s = window.__app.state;
      if (v.length || s.selected.length !== 11 || t.cred > 100 || Object.values(t.tm).some((x) => x > 7) || Object.entries(t.roles).some(([r, n]) => n < ({ WK: 1, BAT: 3, AR: 1, BOWL: 3 })[r] || n > ({ WK: 4, BAT: 6, AR: 4, BOWL: 6 })[r])) bad++;
      if (!s.captain || !s.vice || s.captain === s.vice) bad++;
    }
    return bad;
  });
  console.log("auto-pick invalid out of 300:", bad);
  // 3. deterministic nice sample: clear, auto-pick until a good one, with both teams
  await p.click("#clearBtn"); await p.click("#autoBtn"); await p.waitForTimeout(300);
  await save("sample.png");
  const [dl] = await Promise.all([p.waitForEvent("download"), p.click("#downloadBtn")]);
  console.log("download:", dl.suggestedFilename());
  // 4. download blocked when invalid
  await p.click("#clearBtn"); await p.click("#downloadBtn"); await p.waitForTimeout(200);
  console.log("toast when invalid:", await p.textContent("#toast"));
  // 5. add player + switch team
  await p.selectOption("#teamSelB", "mi"); console.log("tabs:", await p.textContent("#tabs"));
  await p.fill("#addName", "Test Player"); await p.click("#addBtn");
  console.log("added visible:", (await p.textContent("#roster")).includes("Test Player"));
  await p.click("#autoBtn"); await p.waitForTimeout(200);
  await p.screenshot({ path: path.join(root, "ui-preview.png"), fullPage: true });
  console.log("errors:", errs);
  await b.close(); srv.close();
});
