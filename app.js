"use strict";

/* Phishing Awareness Trainer — fictional training examples only (.example domains). */

/* i18n (AtlasI18n; email/flag/category ids stay canonical English) */
const t = (key, vars) => (window.AtlasI18n ? window.AtlasI18n.t(key, vars) : key);
const isJa = () => !!(window.AtlasI18n && window.AtlasI18n.lang === "ja");
function catLabel(k) {
  const m = {
    sender: t("phish.cat.sender.label"), link: t("phish.cat.link.label"), urgency: t("phish.cat.urgency.label"),
    attachment: t("phish.cat.attachment.label"), greeting: t("phish.cat.greeting.label"), request: t("phish.cat.request.label")
  };
  return m[k] || k;
}
function catTip(k) {
  const m = {
    sender: t("phish.cat.sender.tip"), link: t("phish.cat.link.tip"), urgency: t("phish.cat.urgency.tip"),
    attachment: t("phish.cat.attachment.tip"), greeting: t("phish.cat.greeting.tip"), request: t("phish.cat.request.tip")
  };
  return m[k] || "";
}
function guideText(cat, part) {
  const m = {
    "sender.title": t("phish.guide.sender.title"), "sender.body": t("phish.guide.sender.body"), "sender.example": t("phish.guide.sender.example"), "sender.do": t("phish.guide.sender.do"),
    "link.title": t("phish.guide.link.title"), "link.body": t("phish.guide.link.body"), "link.example": t("phish.guide.link.example"), "link.do": t("phish.guide.link.do"),
    "urgency.title": t("phish.guide.urgency.title"), "urgency.body": t("phish.guide.urgency.body"), "urgency.example": t("phish.guide.urgency.example"), "urgency.do": t("phish.guide.urgency.do"),
    "attachment.title": t("phish.guide.attachment.title"), "attachment.body": t("phish.guide.attachment.body"), "attachment.example": t("phish.guide.attachment.example"), "attachment.do": t("phish.guide.attachment.do"),
    "greeting.title": t("phish.guide.greeting.title"), "greeting.body": t("phish.guide.greeting.body"), "greeting.example": t("phish.guide.greeting.example"), "greeting.do": t("phish.guide.greeting.do"),
    "request.title": t("phish.guide.request.title"), "request.body": t("phish.guide.request.body"), "request.example": t("phish.guide.request.example"), "request.do": t("phish.guide.request.do")
  };
  return m[cat + "." + part] || "";
}
function checkText(i, part) {
  const m = {
    "0.title": t("phish.check1.title"), "0.text": t("phish.check1.text"),
    "1.title": t("phish.check2.title"), "1.text": t("phish.check2.text"),
    "2.title": t("phish.check3.title"), "2.text": t("phish.check3.text"),
    "3.title": t("phish.check4.title"), "3.text": t("phish.check4.text"),
    "4.title": t("phish.check5.title"), "4.text": t("phish.check5.text"),
    "5.title": t("phish.check6.title"), "5.text": t("phish.check6.text")
  };
  return m[i + "." + part] || "";
}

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
      [{ t: "Congratulations! You have been selected for a MegaRewards gift card. ", flag: "request" }, { t: "Claim your reward in the next 12 hours before it expires.", flag: "urgency" }],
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

/* Japanese parallel content for the 10 training emails, keyed by the canonical
   email/flag ids above. Segment flag ids and link destinations (.example only)
   mirror the English exhibits exactly; scoring uses ids, never display text. */
