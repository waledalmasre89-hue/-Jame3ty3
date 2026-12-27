// 1. حماية صفحة الإدارة تلقائياً عند فتحها
if (window.location.pathname.includes("admin.html")) {
  const currentUser = JSON.parse(localStorage.getItem("JAMEATY_USER") || "null");
  if (!currentUser || currentUser.role !== "admin") {
    alert("عفواً، هذه الصفحة مخصصة لمسؤول النظام فقط!");
    window.location.href = "login.html";
  }
}

// البيانات الافتراضية للموقع
const DEFAULT_DATA = {
  materials: {
    "الفرقة الأولى": [
      { title: "أساسيات الحاسب", desc: "مكونات الحاسب وأنظمة التشغيل.", details: ["المقرر: 6 محاضرات نظرية + 4 سكاشن", "أستاذ المادة: د. أحمد محمود", "متاح ملخص PDF شامل للمراجعة النهائية"], fileUrl: "https://w3.org" },
      { title: "مبادئ الإدارة", desc: "التخطيط والتنظيم والرقابة الإدارية.", details: ["المقرر: 5 فصول دراسية", "أستاذ المادة: د. سارة إبراهيم", "بنك أسئلة المحاضرات متاح للتحميل"], fileUrl: "https://w3.org" },
      { title: "اللغة الإنجليزية", desc: "المصطلحات الأكاديمية والتقنية.", details: ["التركيز على القراءة وكتابة التقارير", "أستاذ المادة: د. خالد حسن"], fileUrl: "https://w3.org" }
    ],
    "الفرقة الثانية": [
      { title: "قواعد البيانات", desc: "تصميم الجداول واستعلامات SQL.", details: ["تطبيق عملي على MySQL و ERD", "أستاذ المادة: د. محمد علي", "شيتات العملي مرفقة"], fileUrl: "https://w3.org" },
      { title: "تحليل وتصميم النظم", desc: "دورة حياة تطوير النظم SDLC.", details: ["رسم مخططات Use Case و DFD", "أستاذ المادة: د. منى سعيد"], fileUrl: "https://w3.org" },
      { title: "البرمجة الهيكلية", desc: "أساسيات الخوارزميات ولغة C++.", details: ["تمارين على المصفوفات والدوال", "أستاذ المادة: د. طارق فؤاد"], fileUrl: "https://w3.org" }
    ],
    "الفرقة الثالثة": [
      { title: "تطوير تطبيقات الويب", desc: "HTML5, CSS3, JavaScript.", details: ["مشروع عملي لتصميم موقع متكامل", "أستاذ المادة: د. عمرو عادل"], fileUrl: "https://w3.org" },
      { title: "شبكات الحاسب", desc: "طبقات الشبكة وبروتوكولات TCP/IP.", details: ["محاكاة الشبكات باستخدام Packet Tracer", "أستاذ المادة: د. ياسر كمال"], fileUrl: "https://w3.org" },
      { title: "نظم المعلومات الإدارية", desc: "دعم القرار وإدارة البيانات.", details: ["دراسات حالة للشركات الحديثة", "أستاذ المادة: د. هدى نبيل"], fileUrl: "https://w3.org" }
    ],
    "الفرقة الرابعة": [
      { title: "إدارة المشاريع البرمجية", desc: "منهجية Agile وتخطيط الجداول الزمنية.", details: ["إعداد خطة مشروع التخرج", "أستاذ المادة: د. محمود السيد"], fileUrl: "https://w3.org" },
      { title: "أمن المعلومات", desc: "التشفير وحماية الشبكات والبيانات.", details: ["أساسيات الأمن السيبراني", "أستاذ المادة: د. كريم شوقي"], fileUrl: "https://w3.org" },
      { title: "مشروع التخرج", desc: "إرشادات التوثيق والمناقشة النهائية.", details: ["تسليم النسخة الأولية في الأسبوع العاشر", "تشكيل لجان المناقشة"], fileUrl: "https://w3.org" }
    ]
  },
  services: [
    { title: "استخراج إفادة قيد", desc: "إثبات قيد رسمي موجه للجهات الحكومية أو التجنيد.", details: ["1. التوجه لشباك شؤون الطلاب بصورة البطاقة والكارنيه.", "2. سداد رسوم الإفادة (50 جنيهاً) بالخزينة.", "3. استلام الإفادة مختومة في نفس اليوم."], canApply: true },
    { title: "سداد المصروفات الدراسية", desc: "طرق الدفع الإلكتروني والمواعيد النهائية.", details: ["متاح السداد عبر فوري أو فيزا من خلال الخزينة.", "آخر موعد لسداد القسط الأول: 15 نوفمبر.", "يرجى الاحتفاظ بإيصال السداد لتقديمه للشؤون."], canApply: false },
    { title: "أوراق الملف للطلاب الجدد", desc: "المستندات المطلوبة لاستكمال ملف القبول.", details: ["أصل شهادة الثانوية العامة + 2 صورة.", "أصل شهادة الميلاد كمبيوتر.", "6 صور شخصية حديثة 4×6.", "نموذج 2 جند للذكور."], canApply: false },
    { title: "تقديم طلب تظلم", desc: "مراجعة رصد الدرجات للمواد الدراسية.", details: ["يفتح باب التظلمات لمدة أسبوعين من إعلان النتيجة.", "الحد الأقصى للتظلم 3 مواد في الفصل الدراسي."], canApply: true }
  ],
  schedules: [
    { title: "المواعيد الأكاديمية العامة", desc: "الخريطة الزمنية للعام الدراسي.", details: ["بداية الفصل الدراسي: السبت 28 سبتمبر.", "امتحانات منتصف الترم (Midterm): الأسبوع السابع.", "بداية امتحانات نهاية الترم: 4 يناير."] },
    { title: "جدول المحاضرات الأسبوعي", desc: "توزيع المدرجات والقاعات الدراسية.", details: ["الفرقة الأولى: مدرج (1) - من 9 ص إلى 1 ظ.", "الفرقة الثانية: مدرج (2) - من 10 ص إلى 2 ظ.", "الفرقة الثالثة والرابعة: قاعات المبنى الجديد."] },
    { title: "جدول الامتحانات النهائية", desc: "مواعيد اللجان وأرقام الجلوس.", details: ["الفترة الصباحية تبدأ الساعة 9:30 صباحاً.", "الفترة المسائية تبدأ الساعة 1:00 ظهراً.", "ممنوع دخول اللجنة بالهاتف المحمول."] }
  ],
  announcements: [
    { title: "فتح باب تسجيل الرغبات والتشعيب", desc: "تنبيه هام لطلاب الفرقة الثانية.", date: "منذ ساعتين", details: ["يرجى من طلاب الفرقة الثانية تسجيل رغبات التخصص قبل يوم الخميس القادم عبر شؤون الطلاب."] },
    { title: "تعديل موعد محاضرة قواعد البيانات", desc: "تغيير القاعة الدراسية ليوم الثلاثاء.", date: "أمس", details: ["تقرر نقل محاضرة د. محمد علي من مدرج 2 إلى مدرج 4 في نفس الموعد (11 صباحاً)."] },
    { title: "إعلان جدول امتحانات الميدتيرم", desc: "اعتماد الجداول لجميع الفرق الدراسية.", date: "منذ 3 أيام", details: ["تم نشر الجداول في لوحة الإعلانات بالكلية وفي قسم الجداول بالموقع."] }
  ],
  nearbyPlaces: [
    { name: "مكتبة وطباعة الجامعة", type: "مطبعة وملازم", lat: 30.0092, lng: 31.3105, desc: "طباعة ملازم ومشاريع التخرج بأسعار مخفضة للطلاب." },
    { name: "سنتر تصوير ومذكرات الطلاب", type: "تصوير وPDF", lat: 30.0078, lng: 31.3088, desc: "توفير جميع ملخصات الفرق الدراسية." },
    { name: "كافيه مذاكرة (Study Space)", type: "مذاكرة وإنترنت", lat: 30.0101, lng: 31.3118, desc: "قاعات هادئة للمذاكرة الجماعية وإنترنت فائق السرعة." },
    { name: "موقف المواصلات الرئيسي", type: "مواصلات", lat: 30.0069, lng: 31.3075, desc: "خطوط مباشرة للمترو والميادين الرئيسية." }
  ]
};

