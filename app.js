"use strict";

/* Phishing Awareness Trainer — fictional training examples only (.example domains). */

const CATEGORIES = {
  sender:     { label: "Sender spoofing", tip: "Compare the full address with the organisation’s real domain. Lookalike spellings and extra words are classic spoofs." },
  link:       { label: "Malicious links", tip: "Hover (or tap) before you click. If the destination domain doesn’t match the sender’s real domain, don’t follow it." },
  urgency:    { label: "Urgency & threats", tip: "“Act in 24 hours or lose access” is pressure designed to stop you thinking. Slow down and verify separately." },
  attachment: { label: "Unexpected attachments", tip: "Invoices, salary files or documents you weren’t expecting — especially .html/.zip/.exe — should not be opened." },
  greeting:   { label: "Generic greetings", tip: "“Dear Customer / Dear Employee” from a service that knows your name suggests a mass-sent lure." },
  request:    { label: "Unexpected / too-good requests", tip: "Prizes you never entered, payments you don’t owe, or documents you never asked for are lures, not luck." }
};

const GUIDE = [
  { cat: "sender", title: "1. Spoofed sender address", body: "Attackers copy a display name (“SecureBank Support”) but send from a lookalike domain. Always read the full address after the @, character by character.", example: "support@securebank-verify.example — extra “-verify” vs the real securebank.example.", doText: "Do: check the domain, and contact the organisation via a number/site you already trust." },
  { cat: "link", title: "2. Links that lie", body: "Link text can say anything. The real destination is what matters — hover on desktop or tap-and-hold / tap to reveal on mobile before opening.", example: "“Verify your account” → securebank-verify.example/login-verify (not the bank’s domain).", doText: "Do: type the real site address yourself instead of using the email’s link." },
  { cat: "urgency", title: "3. Urgency & threats", body: "Deadlines, account closures and “final warnings” rush you into clicking before you check. Legitimate organisations rarely demand instant action by email alone.", example: "“Confirm within 24 hours or your account will be closed.”", doText: "Do: pause. Urgency is the attacker’s tool — verification takes one extra minute." },
  { cat: "attachment", title: "4. Unexpected attachments", body: "Attachments can carry malware or fake login pages. Be especially wary of .html, .zip, .exe and macro documents you weren’t expecting.", example: "“Salary_Update.html” attached to a payroll message you never requested.", doText: "Do: don’t open it. Ask the sender via a separate channel whether they sent it." },
  { cat: "greeting", title: "5. Generic greetings", body: "Real account mail usually uses your name. “Dear Customer”, “Dear Employee” or “Dear Winner” hints at a mass lure sent to thousands.", example: "“Dear Customer, unusual activity was detected…” from a “bank” that knows your name.", doText: "Do: treat generic greetings as a prompt to scrutinise everything else." },
  { cat: "request", title: "6. Too-good / unexpected requests", body: "Prizes, refunds, parcel fees and shared documents you never asked for are bait. If you didn’t enter, order or request it, be suspicious.", example: "“You’ve won a reward — claim in 12 hours” for a draw you never entered.", doText: "Do: verify through the official app/site you open yourself — never via the message." }
];

const CHECKLIST = [
  { title: "Stop and don’t enter anything else", text: "Close the page/tab. Don’t type passwords, codes or payment details, and don’t download anything further." },
  { title: "Tell IT / security straight away", text: "Report the message (use your mail app’s Report Phishing button if available) and say exactly what you clicked or opened. Fast reporting protects everyone." },
  { title: "Change the password from a safe device", text: "If you entered a password anywhere, change it immediately via the real site/app you open yourself — and anywhere you reused it. Turn on multi-factor authentication." },
  { title: "Check for damage", text: "Review recent account activity, sent mail and forwarding rules. Contact your bank via its official number if payment details were involved." },
  { title: "Scan and update", text: "Run your antivirus/endpoint scan if you opened an attachment, and install pending updates. Follow IT’s guidance on whether the device should stay offline." },
  { title: "Warn others & learn the cue", text: "Tell teammates who may have received the same message, and note which red flag you missed so you spot it next time." }
];

