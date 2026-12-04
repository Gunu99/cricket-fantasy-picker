/* Cricket Fantasy Team Picker — for fun only. Original code-drawn graphics, player names only. */
(function () {
  "use strict";

  const RULES = { WK: [1, 4], BAT: [3, 6], AR: [1, 4], BOWL: [3, 6] };
  const ROLES = ["WK", "BAT", "AR", "BOWL"];
  const ROLE_LABEL = { WK: "WICKET-KEEPERS", BAT: "BATTERS", AR: "ALL-ROUNDERS", BOWL: "BOWLERS" };
  const SIZE = 11, MAX_TEAM = 7, BUDGET = 100;
  const STORE = "ccfp-squads-v1";
  const DISCLAIMER = "For fun only. Not affiliated with any fantasy app. No betting.";
  const HEAD = '"Anton", Impact, "Arial Narrow", sans-serif';
  const BODY = '"DM Sans", system-ui, Arial, sans-serif';
  const $ = (id) => document.getElementById(id);

  /* ---------- state ---------- */
  let uid = 0;
  function fromSource(src) {
    return src.map((s) => {
      const [n, r, c] = s.split("|");
      return { id: "p" + ++uid, n, r, c: parseFloat(c) };
    });
  }
  const teams = {}; // id -> {id,name,short,group,players}
  window.SQUADS.forEach((t) => (teams[t.id] = { id: t.id, name: t.name, short: t.short, group: t.group, players: fromSource(t.players) }));

  try {
    const saved = JSON.parse(localStorage.getItem(STORE) || "null");
    if (saved && typeof saved === "object") {
      Object.keys(saved).forEach((k) => {
        if (teams[k] && Array.isArray(saved[k])) {
          teams[k].players = saved[k].filter((p) => p && p.n && ROLES.includes(p.r)).map((p) => ({ id: "p" + ++uid, n: String(p.n).slice(0, 30), r: p.r, c: Number(p.c) || 8 }));
        }
      });
    }
  } catch (e) { /* ignore */ }
  function save() {
    try {
      const out = {};
      Object.keys(teams).forEach((k) => (out[k] = teams[k].players.map((p) => ({ n: p.n, r: p.r, c: p.c }))));
      localStorage.setItem(STORE, JSON.stringify(out));
    } catch (e) { /* ignore */ }
  }

  let teamA = "ind", teamB = "aus", viewTeam = "ind", roleFilter = "ALL", query = "";
  let selected = []; // [{teamId, pid}]
  let captain = null, vice = null; // pid
  const teamOfPid = {};

  function allPlayers() {
    const list = [];
    [teamA, teamB].forEach((t) => teams[t].players.forEach((p) => { list.push({ team: t, p }); teamOfPid[p.id] = t; }));
    return list;
  }
  function find(pid) {
    for (const t of [teamA, teamB]) {
      const p = teams[t].players.find((x) => x.id === pid);
      if (p) return { team: t, p };
    }
    return null;
  }
  const isSel = (pid) => selected.some((s) => s.pid === pid);

  /* ---------- rules ---------- */
  function tally(sel) {
    const roles = { WK: 0, BAT: 0, AR: 0, BOWL: 0 };
    const tm = { [teamA]: 0, [teamB]: 0 };
    let cred = 0;
    sel.forEach((s) => {
      const f = find(s.pid);
      if (!f) return;
      roles[f.p.r]++; tm[f.team]++; cred += f.p.c;
    });
    return { roles, tm, cred: Math.round(cred * 10) / 10 };
  }

  function canAdd(entry) {
    const t = tally(selected);
    const p = entry.p;
    if (selected.length >= SIZE) return "Your XI is full (11). Remove someone first.";
    if (t.roles[p.r] >= RULES[p.r][1]) return `Max ${RULES[p.r][1]} ${p.r} allowed.`;
    if (t.tm[entry.team] >= MAX_TEAM) return `Max ${MAX_TEAM} players from one team.`;
    if (t.cred + p.c > BUDGET + 1e-9) return `Over budget: ${(t.cred + p.c).toFixed(1)} / ${BUDGET} credits.`;
    // keep minimums reachable
    const r2 = Object.assign({}, t.roles); r2[p.r]++;
    let need = 0; ROLES.forEach((r) => (need += Math.max(0, RULES[r][0] - r2[r])));
    if (SIZE - (selected.length + 1) < need) return "That would leave too few spots for the minimum WK/BAT/AR/BOWL.";
    return null;
  }

  function validate(sel) {
    const issues = [];
    const t = tally(sel);
    if (sel.length !== SIZE) issues.push(`Pick ${SIZE - sel.length > 0 ? SIZE - sel.length + " more player(s)" : "exactly 11 players"}.`);
    ROLES.forEach((r) => {
      if (t.roles[r] < RULES[r][0]) issues.push(`Need at least ${RULES[r][0]} ${r}.`);
      if (t.roles[r] > RULES[r][1]) issues.push(`Max ${RULES[r][1]} ${r}.`);
    });
    [teamA, teamB].forEach((k) => { if (t.tm[k] > MAX_TEAM) issues.push(`Max ${MAX_TEAM} from ${teams[k].short}.`); });
    if (t.cred > BUDGET + 1e-9) issues.push(`Over budget by ${(t.cred - BUDGET).toFixed(1)} credits.`);
    if (!captain || !isSel(captain)) issues.push("Choose a Captain (C).");
    if (!vice || !isSel(vice)) issues.push("Choose a Vice-captain (VC).");
    return issues;
  }

  /* ---------- toast ---------- */
  let toastT;
  function toast(msg) {
    const el = $("toast");
    el.textContent = msg; el.classList.add("show");
    clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove("show"), 2600);
  }

  /* ---------- UI: team selects, tabs, roster ---------- */
  function fillSelect(sel, current) {
    sel.innerHTML = "";
    ["International", "IPL"].forEach((g) => {
      const og = document.createElement("optgroup"); og.label = g === "IPL" ? "IPL teams" : "International (men's)";
      Object.values(teams).filter((t) => t.group === g).forEach((t) => {
        const o = document.createElement("option"); o.value = t.id; o.textContent = t.name;
        if (t.id === current) o.selected = true;
        og.appendChild(o);
      });
      sel.appendChild(og);
    });
  }

  function onTeamChange(which, value) {
    const other = which === "A" ? teamB : teamA;
    if (value === other) {
      toast("Pick two different teams.");
      $(which === "A" ? "teamSelA" : "teamSelB").value = which === "A" ? teamA : teamB;
      return;
    }
    if (which === "A") teamA = value; else teamB = value;
    selected = selected.filter((s) => s.team === teamA || s.team === teamB);
    // drop selections of teams no longer present
    selected = selected.filter((s) => find(s.pid));
    if (!find(captain || "")) captain = null;
    if (!find(vice || "")) vice = null;
    if (viewTeam !== teamA && viewTeam !== teamB) viewTeam = teamA;
    renderAll();
  }

  function renderTabs() {
    const tabs = $("tabs");
    tabs.innerHTML = "";
    [teamA, teamB].forEach((t) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "seg" + (viewTeam === t ? " active" : "");
      b.setAttribute("aria-pressed", String(viewTeam === t));
      const n = selected.filter((s) => s.team === t).length;
      b.textContent = `${teams[t].short} (${n})`;
      b.addEventListener("click", () => { viewTeam = t; renderTabs(); renderRoster(); });
      tabs.appendChild(b);
    });
  }

  function renderChips() {
    const chips = $("chips");
    chips.innerHTML = "";
    ["ALL"].concat(ROLES).forEach((r) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "chip" + (roleFilter === r ? " active" : "");
      b.textContent = r === "ALL" ? "All" : r;
      b.addEventListener("click", () => { roleFilter = r; renderChips(); renderRoster(); });
      chips.appendChild(b);
    });
  }

  function renderRoster() {
    const box = $("roster");
    box.innerHTML = "";
    const team = teams[viewTeam];
    const q = query.trim().toLowerCase();
    const list = team.players
      .filter((p) => (roleFilter === "ALL" || p.r === roleFilter) && (!q || p.n.toLowerCase().includes(q)))
      .sort((a, b) => ROLES.indexOf(a.r) - ROLES.indexOf(b.r) || b.c - a.c);
    if (!list.length) {
      const d = document.createElement("div"); d.className = "empty"; d.textContent = "No players match."; box.appendChild(d);
      return;
    }
    list.forEach((p) => {
      const row = document.createElement("div");
      const sel = isSel(p.id);
      row.className = "prow" + (sel ? " sel" : "");
      row.dataset.pid = p.id;

      const nm = document.createElement("button");
      nm.type = "button"; nm.className = "pname";
      nm.setAttribute("aria-pressed", String(sel));
      nm.innerHTML = '<span class="tick" aria-hidden="true">' + (sel ? "&#10003;" : "") + '</span><span class="nm"></span>';
      nm.querySelector(".nm").textContent = p.n;
      nm.addEventListener("click", () => toggle(p.id));
      nm.addEventListener("dblclick", () => {
        const v = prompt("Rename player", p.n);
        if (v && v.trim()) { p.n = v.trim().slice(0, 30); save(); renderAll(); }
      });

      const rs = document.createElement("select");
      rs.setAttribute("aria-label", "Role for " + p.n);
      ROLES.forEach((r) => { const o = document.createElement("option"); o.value = r; o.textContent = r; if (r === p.r) o.selected = true; rs.appendChild(o); });
      rs.addEventListener("change", () => { p.r = rs.value; save(); renderAll(); });

      const cr = document.createElement("input");
      cr.type = "number"; cr.step = "0.5"; cr.min = "1"; cr.max = "15"; cr.inputMode = "decimal";
      cr.value = p.c; cr.setAttribute("aria-label", "Credits for " + p.n);
      cr.addEventListener("input", () => {
        const v = parseFloat(cr.value);
        if (!isNaN(v) && v > 0) { p.c = v; save(); renderSummary(); renderXI(); renderIssues(); drawImage(); }
      });

      const del = document.createElement("button");
      del.type = "button"; del.className = "del"; del.textContent = "×"; del.setAttribute("aria-label", "Remove " + p.n + " from squad");
      del.addEventListener("click", () => {
        if (!confirm("Remove " + p.n + " from this squad list?")) return;
        team.players = team.players.filter((x) => x.id !== p.id);
        selected = selected.filter((s) => s.pid !== p.id);
        if (captain === p.id) captain = null; if (vice === p.id) vice = null;
        save(); renderAll();
      });

      row.append(nm, rs, cr, del);
      box.appendChild(row);
    });
  }

  function toggle(pid) {
    if (isSel(pid)) {
      selected = selected.filter((s) => s.pid !== pid);
      if (captain === pid) captain = null;
      if (vice === pid) vice = null;
    } else {
      const f = find(pid);
      const why = canAdd({ team: f.team, p: f.p });
      if (why) { toast(why); return; }
      selected.push({ team: f.team, pid });
    }
    renderAll();
  }

  /* ---------- summary, XI list, issues ---------- */
  function renderSummary() {
    const t = tally(selected);
    $("sCount").textContent = selected.length + "/" + SIZE;
    const c = $("sCred");
    c.textContent = t.cred.toFixed(1) + "/" + BUDGET;
    c.className = t.cred > BUDGET ? "bad" : "";
    const bar = $("sBar");
    bar.style.width = Math.min(100, (t.cred / BUDGET) * 100) + "%";
    bar.className = t.cred > BUDGET ? "over" : "";
    $("sRoles").textContent = ROLES.map((r) => `${r} ${t.roles[r]}`).join(" · ");
    $("sTeams").textContent = `${teams[teamA].short} ${t.tm[teamA]} · ${teams[teamB].short} ${t.tm[teamB]}`;
  }

  function renderXI() {
    const box = $("xi");
    box.innerHTML = "";
    if (!selected.length) {
      const d = document.createElement("div"); d.className = "empty"; d.textContent = "No players yet. Tap names above or use Auto-pick."; box.appendChild(d);
      return;
    }
    const sorted = selected.map((s) => ({ s, f: find(s.pid) })).filter((x) => x.f)
      .sort((a, b) => ROLES.indexOf(a.f.p.r) - ROLES.indexOf(b.f.p.r) || b.f.p.c - a.f.p.c);
    sorted.forEach(({ s, f }) => {
      const row = document.createElement("div"); row.className = "xrow";
      const n = document.createElement("div"); n.className = "xn";
      n.innerHTML = '<span class="role-b"></span> <span class="t"></span><em></em>';
      n.querySelector(".role-b").textContent = f.p.r;
      n.querySelector(".t").textContent = f.p.n;
      n.querySelector("em").textContent = `${teams[f.team].short} · ${f.p.c} cr`;
      const cBtn = document.createElement("button");
      cBtn.type = "button"; cBtn.className = "cv" + (captain === s.pid ? " on" : ""); cBtn.textContent = "C";
      cBtn.setAttribute("aria-label", "Make " + f.p.n + " captain"); cBtn.setAttribute("aria-pressed", String(captain === s.pid));
      cBtn.addEventListener("click", () => { captain = captain === s.pid ? null : s.pid; if (vice === captain) vice = null; renderAll(); });
      const vBtn = document.createElement("button");
      vBtn.type = "button"; vBtn.className = "cv vc" + (vice === s.pid ? " on" : ""); vBtn.textContent = "VC";
      vBtn.setAttribute("aria-label", "Make " + f.p.n + " vice-captain"); vBtn.setAttribute("aria-pressed", String(vice === s.pid));
      vBtn.addEventListener("click", () => { vice = vice === s.pid ? null : s.pid; if (captain === vice) captain = null; renderAll(); });
      const rm = document.createElement("button");
      rm.type = "button"; rm.className = "del"; rm.textContent = "×"; rm.setAttribute("aria-label", "Remove " + f.p.n + " from XI");
      rm.addEventListener("click", () => toggle(s.pid));
      row.append(n, cBtn, vBtn, rm);
      box.appendChild(row);
    });
  }

  function renderIssues() {
    const el = $("issues");
    const issues = validate(selected);
    if (!issues.length) { el.className = "issues ok"; el.textContent = "Team is valid. Ready to download."; }
    else { el.className = "issues"; el.textContent = issues.join(" "); }
  }

  /* ---------- auto-pick ---------- */
  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  function autoPick() {
    const pool = allPlayers();
    const byRole = {};
    ROLES.forEach((r) => (byRole[r] = pool.filter((e) => e.p.r === r)));
    for (let attempt = 0; attempt < 4000; attempt++) {
      const counts = {}; let sum = 0;
      ROLES.forEach((r) => { counts[r] = RULES[r][0]; sum += counts[r]; });
      while (sum < SIZE) {
        const open = ROLES.filter((r) => counts[r] < RULES[r][1] && counts[r] < byRole[r].length);
        if (!open.length) break;
        const r = open[Math.floor(Math.random() * open.length)];
        counts[r]++; sum++;
      }
      if (sum !== SIZE || ROLES.some((r) => counts[r] > byRole[r].length)) continue;
      let pick = [];
      ROLES.forEach((r) => { pick = pick.concat(shuffle(byRole[r].slice()).slice(0, counts[r])); });
      const t = { [teamA]: 0, [teamB]: 0 }; let cred = 0;
      pick.forEach((e) => { t[e.team]++; cred += e.p.c; });
      if (t[teamA] > MAX_TEAM || t[teamB] > MAX_TEAM || cred > BUDGET + 1e-9) continue;
      selected = pick.map((e) => ({ team: e.team, pid: e.p.id }));
      const top = pick.slice().sort((a, b) => b.p.c - a.p.c).slice(0, 6);
      const c = top[Math.floor(Math.random() * top.length)];
      const rest = top.filter((e) => e !== c);
      captain = c.p.id; vice = rest[Math.floor(Math.random() * rest.length)].p.id;
      renderAll();
      toast("Auto-picked a valid team. Tap again for another.");
      return;
    }
    toast("Couldn't find a valid team. Try lowering credits or adding players.");
  }

  /* ---------- image ---------- */
  const canvas = $("fantasy"), ctx = canvas.getContext("2d");
  function fit(c, text, family, maxPx, minPx, maxW, weight) {
    let px = maxPx;
    for (; px > minPx; px -= 1) { c.font = (weight || "") + " " + px + "px " + family; if (c.measureText(text).width <= maxW) break; }
    c.font = (weight || "") + " " + px + "px " + family;
    return px;
  }
  function initials(n) {
    const w = n.trim().split(/\s+/).filter(Boolean);
    if (!w.length) return "?";
    return (w[0][0] + (w.length > 1 ? w[w.length - 1][0] : "")).toUpperCase();
  }

  function drawImage() {
    const W = 1080, H = 1350, c = ctx;
    c.clearRect(0, 0, W, H);
    const g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "#04100b"); g.addColorStop(0.45, "#0d3a22"); g.addColorStop(1, "#08281a");
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 18; i++) { c.fillStyle = i % 2 ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.05)"; c.fillRect(0, i * (H / 18), W, H / 18); }
    // boundary ellipse + pitch
    c.strokeStyle = "rgba(255,255,255,0.14)"; c.lineWidth = 4;
    c.beginPath(); c.ellipse(W / 2, 740, 500, 520, 0, 0, Math.PI * 2); c.stroke();
    c.beginPath(); c.ellipse(W / 2, 740, 360, 380, 0, 0, Math.PI * 2); c.setLineDash([14, 12]); c.stroke(); c.setLineDash([]);
    c.fillStyle = "rgba(201,176,122,0.18)"; c.fillRect(W / 2 - 36, 470, 72, 540);

    // header
    c.textAlign = "center"; c.textBaseline = "alphabetic";
    c.fillStyle = "#e8c547"; fit(c, "MY FANTASY XI", HEAD, 96, 50, 940); c.fillText("MY FANTASY XI", W / 2, 118);
    c.fillStyle = "#f4f0e6";
    const vs = `${teams[teamA].name.toUpperCase()}  VS  ${teams[teamB].name.toUpperCase()}`;
    fit(c, vs, HEAD, 44, 24, 960); c.fillText(vs, W / 2, 178);

    const t = tally(selected);
    c.fillStyle = "#b7c4b8"; c.font = "600 28px " + BODY;
    c.fillText(`${selected.length}/11 players  •  ${t.cred.toFixed(1)}/100 credits`, W / 2, 222);

    const byRole = {};
    ROLES.forEach((r) => (byRole[r] = []));
    selected.forEach((s) => { const f = find(s.pid); if (f) byRole[f.p.r].push({ s, f }); });
    ROLES.forEach((r) => byRole[r].sort((a, b) => b.f.p.c - a.f.p.c));

    if (!selected.length) {
      c.fillStyle = "rgba(244,240,230,0.75)"; c.font = "700 44px " + BODY;
      c.fillText("Pick 11 players to build your XI", W / 2, 700);
    }

    const rowTop = 262, rowH = 232;
    ROLES.forEach((r, ri) => {
      const list = byRole[r];
      const y0 = rowTop + ri * rowH;
      // role label
      c.font = "700 24px " + BODY;
      const lab = ROLE_LABEL[r].split("").join(String.fromCharCode(8202));
      const lw = c.measureText(lab).width + 36;
      c.fillStyle = "rgba(0,0,0,0.45)";
      c.beginPath(); c.roundRect ? c.roundRect(W / 2 - lw / 2, y0, lw, 38, 19) : c.rect(W / 2 - lw / 2, y0, lw, 38); c.fill();
      c.fillStyle = "#e8c547"; c.textAlign = "center"; c.fillText(lab, W / 2, y0 + 27);
      const n = list.length;
      if (!n) return;
      const slot = Math.min(180, 1000 / n);
      const startX = W / 2 - (slot * (n - 1)) / 2;
      list.forEach(({ s, f }, i) => {
        const cx = startX + i * slot, cy = y0 + 38 + 14 + 52, rad = 50;
        const isA = f.team === teamA;
        c.beginPath(); c.arc(cx, cy, rad, 0, Math.PI * 2);
        c.fillStyle = isA ? "#e8c547" : "#6ec6ff"; c.fill();
        c.lineWidth = 5; c.strokeStyle = "rgba(255,255,255,0.85)"; c.stroke();
        c.fillStyle = "#10281c"; c.textAlign = "center"; c.textBaseline = "middle";
        c.font = "44px " + HEAD; c.fillText(initials(f.p.n), cx, cy + 3);
        c.textBaseline = "alphabetic";
        // name plate
        const nameW = slot - 8;
        c.fillStyle = "#f4f0e6"; fit(c, f.p.n, BODY, 27, 15, nameW, "700");
        c.fillText(f.p.n, cx, cy + rad + 36);
        c.fillStyle = "#b7c4b8"; c.font = "600 22px " + BODY;
        c.fillText(`${teams[f.team].short} • ${f.p.c} cr`, cx, cy + rad + 64);
        // C / VC badge
        const isC = captain === s.pid, isV = vice === s.pid;
        if (isC || isV) {
          const bx = cx + rad * 0.78, by = cy - rad * 0.78;
          c.beginPath(); c.arc(bx, by, 24, 0, Math.PI * 2);
          c.fillStyle = isC ? "#ffffff" : "#cfd8dc"; c.fill();
          c.lineWidth = 4; c.strokeStyle = isC ? "#e8c547" : "#6b7c85"; c.stroke();
          c.fillStyle = "#10281c"; c.textBaseline = "middle"; c.font = (isC ? "26px " : "20px ") + HEAD;
          c.fillText(isC ? "C" : "VC", bx, by + 2); c.textBaseline = "alphabetic";
        }
      });
    });

    // footer
    const cName = captain && find(captain), vName = vice && find(vice);
    c.textAlign = "center";
    c.fillStyle = "#f4f0e6"; c.font = "700 30px " + BODY;
    const cv = `C: ${cName ? cName.p.n : "—"} (2x)   •   VC: ${vName ? vName.p.n : "—"} (1.5x)`;
    fit(c, cv, BODY, 30, 18, 980, "700"); c.fillText(cv, W / 2, 1222);
    if ($("watermark").checked) {
      c.font = "700 34px " + BODY;
      const tw = c.measureText("@cricketpulseai").width + 56;
      c.fillStyle = "rgba(0,0,0,0.5)";
      c.beginPath(); c.roundRect ? c.roundRect(W / 2 - tw / 2, 1240, tw, 54, 27) : c.rect(W / 2 - tw / 2, 1240, tw, 54); c.fill();
      c.fillStyle = "#e8c547"; c.fillText("@cricketpulseai", W / 2, 1278);
    }
    c.fillStyle = "#b7c4b8"; c.font = "600 22px " + BODY;
    c.fillText(DISCLAIMER, W / 2, 1327);
  }

  function download() {
    const issues = validate(selected);
    if (issues.length) { toast("Fix first: " + issues[0]); return; }
    drawImage();
    const name = "my-fantasy-xi.png";
    const go = (href, revoke) => {
      const a = document.createElement("a"); a.href = href; a.download = name; a.rel = "noopener"; a.style.display = "none";
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      if (revoke) setTimeout(() => URL.revokeObjectURL(href), 1500);
    };
    const fallback = () => { try { go(canvas.toDataURL("image/png"), false); } catch (e) { alert("Download failed. Try a different browser, or screenshot the preview."); } };
    if (canvas.toBlob) canvas.toBlob((b) => (b ? go(URL.createObjectURL(b), true) : fallback()), "image/png"); else fallback();
  }

  /* ---------- wiring ---------- */
  function renderAll() {
    renderTabs(); renderRoster(); renderSummary(); renderXI(); renderIssues(); drawImage();
  }

  $("teamSelA").addEventListener("change", (e) => onTeamChange("A", e.target.value));
  $("teamSelB").addEventListener("change", (e) => onTeamChange("B", e.target.value));
  $("search").addEventListener("input", (e) => { query = e.target.value; renderRoster(); });
  $("watermark").addEventListener("change", drawImage);
  $("autoBtn").addEventListener("click", autoPick);
  $("clearBtn").addEventListener("click", () => { selected = []; captain = vice = null; renderAll(); });
  $("downloadBtn").addEventListener("click", download);
  $("addBtn").addEventListener("click", () => {
    const n = $("addName").value.trim();
    const cr = parseFloat($("addCr").value);
    if (!n) { toast("Type a player name first."); return; }
    if (isNaN(cr) || cr <= 0) { toast("Enter credits, e.g. 8.5"); return; }
    teams[viewTeam].players.push({ id: "p" + ++uid, n: n.slice(0, 30), r: $("addRole").value, c: cr });
    $("addName").value = "";
    save(); roleFilter = "ALL"; query = ""; $("search").value = ""; renderChips(); renderAll();
    toast(`Added ${n} to ${teams[viewTeam].short}.`);
  });
  $("resetBtn").addEventListener("click", () => {
    if (!confirm("Reset " + teams[viewTeam].name + " to the original list? Your edits to this squad will be lost.")) return;
    const src = window.SQUADS.find((x) => x.id === viewTeam);
    teams[viewTeam].players = fromSource(src.players);
    selected = selected.filter((s) => s.team !== viewTeam);
    if (!find(captain || "")) captain = null; if (!find(vice || "")) vice = null;
    save(); renderAll();
  });

  fillSelect($("teamSelA"), teamA);
  fillSelect($("teamSelB"), teamB);
  renderChips();
  renderAll();
  const ready = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  Promise.resolve(ready)
    .then(() => document.fonts && document.fonts.load ? Promise.all([document.fonts.load("60px Anton"), document.fonts.load("700 30px 'DM Sans'"), document.fonts.load("600 30px 'DM Sans'")]) : null)
    .catch(() => {})
    .then(() => { drawImage(); window.__ready = true; });
  window.__app = { autoPick, toggle, get state() { return { selected, captain, vice, teamA, teamB }; }, validate: () => validate(selected), tally: () => tally(selected) };
})();