const EMAILS_JA = {
  "bank-verify": {
    senderName: "セキュアバンク・サポート", date: "本日 09:14", subject: "【緊急】24時間以内にアカウントを確認してください",
    flags: {
      sender: { label: "なりすまし送信者ドメイン", explanation: "このトレーニングシナリオでは、本物の銀行は securebank.example を使用しています。「securebank-verify.example」は「-verify」が追加された類似ドメインです。" },
      greeting: { label: "一般的な挨拶", explanation: "「お客様へ」— アカウントセキュリティに関するメールでは、銀行はあなたの名前で呼びかけます。" },
      urgency: { label: "緊急性と脅迫", explanation: "「24時間以内に確認しないとアカウントが閉鎖されます」という表現は、確認する前にクリックさせようとする圧力です。" },
      link1: { label: "類似ドメインへのリンク", explanation: "ボタンは銀行の本当のドメインではなく securebank-verify.example へ移動します。リンク先は必ず先に確認してください。" }
    },
    body: [
      [{ t: "お客様へ、", flag: "greeting" }],
      [{ t: "お客様のアカウントで不審なアクティビティが検出されました。" }, { t: "24時間以内に情報を確認してください。確認しない場合、アカウントが閉鎖されます。", flag: "urgency" }],
      [{ t: "今すぐアカウントを確認する", flag: "link1", link: "https://securebank-verify.example/login-verify" }, { t: "と、すべての機能が復旧します。" }],
      [{ t: "よろしくお願いいたします。\nSecureBankセキュリティチーム" }]
    ],
    verdictWhy: "これはフィッシングです：類似した送信者ドメイン、一般的な挨拶、閉鎖の脅迫、偽ドメインへのリンクが含まれています。本物の銀行からの警告は、銀行のアプリ／サイトを自分で開いて確認すべきです。"
  },
  "it-maintenance": {
    senderName: "社内IT部門", date: "本日 08:02", subject: "定期メンテナンスのお知らせ：日曜 02:00〜04:00",
    flags: {},
    body: [
      [{ t: "スーリヤンシュさん、", flag: "greeting" }],
      [{ t: "今週日曜日の02:00から04:00まで、定期メンテナンスのためシステムが一時的に利用できなくなります。お客様側での対応は不要です。" }],
      [{ t: "スケジュールはイントラネットで確認できます：" }, { t: "workplace.example/maintenance", flag: "link1", link: "https://workplace.example/maintenance" }, { t: "。" }],
      [{ t: "よろしくお願いいたします。\n社内IT部門（it@workplace.example）" }]
    ],
    verdictWhy: "これは正規に見えます：想定される workplace.example ドメインから送信され、名前で呼びかけ、何も要求せず、リンクも同じドメイン内です。緊急性も添付ファイルも認証情報の要求もありません。"
  },
  "parcel-fee": {
    senderName: "クイックパーセル配送", date: "昨日 18:41", subject: "お荷物をお預かりしています — 本日中に再配達手数料をお支払いください",
    flags: {
      sender: { label: "送信者ドメインの不一致", explanation: "このシナリオでQuickParcelの本当のドメインは quickparcel.example です。このメールは quickparcel-track.example を使用しています。" },
      greeting: { label: "一般的な挨拶", explanation: "「受取人様」— お荷物を持つ本物の宅配業者は、あなたの名前と追跡番号を使用します。" },
      request: { label: "予期しない支払い要求", explanation: "受け取る予定かどうかも分からないお荷物の少額の「再配達手数料」は、カード情報を盗む典型的な手口です。" },
      link1: { label: "偽ドメインへの支払いリンク", explanation: "支払いリンクは宅配業者の本当のサイトではなく quickparcel-track.example へ移動します。" },
      attachment: { label: "予期しない請求書の添付", explanation: "依頼していない添付「請求書」は、マルウェアや偽の支払いページを含む可能性があります。" }
    },
    body: [
      [{ t: "受取人様、", flag: "greeting" }],
      [{ t: "お荷物を配達できなかったため、営業所でお預かりしています。" }, { t: "再配達のため、本日中に1.99の手数料をお支払いください。", flag: "request" }],
      [{ t: "再配達手数料を支払う", flag: "link1", link: "https://quickparcel-track.example/pay" }, { t: "—請求書も参考として添付されています。" }],
      [{ t: "QuickParcelカスタマーケア" }]
    ],
    attachment: { name: "配送請求書.html", note: "HTML添付ファイル · 18 KB" },
    verdictWhy: "フィッシングです：類似した送信者、一般的な挨拶、予期しない少額の支払い、偽ドメインへの支払いリンク、HTMLの「請求書」が含まれています。本物の宅配業者は公式サイトを自分で入力して確認できます。"
  },
  "manager-meeting": {
    senderName: "プリヤ・シャルマ", date: "昨日 16:20", subject: "木曜の定例会議を15:00へ変更",
    flags: {},
    body: [
      [{ t: "スーリヤンシュさん、", flag: "greeting" }],
      [{ t: "木曜の定例会議を15:00へ変更できますか？招待を更新しました。議題は変わりません。都合が合わない場合は教えてください。" }],
      [{ t: "カレンダー：" }, { t: "workplace.example/calendar", flag: "link1", link: "https://workplace.example/calendar" }],
      [{ t: "よろしくお願いします。\nプリヤ" }]
    ],
    verdictWhy: "正規のメールです：workplace.example ドメインの既知の同僚からで、個人的な挨拶、日常的な依頼、同じドメインのカレンダーリンクが含まれています。緊急性も添付ファイルも「確認」の要求もありません。"
  },
  "payroll-update": {
    senderName: "人事・給与部門", date: "月曜 11:05", subject: "【要対応】給与体系が更新されました",
    flags: {
      sender: { label: "類似した人事ドメイン", explanation: "あなたの勤務先は workplace.example を使用しています。「workplace-payroll-update.example」は攻撃者が管理する別のドメインです。" },
      greeting: { label: "一般的な挨拶", explanation: "あなたの名前と社員番号を知っている人事・給与部門からの「社員の皆様へ」は、一斉送信の兆候です。" },
      urgency: { label: "締切の圧力", explanation: "「給与の遅延を避けるため本日中に提出してください」という表現は、お金に関する緊急性を演出しています。" },
      attachment: { label: "危険なHTML添付ファイル", explanation: ".html の「給与」ファイルは偽のログインページを開くことがよくあります。給与書類はメールの添付ファイルではなく、人事ポータルにあります。" }
    },
    body: [
      [{ t: "社員の皆様へ、", flag: "greeting" }],
      [{ t: "給与体系が更新されました。" }, { t: "添付フォームを確認し、給与の遅延を避けるため本日中に提出してください。", flag: "urgency" }],
      [{ t: "添付ファイルを開いて、更新された情報を確認してください。" }],
      [{ t: "人事・給与部門" }]
    ],
    attachment: { name: "給与改定のお知らせ.html", note: "HTML添付ファイル · 24 KB" },
    verdictWhy: "フィッシングです：類似した人事ドメイン、一般的な挨拶、給与遅延の圧力、HTML添付ファイルが含まれています。給与は自分で開いた本物の人事ポータルでのみ確認してください。"
  },
  "tech-newsletter": {
    senderName: "Tech Weekly", date: "日曜 07:30", subject: "Tech Weekly #142：チップ、クラウド、AIツール",
    flags: {},
    body: [
      [{ t: "スーリヤンシュさん、", flag: "greeting" }],
      [{ t: "今週号：より小型のチップ、より安価なクラウドストレージ、試す価値のあるAIツール3選。Tech Weeklyを購読しているため、このメールが届いています。" }],
      [{ t: "今週号を読む：" }, { t: "techweekly.example/issues/142", flag: "link1", link: "https://techweekly.example/issues/142" }],
      [{ t: "配信停止は同じドメインからいつでもできます。" }]
    ],
    verdictWhy: "正規のメールです：自社ドメインからの想定どおりのニュースレターで、名前で呼びかけ、同じドメインのリンクと通常の配信停止案内が含まれています。認証情報、支払い、緊急の対応は一切求めていません。"
  },
  "prize-claim": {
    senderName: "メガリワード", date: "土曜 21:12", subject: "当選おめでとうございます！12時間以内に賞品をお受け取りください",
    flags: {
      sender: { label: "確認できない送信者", explanation: "「mega-rewards-claim.example」は、あなたと何の関係もないブランドです。誰でも賞品らしく聞こえるドメインを登録できます。" },
      greeting: { label: "一般的な挨拶", explanation: "「当選者様」— 本物の懸賞主催者は、誰が応募したかを知っています。" },
      request: { label: "うますぎる賞品", explanation: "応募した覚えのない抽選の賞品は、カード情報や「受取手数料」を狙う餌です。" },
      urgency: { label: "カウントダウンの圧力", explanation: "「12時間以内に」という表現は、その抽選が実在するか確認する時間を奪います。" },
      link1: { label: "餌ドメインへの受取リンク", explanation: "受取リンクは餌ドメイン内にあり、偽フォームがあなたの情報を盗みます。" }
    },
    body: [
      [{ t: "当選者様、", flag: "greeting" }],
      [{ t: "おめでとうございます！MegaRewardsギフトカードの当選者に選ばれました。", flag: "request" }, { t: "期限切れになる前に、12時間以内に賞品をお受け取りください。", flag: "urgency" }],
      [{ t: "賞品を受け取る", flag: "link1", link: "https://mega-rewards-claim.example/claim" }, { t: "。受け取るために情報を確認してください。" }],
      [{ t: "MegaRewardsチーム" }]
    ],
    verdictWhy: "フィッシングです：未知の賞品ドメイン、「当選者様」、応募していない賞品、12時間のカウントダウン、受取リンクが含まれています。応募していないなら、当選もしていません。"
  },
  "doc-share": {
    senderName: "CloudDocs共有通知", date: "金曜 13:47", subject: "ドキュメントが共有されました：Invoice_Q3",
    flags: {
      sender: { label: "一般的な共有サービスのなりすまし", explanation: "「cloud-docs-secure.example」はドキュメントサービスを装っていますが、あなたが使っているものではありません。職場のファイルは workplace.example にあります。" },
      request: { label: "予期しない共有ドキュメント", explanation: "知らない相手からの、文脈のない請求書ドキュメントは、認証情報を盗む一般的な手口です。" },
      link1: { label: "偽サービスへの表示リンク", explanation: "「ドキュメントを表示」は cloud-docs-secure.example へ移動し、ログイン画面を装ったページが表示されます（このトレーナーでは表示されません）。" }
    },
    body: [
      [{ t: "こんにちは、", flag: "greeting" }],
      [{ t: "ドキュメントが共有されました：" }, { t: "Invoice_Q3 — 確認して承認してください。", flag: "request" }],
      [{ t: "ドキュメントを表示", flag: "link1", link: "https://cloud-docs-secure.example/view/invoice-q3" }],
      [{ t: "CloudDocs通知" }]
    ],
    verdictWhy: "フィッシングです：偽の共有サービスドメインと、説明のない請求書ドキュメントが含まれています。共有ファイルは本物のワークスペースからのみ開き、送信者とされる相手に別途確認してください。"
  },
  "book-order": {
    senderName: "BookNest注文受付", date: "木曜 19:03", subject: "注文確認：「The Pragmatic Programmer」",
    flags: {},
    body: [
      [{ t: "スーリヤンシュさん、", flag: "greeting" }],
      [{ t: "ご注文ありがとうございます。「The Pragmatic Programmer」の注文が確定し、3〜4日で届きます。追加の支払いは不要です。" }],
      [{ t: "注文を追跡する：" }, { t: "booknest.example/orders", flag: "link1", link: "https://booknest.example/orders" }],
      [{ t: "BookNest" }]
    ],
    verdictWhy: "正規のメールです：書店自社のドメインからの想定どおりの注文確認で、名前で呼びかけ、追加支払いが不要であることを明記し、同じドメインの追跡リンクが含まれています。"
  },
  "password-expiry": {
    senderName: "ITヘルプデスク", date: "水曜 09:58", subject: "パスワードは本日で期限切れです — 今すぐリセットしてください",
    flags: {
      sender: { label: "類似したITドメイン", explanation: "このシナリオで本物のITメールは workplace.example から届きます。「workplace-it-support.example」は類似ドメインです。" },
      urgency: { label: "当日期限切れの脅迫", explanation: "「本日で期限切れ」とアクセス喪失の表現は、リセットリンクをすぐにクリックさせるためのものです。" },
      link1: { label: "偽ドメインへのリセットリンク", explanation: "リセットリンクは類似ドメインへ移動します。本物のパスワードリセットは、組織の既知のポータルから始まります。メール内のリンクからは決して行いません。このトレーナーにはパスワード入力欄が一切ありません。" }
    },
    body: [
      [{ t: "こんにちは、", flag: "greeting" }],
      [{ t: "職場のパスワードは本日で期限切れです。" }, { t: "アカウントへのアクセスを失わないよう、今すぐリセットしてください。", flag: "urgency" }],
      [{ t: "パスワードをリセットする", flag: "link1", link: "https://workplace-it-support.example/reset" }],
      [{ t: "ITヘルプデスク" }]
    ],
    verdictWhy: "フィッシングです：類似したITドメイン、当日期限切れの脅迫、偽ドメインへのリセットリンクが含まれています。パスワードのリセットは、自分で移動した公式ポータルから常に行ってください。"
  }
};