/* Segment format: {t:"text"} or {t:"text", flag:"id", link:"https://…example/…"} */
const EMAILS = [
  {
    id: "bank-verify", type: "phishing",
    senderName: "SecureBank Support", senderEmail: "support@securebank-verify.example", avatar: "S",
    date: "Today, 09:14", subject: "Urgent: verify your account within 24 hours",
    flags: [
      { id: "sender", category: "sender", label: "Spoofed sender domain", explanation: "The real bank in this training scenario uses securebank.example. “securebank-verify.example” adds “-verify” — a lookalike domain." },
      { id: "greeting", category: "greeting", label: "Generic greeting", explanation: "“Dear Customer” — your bank would address you by name on account-security mail." },
      { id: "urgency", category: "urgency", label: "Urgency & threat", explanation: "“Within 24 hours or your account will be closed” pressures you to click before checking." },
      { id: "link1", category: "link", label: "Link to lookalike domain", explanation: "The button leads to securebank-verify.example, not the bank’s real domain. Always reveal a link’s destination first." }
    ],
    body: [
      [{ t: "Dear Customer,", flag: "greeting" }],
      [{ t: "We detected unusual activity on your account. " }, { t: "Confirm your details within 24 hours or your account will be closed.", flag: "urgency" }],
      [{ t: "Verify your account now", flag: "link1", link: "https://securebank-verify.example/login-verify" }, { t: " to restore full access." }],
      [{ t: "Thank you,\nSecureBank Security Team" }]
    ],
    verdictWhy: "This is phishing: a lookalike sender domain, a generic greeting, a closure threat and a link to the fake domain. A real bank alert should be checked by opening the bank’s app/site yourself."
  },
  {
    id: "it-maintenance", type: "legit",
    senderName: "Workplace IT", senderEmail: "it@workplace.example", avatar: "W",
    date: "Today, 08:02", subject: "Planned maintenance: Sunday 02:00–04:00",
    flags: [],
    body: [
      [{ t: "Hi Suryansh,", flag: "greeting" }],
      [{ t: "Our systems will be briefly unavailable this Sunday between 02:00 and 04:00 for planned maintenance. No action is needed from you." }],
      [{ t: "You can read the schedule on the intranet: " }, { t: "workplace.example/maintenance", flag: "link1", link: "https://workplace.example/maintenance" }, { t: "." }],
      [{ t: "Thanks,\nWorkplace IT (it@workplace.example)" }]
    ],
    verdictWhy: "This looks legit: it comes from the expected workplace.example domain, addresses you by name, asks for nothing, and the link stays on the same domain. No urgency, no attachment, no credential request."
  },
  {
    id: "parcel-fee", type: "phishing",
    senderName: "QuickParcel Delivery", senderEmail: "delivery@quickparcel-track.example", avatar: "Q",
    date: "Yesterday, 18:41", subject: "Your parcel is held — pay the release fee today",
    flags: [
      { id: "sender", category: "sender", label: "Sender domain mismatch", explanation: "QuickParcel’s real domain in this scenario is quickparcel.example; this mail uses quickparcel-track.example." },
      { id: "greeting", category: "greeting", label: "Generic greeting", explanation: "“Dear Recipient” — a real courier with your parcel would use your name and tracking reference." },
      { id: "request", category: "request", label: "Unexpected payment request", explanation: "A small “release fee” for a parcel you may not even be expecting is a classic card-harvesting lure." },
      { id: "link1", category: "link", label: "Payment link to fake domain", explanation: "The payment link goes to quickparcel-track.example, not the courier’s real site." },
      { id: "attachment", category: "attachment", label: "Unexpected invoice attachment", explanation: "An attached “invoice” you never requested can carry malware or a fake payment page." }
    ],
    body: [
      [{ t: "Dear Recipient,", flag: "greeting" }],
      [{ t: "Your parcel could not be delivered and is being held at our depot. " }, { t: "Pay the 1.99 release fee today to arrange redelivery.", flag: "request" }],
      [{ t: "Pay release fee", flag: "link1", link: "https://quickparcel-track.example/pay" }, { t: " — your invoice is also attached for reference." }],
      [{ t: "QuickParcel Customer Care" }]
    ],
    attachment: { name: "Parcel_Invoice.html", note: "HTML attachment · 18 KB", flag: "attachment" },
    verdictWhy: "Phishing: lookalike sender, generic greeting, an unexpected small payment, a fake-domain payment link and an HTML “invoice”. Real couriers can be checked by typing their official site yourself."
  },
  {
    id: "manager-meeting", type: "legit",
    senderName: "Priya Sharma", senderEmail: "priya.sharma@workplace.example", avatar: "P",
    date: "Yesterday, 16:20", subject: "Moving Thursday’s sync to 15:00",
    flags: [],
    body: [
      [{ t: "Hi Suryansh,", flag: "greeting" }],
      [{ t: "Can we move Thursday’s sync to 15:00? I’ve updated the invite — the agenda is unchanged. Let me know if that clashes with anything." }],
      [{ t: "Calendar: " }, { t: "workplace.example/calendar", flag: "link1", link: "https://workplace.example/calendar" }],
      [{ t: "Thanks,\nPriya" }]
    ],
    verdictWhy: "Legitimate: a known colleague on the workplace.example domain, a personal greeting, a routine request, and a same-domain calendar link. Nothing urgent, no attachment, nothing to “verify”."
  },
  {
    id: "payroll-update", type: "phishing",
    senderName: "HR Payroll", senderEmail: "payroll@workplace-payroll-update.example", avatar: "H",
    date: "Mon, 11:05", subject: "Action required: updated salary structure",
    flags: [
      { id: "sender", category: "sender", label: "Lookalike HR domain", explanation: "Your employer uses workplace.example. “workplace-payroll-update.example” is a different, attacker-controlled domain." },
      { id: "greeting", category: "greeting", label: "Generic greeting", explanation: "“Dear Employee” from HR/Payroll, who know your name and employee ID, is a mass-lure signal." },
      { id: "urgency", category: "urgency", label: "Deadline pressure", explanation: "“Submit today to avoid a salary delay” manufactures urgency around money." },
      { id: "attachment", category: "attachment", label: "Dangerous HTML attachment", explanation: "An .html “salary” file commonly opens a fake login page. Payroll documents belong in your HR portal, not email attachments." }
    ],
    body: [
      [{ t: "Dear Employee,", flag: "greeting" }],
      [{ t: "Your salary structure has been updated. " }, { t: "Please review and submit the attached form today to avoid a salary delay.", flag: "urgency" }],
      [{ t: "Open the attachment to confirm your updated details." }],
      [{ t: "HR Payroll Team" }]
    ],
    attachment: { name: "Salary_Update.html", note: "HTML attachment · 24 KB", flag: "attachment" },
    verdictWhy: "Phishing: a lookalike HR domain, generic greeting, salary-delay pressure and an HTML attachment. Check payroll only inside your real HR portal, opened by you."
  },
  {
    id: "tech-newsletter", type: "legit",
    senderName: "Tech Weekly", senderEmail: "news@techweekly.example", avatar: "T",
    date: "Sun, 07:30", subject: "Tech Weekly #142: chips, cloud and AI tools",
    flags: [],
    body: [
      [{ t: "Hi Suryansh,", flag: "greeting" }],
      [{ t: "This week: smaller chips, cheaper cloud storage, and three AI tools worth trying. You’re receiving this because you subscribed to Tech Weekly." }],
      [{ t: "Read this week’s issue: " }, { t: "techweekly.example/issues/142", flag: "link1", link: "https://techweekly.example/issues/142" }],
      [{ t: "Don’t want these? Unsubscribe any time from the same domain." }]
    ],
    verdictWhy: "Legitimate: an expected newsletter from its own domain, addressed to you by name, with same-domain links and a normal unsubscribe line. It asks for no credentials, payment or urgent action."
  },
  {
    id: "prize-claim", type: "phishing",
    senderName: "MegaRewards", senderEmail: "winner@mega-rewards-claim.example", avatar: "M",
    date: "Sat, 21:12", subject: "You won! Claim your reward in the next 12 hours",
    flags: [
      { id: "sender", category: "sender", label: "Unverifiable sender", explanation: "“mega-rewards-claim.example” is not a brand you have any relationship with — anyone can register a rewards-sounding domain." },
      { id: "greeting", category: "greeting", label: "Generic greeting", explanation: "“Dear Winner” — a genuine prize organiser would know who entered." },
      { id: "request", category: "request", label: "Too-good-to-be-true prize", explanation: "A prize from a draw you never entered is bait for card details or “claim fees”." },
      { id: "urgency", category: "urgency", label: "Countdown pressure", explanation: "“In the next 12 hours” stops you checking whether the draw even exists." },
      { id: "link1", category: "link", label: "Claim link to lure domain", explanation: "The claim link stays on the lure domain, where a fake form would harvest your details." }
    ],
    body: [
      [{ t: "Dear Winner,", flag: "greeting" }],
      [{ t: "Congratulations! You have been selected for a MegaRewards gift card. " }, { t: "Claim your reward in the next 12 hours before it expires.", flag: "urgency" }],
      [{ t: "Claim your reward", flag: "link1", link: "https://mega-rewards-claim.example/claim" }, { t: " and confirm your details to receive it." }],
      [{ t: "MegaRewards Team" }]
    ],
    verdictWhy: "Phishing: an unknown rewards domain, “Dear Winner”, a prize you never entered for, a 12-hour countdown and a claim link. If you didn’t enter, you didn’t win."
  },
  {
    id: "doc-share", type: "phishing",
    senderName: "CloudDocs Share", senderEmail: "share@cloud-docs-secure.example", avatar: "C",
    date: "Fri, 13:47", subject: "A document was shared with you: Invoice_Q3",
    flags: [
      { id: "sender", category: "sender", label: "Generic sharing-service spoof", explanation: "“cloud-docs-secure.example” imitates a document service without being one you use; your workplace files live on workplace.example." },
      { id: "request", category: "request", label: "Unexpected shared document", explanation: "An invoice document from nobody you know, with no context, is a common credential-harvest lure." },
      { id: "link1", category: "link", label: "View link to fake service", explanation: "“View document” leads to cloud-docs-secure.example — a page that would mimic a login screen. (This trainer never shows one.)" }
    ],
    body: [
      [{ t: "Hello,", flag: "greeting" }],
      [{ t: "A document has been shared with you: " }, { t: "Invoice_Q3 — please review and approve.", flag: "request" }],
      [{ t: "View document", flag: "link1", link: "https://cloud-docs-secure.example/view/invoice-q3" }],
      [{ t: "CloudDocs Notifications" }]
    ],
    verdictWhy: "Phishing: a fake sharing-service domain and an unexplained invoice document. Open shared files only from your real workspace, and ask the supposed sender separately."
  },
  {
    id: "book-order", type: "legit",
    senderName: "BookNest Orders", senderEmail: "orders@booknest.example", avatar: "B",
    date: "Thu, 19:03", subject: "Order confirmed: “The Pragmatic Programmer”",
    flags: [],
    body: [
      [{ t: "Hi Suryansh,", flag: "greeting" }],
      [{ t: "Thanks for your order. “The Pragmatic Programmer” is confirmed and will arrive in 3–4 days. No further payment is needed." }],
      [{ t: "Track your order: " }, { t: "booknest.example/orders", flag: "link1", link: "https://booknest.example/orders" }],
      [{ t: "BookNest" }]
    ],
    verdictWhy: "Legitimate: an expected order confirmation from the shop’s own domain, addressed to you by name, stating no further payment is needed, with a same-domain tracking link."
  },
  {
    id: "password-expiry", type: "phishing",
    senderName: "IT Helpdesk", senderEmail: "helpdesk@workplace-it-support.example", avatar: "I",
    date: "Wed, 09:58", subject: "Your password expires today — reset now",
    flags: [
      { id: "sender", category: "sender", label: "Lookalike IT domain", explanation: "Real IT mail in this scenario comes from workplace.example. “workplace-it-support.example” is a lookalike." },
      { id: "urgency", category: "urgency", label: "Same-day expiry threat", explanation: "“Expires today” plus loss-of-access wording is designed to make you click a reset link immediately." },
      { id: "link1", category: "link", label: "Reset link to fake domain", explanation: "The reset link goes to the lookalike domain. Real password resets start from your organisation’s known portal — never from an emailed link. This trainer contains no password fields at all." }
    ],
    body: [
      [{ t: "Hello,", flag: "greeting" }],
      [{ t: "Your workplace password expires today. " }, { t: "Reset it now to avoid losing access to your account.", flag: "urgency" }],
      [{ t: "Reset password", flag: "link1", link: "https://workplace-it-support.example/reset" }],
      [{ t: "IT Helpdesk" }]
    ],
    verdictWhy: "Phishing: a lookalike IT domain, a same-day expiry threat and a reset link to the fake domain. Always reset passwords via the official portal you navigate to yourself."
  }
];

