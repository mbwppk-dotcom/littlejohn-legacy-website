/* ===== EDIT HERE: Broderick's contact details. They appear across the site once filled in. ===== */
const CONTACT = { phone: "", email: "", area: "" };
/* ===== EDIT HERE: plans and prices ===== */
const PLANS = [
  { name: "Credit Special", tag: "Starting point", price: 675, list: ["Credit report review", "Disputes for items that look inaccurate", "A written plan for your next steps", "Progress updates"] },
  { name: "Credit Repair", tag: "Accelerated restoration", price: 1050, list: ["Everything in Credit Special", "Follow-up rounds on items that come back", "Priority on your file", "Guidance on balances and payment habits"] },
  { name: "Repair + Tradeline", tag: "Restore & build, together", price: 1175, badge: "Repair and build", hi: true, list: ["Everything in Credit Repair", "Help adding a positive tradeline", "A plan for building new history"] },
  { name: "Couples Package", tag: "Build wealth as a team", price: 1550, badge: "For two", list: ["Credit work for two people", "One shared plan for goals such as a home or business", "Works out to $775 each"] }
];
const CHECK = ["Government-issued photo ID", "Proof of address, such as a utility bill", "Your latest reports from all three bureaus", "Letters from lenders or collectors", "A list of accounts you do not recognize"];
const $ = i => document.getElementById(i), usd = n => "$" + Math.round(n).toLocaleString("en-US"), num = i => Math.max(0, parseFloat($(i).value) || 0);
const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
{
  $("ph3").src = $("ph").src;
  { const t = ["Barber", "Educator", "Entrepreneur", "Notary Public", "Financial empowerment advocate", "Educate. Empower. Elevate."], h = [...t, ...t].map(x => `<span>${x}</span>`).join(""); $("tick").firstChild.innerHTML = h + h; }
  if (CONTACT.phone) { $("fab").href = "tel:" + CONTACT.phone.replace(/[^+\d]/g, ""); $("fab").setAttribute("aria-label", "Call " + CONTACT.phone); $("fabI").setAttribute("d", "M8 3l4 6-3 3q2 5 7 7l3-3 6 4q0 5-5 5Q4 23 3 8q0-5 5-5z"); }
  // one gentle prompt per device, never while someone is typing or already at the plan finder or form
  { const D = $("ask"), key = "llcs-ask", done = () => { try { return localStorage.getItem(key); } catch { return 1; } }, mark = () => { try { localStorage.setItem(key, 1); } catch {} };
    D.addEventListener("click", e => { if (e.target === D || e.target.closest("a,button")) D.close(); });
    const show = () => { if (done() || D.open) return; const a = document.activeElement, near = ["tools", "contact"].some(i => { const r = $(i).getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; }); if (document.hidden || near || /INPUT|TEXTAREA|SELECT/.test(a?.tagName) || $("nav").classList.contains("open")) { setTimeout(show, 15000); return; } mark(); D.showModal(); };
    setTimeout(show, 30000); }
  $("menu").onclick = () => $("menu").setAttribute("aria-expanded", $("nav").classList.toggle("open"));
  $("nav").onclick = e => { if (e.target.closest("a")) { $("nav").classList.remove("open"); $("menu").setAttribute("aria-expanded", false); } };

  // plans
  $("pl").innerHTML = PLANS.map(p => `<article class="plan${p.hi ? " hi" : ""}">${p.badge ? `<span class="bdg">${p.badge}</span>` : ""}<h3>${p.name}</h3><p class="tag">${p.tag}</p><div class="pr">${usd(p.price)}</div><ul>${p.list.map(x => `<li>${x}</li>`).join("")}</ul><a class="btn${p.hi ? "" : " w"}" href="#contact" data-pick="${p.name}">Request this plan</a></article>`).join("");
  $("fsvc").innerHTML = PLANS.map(p => `<option value="${p.name}">${p.name}, ${usd(p.price)}</option>`).join("") + "<option selected>Not sure yet</option><option>Notary service</option>";
  document.addEventListener("click", e => { const a = e.target.closest("[data-pick]"); if (a) $("fsvc").value = a.dataset.pick; });
  if (matchMedia("(hover:hover)").matches && !calm) document.querySelectorAll(".plan").forEach(c => {
    c.onpointermove = e => { const r = c.getBoundingClientRect(); c.style.setProperty("--ry", ((e.clientX - r.left) / r.width - .5) * 16 + "deg"); c.style.setProperty("--rx", (.5 - (e.clientY - r.top) / r.height) * 10 + "deg"); };
    c.onpointerleave = () => { c.style.setProperty("--rx", "0deg"); c.style.setProperty("--ry", "0deg"); };
  });

  // score dial
  const BANDS = [[300, 580, "Poor", "#566273", "#323b47", "Start with your reports. Look for errors, collections and anything past due."], [580, 670, "Fair", "#93a1b4", "#566273", "Check for errors, bring past-due accounts current and lower your card balances."], [670, 740, "Good", "#b5d2fd", "#5f86bd", "Keep every payment on time and keep balances low on each card."], [740, 800, "Very good", "#6aa5fa", "#2d5fae", "Protect it. Limit new applications and keep older accounts open."], [800, 851, "Exceptional", "#2b6ee2", "#153d85", "Stay steady and check your reports for mistakes a few times a year."]];
  const ang = s => Math.PI * (1 - (s - 300) / 551), pt = (r, a, dy) => [200 + r * Math.cos(a), 196 - r * Math.sin(a) + dy].map(v => v.toFixed(1)).join(" ");
  const arc = (a, b, dy, f) => { const p = ang(a + 2), q = ang(b - 2); return `<path fill="${f}" d="M${pt(178, p, dy)}A178 178 0 0 1 ${pt(178, q, dy)}L${pt(112, q, dy)}A112 112 0 0 0 ${pt(112, p, dy)}Z"/>`; };
  let dial = ""; for (let d = 16; d > 0; d -= 2) dial += BANDS.map(b => arc(b[0], b[1], d, b[4])).join("");
  dial += BANDS.map(b => arc(b[0], b[1], 0, b[3])).join("");
  $("gauge").innerHTML = dial + `<g id="ndl"><path d="M190 196 200 62l10 134z" fill="#f3f7fc"/><path d="M200 62l10 134h-10z" fill="#92b0d9"/></g><circle cx="200" cy="202" r="24" fill="#092854"/><circle cx="200" cy="196" r="24" fill="#619df1"/><circle cx="194" cy="189" r="8" fill="#e4edf8"/>`;
  const score = () => { const v = +$("score").value, b = BANDS.find(b => v < b[1]); $("scoreV").textContent = v; $("scoreB").textContent = b[2]; $("scoreT").textContent = b[5]; $("ndl").setAttribute("transform", `rotate(${(90 - ang(v) * 180 / Math.PI).toFixed(1)} 200 196)`); $("gauge").setAttribute("aria-label", `Score ${v}, ${b[2]}`); };

  // card use
  const use = () => { const b = num("b1") + num("b2") + num("b3"), l = num("l1") + num("l2") + num("l3");
    if (!l) { $("useV").textContent = "Add a limit"; $("useI").style.width = 0; $("useT").textContent = "Enter at least one credit limit to see your usage."; return; }
    const p = b / l * 100; $("useV").textContent = (p > 0 && p < 1 ? "Under 1" : Math.round(p)) + "% used"; $("useI").style.width = Math.min(100, p) + "%";
    const t = x => Math.ceil(b - l * x); $("useT").textContent = p > 30 ? `Pay down ${usd(t(.3))} to reach 30%, or ${usd(t(.1))} to reach 10%.` : p > 10 ? `You are within 30%. Pay down ${usd(t(.1))} to reach 10%.` : "You are at or under 10% of your total limit."; };

  // loan cost
  const pay = (P, r, n) => r ? P * r / (1 - (1 + r) ** -n) : P / n;
  const loan = () => { const P = num("amt"), n = Math.round(num("mon")); if (!P || !n) { $("lnV").textContent = "Add an amount"; $("lnT").textContent = "Enter a loan amount and a length in months."; $("lnB").textContent = ""; return; } const a = num("r1"), b = num("r2"), A = pay(P, a / 1200, n), B = pay(P, b / 1200, n), ia = A * n - P, ib = B * n - P, d = Math.abs(ia - ib), m = Math.max(ia, ib, 1);
    $("lnV").textContent = d < 1 ? "Same cost" : usd(d) + " less interest"; $("lnT").textContent = `${usd(A)} a month at ${a}%, ${usd(B)} a month at ${b}%.`;
    $("lnB").innerHTML = [[a, ia, "linear-gradient(#b7c3d2,#7a889b 45%,#4a5565)"], [b, ib, "linear-gradient(#b5d2fd,#5d9bf5 45%,#2a5fb4)"]].map(x => `<div class="lb"><span>${x[0]}% APR</span><div><i style="width:${x[1] / m * 100}%;background:${x[2]}"></i></div><span>${usd(x[1])}</span></div>`).join("") + '<p class="sm" style="margin:0">Total interest paid over the loan</p>'; };

  // plan finder
  const find = () => { const i = $("q1b").checked ? 3 : $("q2b").checked ? 2 : $("q3b").checked ? 1 : 0, p = PLANS[i];
    $("finV").textContent = p.name; $("finT").textContent = usd(p.price) + ". " + ["Good for a first pass at your reports.", "Good when you want follow-up rounds and priority.", "Good when you want to repair and build at once.", "Good when you are working toward a goal together."][i]; $("finA").dataset.pick = p.name; };
  [["score", score], ["b1 l1 b2 l2 b3 l3", use], ["amt mon r1 r2", loan], ["q1a q1b q2a q2b q3a q3b", find]].forEach(([ids, f]) => { ids.split(" ").forEach(i => { $(i).addEventListener("input", f); $(i).addEventListener("change", f); }); f(); });

  // credit checkup, remembered on this device
  const STEPS = ['I have my reports from all three bureaus (free at <a href="https://www.annualcreditreport.com/">AnnualCreditReport.com</a>)', "My name and addresses are correct", "I recognize every account and inquiry", "I compared late payments with my own records", "I know my card balances and limits", "Automatic payments are set up", "I have paused new credit applications", "I have written down my main goal"];
  let did = []; try { did = JSON.parse(localStorage.getItem("llcs-checkup")) || []; } catch {}
  $("cuL").innerHTML = STEPS.map((c, i) => `<li><label><input type="checkbox" id="cu${i}" ${Array.isArray(did) && did.includes(i) ? "checked" : ""}><span>${c}</span></label></li>`).join("");
  const cup = () => { const on = STEPS.map((_, i) => i).filter(i => $("cu" + i).checked), n = on.length; $("cuN").textContent = n + "/8"; $("cuR").setAttribute("stroke-dasharray", n / 8 * 100 + " 200"); $("cuS").setAttribute("aria-label", n + " of 8 steps done"); $("cuT").textContent = n === 8 ? "All done. You are ready to talk about your credit." : n ? 8 - n + " left. Keep going." : "Start with your free reports."; try { localStorage.setItem("llcs-checkup", JSON.stringify(on)); } catch {} };
  $("cuL").onchange = cup; cup();

  // payoff planner
  const payoff = () => { const B = num("pB"), m = num("pR") / 1200, M = num("pM"), X = num("pX"), out = (a, b) => { $("pV").textContent = a; $("pT").textContent = b; $("pL").textContent = ""; };
    if (!B || !M) return out("Add your numbers", "Enter a balance and a monthly payment.");
    if (M <= B * m) return out("Payment is too low", `Interest is about ${usd(B * m)} a month, so the balance would not go down.`);
    const run = q => { let x = B, n = 0, t = 0; while (x > .005 && n < 1200) { const i = x * m; t += i; x -= Math.min(q, x + i) - i; n++; } return [n, t]; }, len = n => n > 11 ? `${Math.floor(n / 12)} yr${n % 12 ? ` ${n % 12} mo` : ""}` : `${n} mo`, a = run(M), b = run(M + X);
    if (a[0] >= 1200) return out("Over 100 years", "Try a higher payment.");
    $("pV").textContent = "Paid off in " + len(a[0]); $("pT").textContent = `About ${usd(a[1])} in interest.` + (X && b[0] < a[0] ? ` Paying ${usd(X)} more each month finishes in ${len(b[0])} and saves about ${usd(a[1] - b[1])}.` : "");
    const mx = Math.max(a[0], 1); $("pL").innerHTML = [[usd(M) + "/mo", a[0], "linear-gradient(#b7c3d2,#7a889b 45%,#4a5565)"], ...(X ? [[usd(M + X) + "/mo", b[0], "linear-gradient(#b5d2fd,#5d9bf5 45%,#2a5fb4)"]] : [])].map(x => `<div class="lb"><span>${x[0]}</span><div><i style="width:${x[1] / mx * 100}%;background:${x[2]}"></i></div><span>${len(x[1])}</span></div>`).join(""); };
  ["pB", "pR", "pM", "pX"].forEach(i => $(i).addEventListener("input", payoff)); payoff();

  // highlight the section in view
  { const L = [...document.querySelectorAll("#nav a")], navIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) L.forEach(a => a.classList.toggle("now", a.hash === "#" + e.target.id)); }), { rootMargin: "-45% 0px -50% 0px" }); document.querySelectorAll("section[id]").forEach(e => navIO.observe(e)); }

  // checklist, remembered on this device
  let kept = []; try { kept = JSON.parse(localStorage.getItem("llcs-check")) || []; } catch {}
  $("chk").innerHTML = CHECK.map((c, i) => `<li><label><input type="checkbox" id="ck${i}" ${kept.includes(i) ? "checked" : ""}><span>${c}${i === 2 ? ' (free at <a href="https://www.annualcreditreport.com/">AnnualCreditReport.com</a>)' : ""}</span></label></li>`).join("");
  const tick = () => { const on = CHECK.map((_, i) => i).filter(i => $("ck" + i).checked); $("chkN").textContent = on.length === CHECK.length ? "You have everything." : `${on.length} of ${CHECK.length} ready`; try { localStorage.setItem("llcs-check", JSON.stringify(on)); } catch {} };
  $("chk").onchange = tick; tick();

  // contact details and request form
  const row = (k, v, h) => { const li = document.createElement("li"), b = document.createElement("b"); b.textContent = k; li.append(b); if (v && h) { const a = document.createElement("a"); a.href = h; a.textContent = v; li.append(a); } else li.append(v || "to be added"); $("dir").append(li); };
  row("Phone", CONTACT.phone, "tel:" + CONTACT.phone.replace(/[^+\d]/g, "")); row("Email", CONTACT.email, "mailto:" + CONTACT.email); if (CONTACT.area) row("Serving", CONTACT.area);
  const now = new Date(); $("fday").min = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map(n => String(n).padStart(2, "0")).join("-");
  $("req").onsubmit = e => { e.preventDefault(); const v = i => $(i).value.trim(), bad = (m, i) => { $("err").textContent = m; $("done").textContent = ""; $(i).focus(); };
    if (!v("fname")) return bad("Please add your name.", "fname"); if (!v("ftel") && !v("fmail")) return bad("Please add a phone number or an email address.", "ftel");
    if (v("fmail") && !/^\S+@\S+\.\S+$/.test(v("fmail"))) return bad("That email address does not look complete.", "fmail"); if (v("fday") && v("fday") < $("fday").min) return bad("Please choose today or a later day.", "fday");
    $("err").textContent = "";
    const day = v("fday") ? new Date(v("fday") + "T12:00").toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" }) : "Any day";
    const text = [["Name", v("fname")], ["Phone", v("ftel")], ["Email", v("fmail")], ["Service", v("fsvc")], ["Preferred time", day + ", " + v("ftime").toLowerCase()], ["Goal", v("fgoal")]].filter(x => x[1]).map(x => x.join(": ")).join("\n");
    const D = $("done"); D.textContent = ""; const h = document.createElement("strong"), p = document.createElement("pre"), c = document.createElement("button");
    h.textContent = CONTACT.email ? "Your request is ready. Send it by email:" : CONTACT.phone ? "Your request is ready. Copy it and text it to " + CONTACT.phone + "." : "Your request is ready, but it has not been sent. Contact details still need to be added to this site.";
    p.textContent = text; c.type = "button"; c.className = "btn w"; c.textContent = "Copy request"; c.onclick = async () => { try { await navigator.clipboard.writeText(text); c.textContent = "Copied"; } catch { c.textContent = "Select the text above to copy"; } };
    D.append(h, p); if (CONTACT.email) { const a = document.createElement("a"); a.className = "btn"; a.style.marginRight = "14px"; a.href = "mailto:" + CONTACT.email + "?subject=" + encodeURIComponent("Consultation request: " + v("fsvc")) + "&body=" + encodeURIComponent(text); a.textContent = "Open email"; D.append(a); } D.append(c); D.focus({ preventScroll: true }); D.scrollIntoView({ block: "nearest" }); };
  const barIO = new IntersectionObserver(es => { for (const x of es) seen[x.target.id] = x.isIntersecting; for (const i of ["bar", "fab"]) $(i).classList.toggle("on", !seen.home && !seen.contact); }), seen = { home: true }; barIO.observe($("home")); barIO.observe($("contact"));
}