/* Localized display view of a canonical email (ids/type/scoring untouched). */
function locEmail(e) {
  if (!isJa() || !EMAILS_JA[e.id]) return e;
  const j = EMAILS_JA[e.id];
  return {
    id: e.id, type: e.type, senderName: j.senderName, senderEmail: e.senderEmail, avatar: e.avatar,
    date: j.date, subject: j.subject,
    flags: e.flags.map((f) => ({ id: f.id, category: f.category, label: (j.flags[f.id] || {}).label || f.label, explanation: (j.flags[f.id] || {}).explanation || f.explanation })),
    body: j.body,
    attachment: e.attachment ? { name: (j.attachment || {}).name || e.attachment.name, note: (j.attachment || {}).note || e.attachment.note, flag: e.attachment.flag } : undefined,
    verdictWhy: j.verdictWhy
  };
}

/* ---------- State ---------- */
const $ = (id) => document.getElementById(id);
const BEST_KEY = "phishingTrainerBestV1";
let order = [], idx = 0, score = 0, verdictsCorrect = 0, answered = 0;
let chosenVerdict = null, selected = new Set(), submitted = false;
let catStats = {}, history = [];
let phase = "start"; /* start | quiz | results */
let lastRound = null;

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
  $("bestChip").textContent = b ? t("phish.bestChip", { score: b.score, pct: b.pct }) : t("phish.bestChipNone");
  $("bestLine").textContent = b
    ? t("phish.bestLine", { score: b.score, max: maxScore(), pct: b.pct, grade: gradeFor(b.pct) })
    : t("phish.bestLineNone");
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
  return '<button type="button" class="flag-el' + linkCls + '" data-flag="' + seg.flag + '"' + linkAttr + ' aria-pressed="false" title="' + t("phish.tapSuspicious") + '">' + text + tip + "</button>";
}