/* ---------- State ---------- */
const $ = (id) => document.getElementById(id);
const BEST_KEY = "phishingTrainerBestV1";
let order = [], idx = 0, score = 0, verdictsCorrect = 0, answered = 0;
let chosenVerdict = null, selected = new Set(), submitted = false;
let catStats = {}, history = [];

function freshCatStats() {
  const s = {};
  Object.keys(CATEGORIES).forEach((k) => { s[k] = { total: 0, spotted: 0 }; });
  EMAILS.forEach((e) => e.flags.forEach((f) => { s[f.category].total += 1; }));
  return s;
}
function maxScore() {
  return EMAILS.reduce((sum, e) => sum + 100 + e.flags.length * 25, 0);
}
function totalFlags() { return EMAILS.reduce((n, e) => n + e.flags.length, 0); }
function shuffleArr(a) {
  const arr = a.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
function announce(msg) { $("liveRegion").textContent = msg; }

/* ---------- Best score ---------- */
function loadBest() {
  try { return JSON.parse(localStorage.getItem(BEST_KEY) || "null"); } catch (e) { return null; }
}
function showBest() {
  const b = loadBest();
  $("bestChip").textContent = b ? "Best: " + b.score + " (" + b.pct + "%)" : "Best: —";
  $("bestLine").textContent = b
    ? "Best score on this device: " + b.score + " / " + maxScore() + " (" + b.pct + "%) — " + b.grade + ". Can you beat it?"
    : "No completed run yet. Your best score will be saved on this device.";
}

/* ---------- Views ---------- */
function showView(name) {
  document.querySelectorAll(".view").forEach((v) => v.classList.remove("is-active"));
  $("view-" + name).classList.add("is-active");
  document.querySelectorAll(".nav-btn").forEach((b) => b.classList.toggle("is-active", b.dataset.view === name));
  window.scrollTo({ top: 0, behavior: "smooth" });
}
document.querySelectorAll(".nav-btn").forEach((b) => b.addEventListener("click", () => showView(b.dataset.view)));
document.querySelectorAll("[data-goto]").forEach((b) => b.addEventListener("click", () => showView(b.dataset.goto)));
$("brandHome").addEventListener("click", (e) => { e.preventDefault(); showView("trainer"); });

/* ---------- Rendering emails ---------- */
function segHTML(seg) {
  const text = seg.t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/\n/g, "<br>");
  if (!seg.flag) return text;
  const linkCls = seg.link ? " fake-link" : "";
  const tip = seg.link ? '<span class="link-tip">→ ' + seg.link + "</span>" : "";
  const linkAttr = seg.link ? ' data-link="' + seg.link + '"' : "";
  return '<button type="button" class="flag-el' + linkCls + '" data-flag="' + seg.flag + '"' + linkAttr + ' aria-pressed="false" title="Tap if this looks suspicious">' + text + tip + "</button>";
}

