"use strict";

/* ===== غيّر القيم دي بس ===== */
const PASSWORD = "25112025";                 // الباسوورد
const HINT = "Hint: 😉تاريخ أول مرة اتقابلنا"; // تلميح للباسوورد (سيبه "" لو مش عايزه)
const NAME = "أحمد";                 // اسم صاحب الجواب
const SENDER = "مريم";                    // اسم المرسل
const MESSAGE = " كل سنة وانت طيب يا نورعيني وعقبال مليون سنة وانت معايا يا اغلي راجل في حياتي ودنيا كلها  مش عارفة اقولك ايه غير اني مبسوطة اوي انك في حياتي وانك بقيت اقرب حد ليا، بحب كلامنا سوا  وخناقتنا الي مبتخلصش 😂😂وكل تفاصيلنا حتى الحاجات الصغيرة اللي ممكن انت متاخدش بالك منها بحب اني احكيلك يومي وابقى عايزة اقولك على اي حاجة بتحصلي نفسي اشوفك دايما مبسوط وناجح وتحقق كل حاجة نفسك فيها واكون جنبك في كل حاجة حلوة جاية ليك وحتى لو الدنيا مش ماشية زي ما انت عايز انا هفضل جمبك ونعدي كل حاجة سوا. عايزاك تعرف انك غالي عندي اوي وانك مش مجرد حد بحبه وخلاص، انت بقيت جزء من يومي ومن حياتي ومش متخيلة تفاصيل كتير من غيرك. يارب السنة دي تكون احلى عليك من كل اللي فات، واشوفك فيها مبسوط ومرتاح وبتحقق اللي نفسك فيه، ونفضل مع بعض ونعيش ايام حلوة كتير ونفتكرها ونضحك عليها بعدين بحبك قوي قوي يا احمد يا حبيبي وكل سنة وانت معايا ومنور حياتي كده دايما، وربنا يخليك ليا يا رب .\nتقدر تكتب على كذا سطر وهتتكتب قدامه حرف حرف 💗";
/* ============================ */

const $ = (id) => document.getElementById(id);
const lock = $("lock"), lockCard = $("lockCard"), pass = $("pass");
const err = $("err"), stage = $("stage"), envelope = $("envelope"), page = $("page");

$("name").textContent = NAME;
$("sign").textContent = "" + SENDER;
$("hintText").textContent = HINT;

/* ---------- قلوب طايرة في الخلفية ---------- */
const ICONS = ["♡"];
function spawnFloater() {
  const el = document.createElement("span");
  el.className = "floater";
  el.textContent = ICONS[Math.floor(Math.random() * ICONS.length)];
  el.style.left = Math.random() * 100 + "%";
  el.style.fontSize = 14 + Math.random() * 22 + "px";
  el.style.setProperty("--d", 7 + Math.random() * 6 + "s");
  el.style.setProperty("--x", (Math.random() * 120 - 60) + "px");
  el.style.setProperty("--r", (Math.random() * 120 - 60) + "deg");
  $("floaters").appendChild(el);
  el.addEventListener("animationend", () => el.remove());
}
setInterval(spawnFloater, 700);

/* ---------- انفجار كونفيتي ---------- */
const BURST = ["♡"];
function burst(x, y, count = 28) {
  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    el.className = "fx";
    el.textContent = BURST[Math.floor(Math.random() * BURST.length)];
    const angle = Math.random() * Math.PI * 2;
    const dist = 90 + Math.random() * 230;
    el.style.left = x + "px";
    el.style.top = y + "px";
    el.style.fontSize = 16 + Math.random() * 20 + "px";
    el.style.setProperty("--dx", Math.cos(angle) * dist + "px");
    el.style.setProperty("--dy", Math.sin(angle) * dist + "px");
    el.style.setProperty("--rot", Math.random() * 720 - 360 + "deg");
    document.body.appendChild(el);
    el.addEventListener("animationend", () => el.remove());
  }
}
function burstFrom(element, count) {
  const r = element.getBoundingClientRect();
  burst(r.left + r.width / 2, r.top + r.height / 2, count);
}

/* ---------- الباسوورد ---------- */
function checkPassword() {
  if (pass.value.trim() === PASSWORD) {
    burstFrom($("passBtn"), 24);
    stage.hidden = false;
    setTimeout(() => {
      lock.classList.add("fade-out");
      setTimeout(() => { lock.hidden = true; }, 900);
    }, 500);
  } else {
    err.textContent = "انت نسيت اول مره اتقابلنا كانت امتي ولا ايه🤨";
    lockCard.classList.remove("shake");
    void lockCard.offsetWidth;
    lockCard.classList.add("shake");
    pass.select();
  }
}
$("passBtn").addEventListener("click", checkPassword);
pass.addEventListener("keydown", (e) => { if (e.key === "Enter") checkPassword(); });

/* ---------- فتح الجواب ---------- */
let opened = false;
envelope.addEventListener("click", () => {
  if (opened) return;
  opened = true;
  envelope.classList.add("open");
  burstFrom(envelope, 34);

  setTimeout(() => {
    burstFrom(envelope, 40);
    stage.classList.add("fade-out");
    page.classList.add("show");
    setTimeout(() => { stage.hidden = true; startTyping(); }, 900);
  }, 1900);
});

/* ---------- كتابة الرسالة ---------- */
function startTyping() {
  const p = $("msg");
  p.classList.add("typing");
  let i = 0;
  const timer = setInterval(() => {
    p.textContent = MESSAGE.slice(0, ++i);
    if (i >= MESSAGE.length) {
      clearInterval(timer);
      p.classList.remove("typing");
    }
  }, 45);
}

/* ---------- ظهور مع الاسكرول ---------- */
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, idx) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add("in"), idx * 150);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

/* ---------- زرار المفاجأة ---------- */
$("surpriseBtn").addEventListener("click", (e) => {
  burstFrom(e.currentTarget, 60);
  setTimeout(() => burst(window.innerWidth * 0.2, window.innerHeight * 0.4, 30), 250);
  setTimeout(() => burst(window.innerWidth * 0.8, window.innerHeight * 0.4, 30), 450);
});

/* ---------- صور ناقصة تتخبي ---------- */
document.querySelectorAll(".photos img").forEach((img) => {
  img.addEventListener("error", () => { img.closest("figure").style.display = "none"; });
});