function renderEmail(preserve) {
  const keep = preserve ? { verdict: chosenVerdict, sel: new Set(selected), sub: submitted } : null;
  const e = locEmail(order[idx]);
  chosenVerdict = null; selected = new Set(); submitted = false;
  $("roundLabel").textContent = t("phish.round", { n: idx + 1, total: order.length });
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
    att.innerHTML = '<button type="button" class="flag-el attachment-bar" data-flag="' + e.attachment.flag + '" aria-pressed="false" title="' + t("phish.attTitle") + '"><span class="att-icon" aria-hidden="true">📎</span><span><strong>' + e.attachment.name + "</strong><br><small>" + e.attachment.note + t("phish.attNoteSuffix") + "</small></span></button>";
  } else { att.innerHTML = ""; }

  $("linkReveal").classList.add("hidden"); $("linkReveal").textContent = "";
  $("feedbackPanel").classList.add("hidden"); $("feedbackPanel").innerHTML = "";
  $("verdictPhishing").classList.remove("is-chosen"); $("verdictLegit").classList.remove("is-chosen");
  $("verdictPhishing").setAttribute("aria-pressed", "false"); $("verdictLegit").setAttribute("aria-pressed", "false");
  $("submitBtn").disabled = true;
  updateSelectedBar();
  bindFlagEls();
  if (keep) {
    /* Language switch mid-round: restore verdict, flag selections and (if
       already submitted) the feedback panel — run state is preserved. */
    selected = keep.sel;
    document.querySelectorAll(".flag-el").forEach((el) => {
      if (selected.has(el.dataset.flag)) { el.classList.add("is-selected"); el.setAttribute("aria-pressed", "true"); }
    });
    if (keep.verdict) chooseVerdict(keep.verdict);
    if (keep.sub && lastRound) {
      submitted = true;
      document.querySelectorAll(".flag-el").forEach((el) => { el.disabled = true; });
      $("submitBtn").disabled = true;
      renderFeedback();
    }
    updateSelectedBar();
  }
  announce(t("phish.announceRound", { n: idx + 1, total: order.length, subject: e.subject }));
}