function renderEmail() {
  const e = order[idx];
  chosenVerdict = null; selected = new Set(); submitted = false;
  $("roundLabel").textContent = "Email " + (idx + 1) + " of " + order.length;
  $("liveScore").textContent = score;
  $("liveCorrect").textContent = verdictsCorrect + " / " + answered;
  const pct = Math.round((idx / order.length) * 100);
  $("progressBar").style.width = pct + "%";
  $("progressBarWrap").setAttribute("aria-valuenow", pct);

  $("senderAvatar").textContent = e.avatar;
  $("senderName").textContent = e.senderName;
  $("senderEmail").textContent = "<" + e.senderEmail + ">";
  $("emailDate").textContent = e.date;
  $("emailSubject").textContent = e.subject;

  const senderEl = $("senderEl");
  senderEl.classList.remove("is-selected"); senderEl.setAttribute("aria-pressed", "false"); senderEl.disabled = false;

  $("emailBody").innerHTML = e.body.map((para) => "<p>" + para.map(segHTML).join("") + "</p>").join("");

  const att = $("attachmentBar");
  if (e.attachment) {
    att.innerHTML = '<button type="button" class="flag-el attachment-bar" data-flag="' + e.attachment.flag + '" aria-pressed="false" title="Tap if this attachment looks suspicious"><span class="att-icon" aria-hidden="true">📎</span><span><strong>' + e.attachment.name + "</strong><br><small>" + e.attachment.note + " · Training example — nothing can be downloaded</small></span></button>";
  } else { att.innerHTML = ""; }

  $("linkReveal").classList.add("hidden"); $("linkReveal").textContent = "";
  $("feedbackPanel").classList.add("hidden"); $("feedbackPanel").innerHTML = "";
  $("verdictPhishing").classList.remove("is-chosen"); $("verdictLegit").classList.remove("is-chosen");
  $("verdictPhishing").setAttribute("aria-pressed", "false"); $("verdictLegit").setAttribute("aria-pressed", "false");
  $("submitBtn").disabled = true;
  updateSelectedBar();
  bindFlagEls();
  announce("Email " + (idx + 1) + " of " + order.length + ": " + e.subject);
}