function getData() {
  const saved = localStorage.getItem("JAMEATY_DB_V2");
  if (saved) return JSON.parse(saved);
  localStorage.setItem("JAMEATY_DB_V2", JSON.stringify(DEFAULT_DATA));
  return DEFAULT_DATA;
}

function saveData(newData) {
  localStorage.setItem("JAMEATY_DB_V2", JSON.stringify(newData));
}

function haversineKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const toRad = (v) => (v * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function openModal(title, desc, detailsArray = [], actionHtml = "") {
  const el = document.getElementById("itemModal");
  if (!el) return;
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("modalSummary").textContent = desc;
  const listEl = document.getElementById("modalList");
  listEl.innerHTML = detailsArray.map(item => `<li>${item}</li>`).join("");
  
  let extraBox = document.getElementById("modalExtraAction");
  if (!extraBox) {
    extraBox = document.createElement("div");
    extraBox.id = "modalExtraAction";
    extraBox.style.marginTop = "16px";
    listEl.parentNode.appendChild(extraBox);
  }
  extraBox.innerHTML = actionHtml;
  el.classList.add("open");
}

function closeModal(e) {
  const el = document.getElementById("itemModal");
  if (!el) return;
  if (!e || e.target.id === "itemModal" || e.target.classList.contains("modal-close")) {
    el.classList.remove("open");
  }
}

// دالة تقديم طلب إلكتروني في صفحة الخدمات
function submitServiceRequest(serviceName) {
  const reqId = Math.floor(10000 + Math.random() * 90000);
  alert(`✅ تم إرسال طلب (${serviceName}) بنجاح!\nرقم متابعة الطلب: #${reqId}\nيرجى التوجه لشؤون الطلاب بالرقم لاستلام الخدمة.`);
  closeModal();
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

function filterCards(inputId, containerId) {
  const q = (document.getElementById(inputId)?.value || "").trim().toLowerCase();
  const cards = document.querySelectorAll(`#${containerId} .card`);
  cards.forEach((card) => {
    const txt = card.textContent.toLowerCase();
    card.style.display = txt.includes(q) ? "" : "none";
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const nav = document.querySelector(".navbar");
  const links = document.querySelector(".nav-links");
  if (nav && links) {
    const toggleBtn = document.createElement("button");
    toggleBtn.className = "menu-toggle";
    toggleBtn.innerHTML = "☰";
    toggleBtn.onclick = () => links.classList.toggle("show");
    nav.insertBefore(toggleBtn, links);

    const user = JSON.parse(localStorage.getItem("JAMEATY_USER") || "null");
    const authLi = document.createElement("li");
    if (user) {
      authLi.innerHTML = user.role === "admin" 
        ? `<a href="admin.html" style="background:#0c6ca8;color:#fff;">لوحة الإدارة</a>`
        : `<a href="#" onclick="logoutUser()" style="color:#d9534f;">خروج (${user.name})</a>`;
    } else {
      authLi.innerHTML = `<a href="login.html" style="border:1px solid var(--primary);">دخول</a>`;
    }
    links.appendChild(authLi);
  }
});

function logoutUser() {
  localStorage.removeItem("JAMEATY_USER");
  window.location.href = "index.html";
}