function flagLabel(email, flagId) {
  const f = locEmail(email).flags.find((x) => x.id === flagId);
  if (f) return f.label;
  const names = {
    sender: t("phish.flagName.sender"), greeting: t("phish.flagName.greeting"), link1: t("phish.flagName.link1"),
    urgency: t("phish.flagName.urgency"), request: t("phish.flagName.request"), attachment: t("phish.flagName.attachment")
  };
  return names[flagId] || flagId;
}

function updateSelectedBar() {
  const e = order[idx];
  $("selectedList").textContent = selected.size
    ? Array.from(selected).map((id) => flagLabel(e, id)).join(" · ")
    : t("phish.selectedNone");
}

function bindFlagEls() {
  document.querySelectorAll(".flag-el").forEach((el) => {
    if (el.dataset.bound) return; /* #senderEl persists across rounds — bind once */
    el.dataset.bound = "1";
    el.addEventListener("click", () => {
      if (submitted) return;
      const id = el.dataset.flag;
      if (selected.has(id)) { selected.delete(id); el.classList.remove("is-selected"); el.setAttribute("aria-pressed", "false"); }
      else { selected.add(id); el.classList.add("is-selected"); el.setAttribute("aria-pressed", "true"); }
      if (el.dataset.link) {
        el.classList.add("show-tip");
        const lr = $("linkReveal");
        lr.textContent = t("phish.linkDest", { url: el.dataset.link });
        lr.classList.remove("hidden");
      }
      updateSelectedBar();
    });
    el.addEventListener("focus", () => {
      if (el.dataset.link) {
        const lr = $("linkReveal");
        lr.textContent = t("phish.linkDest", { url: el.dataset.link });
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

  lastRound = { verdictOK, hits, falses, roundScore };
  renderFeedback();
  const panel = $("feedbackPanel");
  panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
  $("nextBtn").focus();
});

function renderFeedback() {
  if (!lastRound) return;
  const e = locEmail(order[idx]);
  const { verdictOK, hits, falses, roundScore } = lastRound;
  const realIds = new Set(e.flags.map((f) => f.id));
  const panel = $("feedbackPanel");
  panel.className = "panel feedback " + (verdictOK ? "correct" : "wrong");
  let html = "<h3>" + (verdictOK ? (e.type === "phishing" ? t("phish.fb.correctPhish") : t("phish.fb.correctLegit")) : (e.type === "phishing" ? t("phish.fb.wrongPhish") : t("phish.fb.wrongLegit"))) + "</h3>";
  html += "<p>" + e.verdictWhy + "</p>";
  html += '<div class="feedback-score"><span>' + t("phish.fb.verdict", { pts: verdictOK ? "+100" : "0" }) + "</span><span>" + t("phish.fb.flags", { hits, total: e.flags.length, pts: hits * 25 }) + "</span>" + (falses ? "<span>" + t("phish.fb.falseFlags", { n: falses, pts: falses * 10 }) + "</span>" : "") + "<span>" + t("phish.fb.roundScore", { n: roundScore }) + "</span></div>";

  if (e.flags.length) {
    html += '<div class="flag-review">';
    e.flags.forEach((f) => {
      const hit = selected.has(f.id);
      html += '<div class="' + (hit ? "hit" : "miss") + '"><span class="pill ' + (hit ? "good" : "warn") + '">' + (hit ? t("phish.fb.spotted") : t("phish.fb.missed")) + '</span><strong>' + f.label + "</strong> · " + catLabel(f.category) + "<br>" + f.explanation + "</div>";
    });
    selected.forEach((id) => {
      if (!realIds.has(id)) html += '<div class="false"><span class="pill bad">' + t("phish.fb.falseFlag") + '</span><strong>' + flagLabel(order[idx], id) + "</strong><br>" + (id === "sender" ? t("phish.fb.falseSender") : t("phish.fb.falseGeneric")) + "</div>";
    });
    html += "</div>";
  } else {
    html += '<div class="flag-review"><div class="' + (falses ? "false" : "hit") + '"><span class="pill ' + (falses ? "bad" : "good") + '">' + (falses ? t("phish.fb.overFlagged") : t("phish.fb.cleanRead")) + "</span><strong>" + t("phish.fb.noFlagsTitle") + "</strong><br>" + (falses ? t("phish.fb.noFlagsFalse", { n: falses, pts: falses * 10 }) : t("phish.fb.noFlagsClean")) + "</div></div>";
  }

  const last = idx === order.length - 1;
  html += '<button type="button" id="nextBtn" class="btn btn-primary btn-lg">' + (last ? t("phish.seeResults") : t("phish.next")) + "</button>";
  panel.innerHTML = html;
  panel.classList.remove("hidden");
  announce(t(verdictOK ? "phish.announceCorrect" : "phish.announceWrong", { why: e.verdictWhy }));
  $("nextBtn").addEventListener("click", () => { if (last) showResults(); else { idx += 1; lastRound = null; renderEmail(); window.scrollTo({ top: 0, behavior: "smooth" }); } });
}

/* ---------- Results ---------- */
function gradeFor(pct) {
  if (pct >= 90) return t("phish.grade5");
  if (pct >= 75) return t("phish.grade4");
  if (pct >= 60) return t("phish.grade3");
  if (pct >= 40) return t("phish.grade2");
  return t("phish.grade1");
}

function showResults(keepScroll) {
  phase = "results";
  $("quizScreen").classList.add("hidden");
  $("resultsScreen").classList.remove("hidden");
  const max = maxScore(), pct = Math.round((score / max) * 100);
  const grade = gradeFor(pct);
  const spotted = history.reduce((n, h) => n + h.hits, 0);

  $("resultGrade").textContent = grade;
  $("resultSummary").textContent = t("phish.summary", {
    score, max, pct, verdicts: verdictsCorrect, total: order.length, spotted, flags: totalFlags(),
    tail: pct >= 75 ? t("phish.tailStrong") : pct >= 50 ? t("phish.tailGood") : t("phish.tailStart")
  });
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
    return '<div class="breakdown-row"><div class="breakdown-head"><span>' + catLabel(k) + "</span><span>" + s.spotted + " / " + s.total + " · " + p + '%</span></div><div class="bar" role="progressbar" aria-label="' + catLabel(k) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + p + '"><i style="width:' + p + '%"></i></div><p>' + catTip(k) + "</p></div>";
  }).join("");

  $("reviewList").innerHTML = history.map((h, i) =>
    '<div class="review-item"><span class="pill ' + (h.verdictOK ? "good" : "bad") + '">' + (h.verdictOK ? t("phish.pillCorrect") : t("phish.pillMissed")) + "</span><strong>" + (i + 1) + ". " + locEmail(h.email).subject + "</strong><p>" + t("phish.reviewLine", {
      actual: h.email.type === "phishing" ? t("phish.actualPhish") : t("phish.actualLegit"),
      said: h.chosen === "phishing" ? t("phish.saidPhish") : t("phish.saidLegit"),
      hits: h.hits, total: h.email.flags.length, pts: h.roundScore
    }) + "</p></div>"
  ).join("");

  renderChecklist($("clickedChecklist"));
  announce(t("phish.announceComplete", { grade, score, max }));
  if (!keepScroll) window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ---------- Checklists & guide ---------- */
function renderChecklist(container) {
  const wasChecked = new Set();
  container.querySelectorAll("input[type=checkbox]").forEach((cb) => { if (cb.checked) wasChecked.add(cb.dataset.check); });
  container.innerHTML = CHECKLIST.map((c, i) =>
    '<label class="check-item' + (wasChecked.has(String(i)) ? " done" : "") + '"><input type="checkbox" data-check="' + i + '"' + (wasChecked.has(String(i)) ? " checked" : "") + '><span><strong>' + (i + 1) + ". " + checkText(i, "title") + "</strong><span>" + checkText(i, "text") + "</span></span></label>"
  ).join("");
  container.querySelectorAll("input[type=checkbox]").forEach((cb) => {
    cb.addEventListener("change", () => cb.closest(".check-item").classList.toggle("done", cb.checked));
  });
}
renderChecklist($("standaloneChecklist"));

function renderGuide() {
  $("guideGrid").innerHTML = GUIDE.map((g, i) =>
    '<article class="guide-card"><div class="num" aria-hidden="true">' + (i + 1) + "</div><h3>" + guideText(g.cat, "title") + "</h3><p>" + guideText(g.cat, "body") + '</p><p class="guide-example">' + t("phish.guideExamplePrefix", { example: guideText(g.cat, "example") }) + '</p><p class="do">' + guideText(g.cat, "do") + "</p></article>"
  ).join("");
}
renderGuide();

/* ---------- Start / restart / quit ---------- */
function startRun() {
  phase = "quiz"; lastRound = null;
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
  phase = "start"; lastRound = null;
  $("quizScreen").classList.add("hidden");
  $("resultsScreen").classList.add("hidden");
  $("startScreen").classList.remove("hidden");
  showBest();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

showBest();

/* Language switch: re-render dynamic regions in the new language while
   preserving run progress, selections, checklist ticks and focus. */
document.addEventListener("atlas:langchange", () => {
  const ae = document.activeElement;
  const focusFlag = ae && ae.dataset ? ae.dataset.flag : null;
  const focusId = ae && ae.id ? ae.id : null;
  showBest();
  renderGuide();
  renderChecklist($("standaloneChecklist"));
  if (phase === "quiz") {
    renderEmail(true);
  } else if (phase === "results") {
    showResults(true);
  }
  let target = null;
  if (focusId) target = document.getElementById(focusId);
  if (!target && focusFlag) target = document.querySelector('.flag-el[data-flag="' + focusFlag + '"]');
  if (target && target.focus) { try { target.focus({ preventScroll: true }); } catch (e) { target.focus(); } }
});