function flagLabel(email, flagId) {
  const f = email.flags.find((x) => x.id === flagId);
  if (f) return f.label;
  const names = { sender: "Sender", greeting: "Greeting", link1: "Link", urgency: "Urgent wording", request: "Request wording", attachment: "Attachment" };
  return names[flagId] || flagId;
}

function updateSelectedBar() {
  const e = order[idx];
  $("selectedList").textContent = selected.size
    ? Array.from(selected).map((id) => flagLabel(e, id)).join(" · ")
    : "None yet — tap suspicious parts above.";
}

function bindFlagEls() {
  document.querySelectorAll(".flag-el").forEach((el) => {
    el.addEventListener("click", () => {
      if (submitted) return;
      const id = el.dataset.flag;
      if (selected.has(id)) { selected.delete(id); el.classList.remove("is-selected"); el.setAttribute("aria-pressed", "false"); }
      else { selected.add(id); el.classList.add("is-selected"); el.setAttribute("aria-pressed", "true"); }
      if (el.dataset.link) {
        el.classList.add("show-tip");
        const lr = $("linkReveal");
        lr.textContent = "Link destination: " + el.dataset.link + "  (training link — it goes nowhere)";
        lr.classList.remove("hidden");
      }
      updateSelectedBar();
    });
    el.addEventListener("focus", () => {
      if (el.dataset.link) {
        const lr = $("linkReveal");
        lr.textContent = "Link destination: " + el.dataset.link + "  (training link — it goes nowhere)";
        lr.classList.remove("hidden");
      }
    });
  });
}

$("clearFlagsBtn").addEventListener("click", () => {
  if (submitted) return;
  selected.clear();
  document.querySelectorAll(".flag-el.is-selected").forEach((el) => { el.classList.remove("is-selected"); el.setAttribute("aria-pressed", "false"); });
  updateSelectedBar();
});

function chooseVerdict(v) {
  if (submitted) return;
  chosenVerdict = v;
  $("verdictPhishing").classList.toggle("is-chosen", v === "phishing");
  $("verdictLegit").classList.toggle("is-chosen", v === "legit");
  $("verdictPhishing").setAttribute("aria-pressed", v === "phishing" ? "true" : "false");
  $("verdictLegit").setAttribute("aria-pressed", v === "legit" ? "true" : "false");
  $("submitBtn").disabled = false;
}
$("verdictPhishing").addEventListener("click", () => chooseVerdict("phishing"));
$("verdictLegit").addEventListener("click", () => chooseVerdict("legit"));

/* ---------- Submit / feedback ---------- */
$("submitBtn").addEventListener("click", () => {
  if (submitted || !chosenVerdict) return;
  submitted = true; answered += 1;
  const e = order[idx];
  const verdictOK = chosenVerdict === e.type;
  if (verdictOK) verdictsCorrect += 1;
  const realIds = new Set(e.flags.map((f) => f.id));
  let hits = 0, falses = 0;
  selected.forEach((id) => { if (realIds.has(id)) hits += 1; else falses += 1; });
  e.flags.forEach((f) => { if (selected.has(f.id)) catStats[f.category].spotted += 1; });
  const roundScore = Math.max(0, (verdictOK ? 100 : 0) + hits * 25 - falses * 10);
  score += roundScore;
  history.push({ email: e, chosen: chosenVerdict, verdictOK, hits, falses, roundScore, selected: Array.from(selected) });

  $("liveScore").textContent = score;
  $("liveCorrect").textContent = verdictsCorrect + " / " + answered;
  const pct = Math.round(((idx + 1) / order.length) * 100);
  $("progressBar").style.width = pct + "%";
  $("progressBarWrap").setAttribute("aria-valuenow", pct);
  document.querySelectorAll(".flag-el").forEach((el) => { el.disabled = true; });
  $("submitBtn").disabled = true;

  const panel = $("feedbackPanel");
  panel.className = "panel feedback " + (verdictOK ? "correct" : "wrong");
  let html = "<h3>" + (verdictOK ? "✓ Correct — " : "✗ Not quite — ") + (e.type === "phishing" ? "this was phishing" : "this was legitimate") + "</h3>";
  html += "<p>" + e.verdictWhy + "</p>";
  html += '<div class="feedback-score"><span>Verdict: ' + (verdictOK ? "+100" : "0") + "</span><span>Red flags: " + hits + " / " + e.flags.length + " (+" + hits * 25 + ")</span>" + (falses ? "<span>False flags: " + falses + " (−" + falses * 10 + ")</span>" : "") + "<span>Round score: " + roundScore + "</span></div>";

  if (e.flags.length) {
    html += '<div class="flag-review">';
    e.flags.forEach((f) => {
      const hit = selected.has(f.id);
      html += '<div class="' + (hit ? "hit" : "miss") + '"><span class="pill ' + (hit ? "good" : "warn") + '">' + (hit ? "Spotted" : "Missed") + '</span><strong>' + f.label + "</strong> · " + CATEGORIES[f.category].label + "<br>" + f.explanation + "</div>";
    });
    selected.forEach((id) => {
      if (!realIds.has(id)) html += '<div class="false"><span class="pill bad">False flag</span><strong>' + flagLabel(e, id) + "</strong><br>This part was fine in this email — marking it cost 10 points. " + (id === "sender" ? "The sender domain matched expectations here." : "Check it against the sender’s real domain and context before flagging.") + "</div>";
    });
    html += "</div>";
  } else {
    html += '<div class="flag-review"><div class="' + (falses ? "false" : "hit") + '"><span class="pill ' + (falses ? "bad" : "good") + '">' + (falses ? "Over-flagged" : "Clean read") + "</span><strong>No red flags in this email.</strong><br>" + (falses ? "You marked " + falses + " element(s) that were legitimate here (−" + falses * 10 + "). Sender domain, greeting and links all matched expectations." : "You correctly left the sender, greeting and link unmarked — they all matched the expected domain and context.") + "</div></div>";
  }

  const last = idx === order.length - 1;
  html += '<button type="button" id="nextBtn" class="btn btn-primary btn-lg">' + (last ? "See My Results →" : "Next Email →") + "</button>";
  panel.innerHTML = html;
  panel.classList.remove("hidden");
  announce((verdictOK ? "Correct. " : "Incorrect. ") + e.verdictWhy);
  panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
  $("nextBtn").addEventListener("click", () => { if (last) showResults(); else { idx += 1; renderEmail(); window.scrollTo({ top: 0, behavior: "smooth" }); } });
  $("nextBtn").focus();
});

/* ---------- Results ---------- */
function gradeFor(pct) {
  if (pct >= 90) return "Elite Phishing Spotter — Level 5";
  if (pct >= 75) return "Pro Phishing Spotter — Level 4";
  if (pct >= 60) return "Alert Defender — Level 3";
  if (pct >= 40) return "Developing Spotter — Level 2";
  return "Keep Practising — Level 1";
}

function showResults() {
  $("quizScreen").classList.add("hidden");
  $("resultsScreen").classList.remove("hidden");
  const max = maxScore(), pct = Math.round((score / max) * 100);
  const grade = gradeFor(pct);
  const spotted = history.reduce((n, h) => n + h.hits, 0);

  $("resultGrade").textContent = grade;
  $("resultSummary").textContent = "You scored " + score + " of " + max + " (" + pct + "%), judged " + verdictsCorrect + " of " + order.length + " emails correctly, and spotted " + spotted + " of " + totalFlags() + " red flags. " + (pct >= 75 ? "Strong instincts — share the Red Flag Guide with your team." : pct >= 50 ? "Good progress — review the categories below, then run it again shuffled." : "Everyone starts somewhere — read the Red Flag Guide and retry; the patterns repeat in real attacks.");
  $("finalScore").textContent = score + " / " + max;
  $("finalVerdicts").textContent = verdictsCorrect + " / " + order.length;
  $("finalFlags").textContent = spotted + " / " + totalFlags();

  const prev = loadBest();
  if (!prev || score > prev.score) {
    try { localStorage.setItem(BEST_KEY, JSON.stringify({ score, pct, grade, date: new Date().toISOString() })); } catch (err) { /* storage unavailable */ }
  }
  const best = loadBest();
  $("finalBest").textContent = best ? best.score + " (" + best.pct + "%)" : "—";
  showBest();

  $("breakdownList").innerHTML = Object.keys(CATEGORIES).map((k) => {
    const s = catStats[k], p = s.total ? Math.round((s.spotted / s.total) * 100) : 100;
    return '<div class="breakdown-row"><div class="breakdown-head"><span>' + CATEGORIES[k].label + "</span><span>" + s.spotted + " / " + s.total + " · " + p + '%</span></div><div class="bar" role="progressbar" aria-label="' + CATEGORIES[k].label + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + p + '"><i style="width:' + p + '%"></i></div><p>' + CATEGORIES[k].tip + "</p></div>";
  }).join("");

  $("reviewList").innerHTML = history.map((h, i) =>
    '<div class="review-item"><span class="pill ' + (h.verdictOK ? "good" : "bad") + '">' + (h.verdictOK ? "Correct" : "Missed") + "</span><strong>" + (i + 1) + ". " + h.email.subject + "</strong><p>Actually: " + (h.email.type === "phishing" ? "Phishing" : "Legitimate") + " · You said: " + (h.chosen === "phishing" ? "Phishing — Report" : "Looks Legit") + " · Flags " + h.hits + "/" + h.email.flags.length + " · +" + h.roundScore + " pts</p></div>"
  ).join("");

  renderChecklist($("clickedChecklist"));
  announce("Training complete. " + grade + ". Score " + score + " of " + max + ".");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ---------- Checklists & guide ---------- */
function renderChecklist(container) {
  container.innerHTML = CHECKLIST.map((c, i) =>
    '<label class="check-item"><input type="checkbox" data-check="' + i + '"><span><strong>' + (i + 1) + ". " + c.title + "</strong><span>" + c.text + "</span></span></label>"
  ).join("");
  container.querySelectorAll("input[type=checkbox]").forEach((cb) => {
    cb.addEventListener("change", () => cb.closest(".check-item").classList.toggle("done", cb.checked));
  });
}
renderChecklist($("standaloneChecklist"));

$("guideGrid").innerHTML = GUIDE.map((g) =>
  '<article class="guide-card"><div class="num" aria-hidden="true">' + g.title.split(".")[0] + "</div><h3>" + g.title + "</h3><p>" + g.body + '</p><p class="guide-example">Example: ' + g.example + '</p><p class="do">' + g.doText + "</p></article>"
).join("");

/* ---------- Start / restart / quit ---------- */
function startRun() {
  score = 0; verdictsCorrect = 0; answered = 0; idx = 0; history = [];
  catStats = freshCatStats();
  order = $("shuffleToggle").checked ? shuffleArr(EMAILS) : EMAILS.slice();
  $("startScreen").classList.add("hidden");
  $("resultsScreen").classList.add("hidden");
  $("quizScreen").classList.remove("hidden");
  renderEmail();
  window.scrollTo({ top: 0, behavior: "smooth" });
}
$("startBtn").addEventListener("click", startRun);
$("restartBtn").addEventListener("click", () => { $("shuffleToggle").checked = true; startRun(); });
$("reviewGuideBtn").addEventListener("click", () => showView("guide"));
$("quitBtn").addEventListener("click", () => {
  $("quizScreen").classList.add("hidden");
  $("resultsScreen").classList.add("hidden");
  $("startScreen").classList.remove("hidden");
  showBest();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

showBest();
