/* Portfolio interactions: language, theme, lamp, dragging, flipping, copying. */
(function () {
  "use strict";

  var ARABIC = {
    "nav.projects": "المشاريع",
    "nav.training": "التدريب",
    "nav.skills": "المهارات",
    "nav.certs": "الشهادات",
    "nav.contact": "التواصل",
    "btn.tidy": "رتّب المكتب",
    "name.full": "إسلام عبد البديع",
    "name.first": "إسلام",
    "name.last": "عبد البديع",
    "role.short": "متدرّب أمن سيبراني · تركيز SOC",
    "role.long": "أتعلّم الأمن السيبراني · خريج علوم حاسب وذكاء اصطناعي · مطوّر Flutter",
    "place.short": "٦ أكتوبر، مصر",
    "place.full": "٦ أكتوبر، الجيزة، مصر",
    "hero.summary": "خريج علوم الحاسب والذكاء الاصطناعي من الجامعة العربية المفتوحة، فرع مصر. في مشروع التخرج الفردي بنيت Streamix، تطبيق أفلام بـ Flutter مع Firebase ونظام توصيات. أتعلّم الآن الأمن السيبراني، بناءً على دراستي للذكاء الاصطناعي وخلفيتي في تطوير الموبايل.",
    "hero.open": "يسعدني التواصل مع العاملين في الذكاء الاصطناعي وتطوير الموبايل والأمن",
    "stat.projects": "مشاريع منفّذة",
    "stat.certs": "شهادات",
    "stat.track": "مسار DEPI",
    "cta.work": "شوف أعمالي",
    "cta.hello": "قول أهلاً",
    "cta.cv": "حمّل السيرة الذاتية",
    "v.cv": "السيرة الذاتية",
    "v.cvlink": "حمّل الـ PDF",
    "sec.projects": "اللي بنيته",
    "sec.projects.hint": "اضغط على أي صورة بولارويد عشان تقلبها.",
    "p1.kind": "مشروع تخرج",
    "p1.desc": "تطبيق اكتشاف أفلام بنيته لوحدي بـ Flutter: تصفّح الأفلام والإعلانات من TMDB، تسجيل دخول وبيانات مستخدمين بـ Firebase، تخزين بدون إنترنت، ونظام توصيات على الجهاز يقترح أفلام حسب المود أو النوع أو كلمات مفتاحية.",
    "p2.kind": "مشروع بايثون",
    "p2.demo": "تجربة مباشرة",
    "p2.desc": "نظام توصيات أفلام قائم على المحتوى على بيانات TMDB 5000: وسوم من النوع والكلمات المفتاحية وأهم الممثلين والمخرج، متجذّرة بـ NLTK، ومرتّبة بتشابه جيب التمام على مصفوفة CountVectorizer من scikit-learn، مع واجهة صغيرة بـ Streamlit.",
    "p2.guided": "مشروع موجّه مبني على دليل تعليمي خطوة بخطوة، ثم نشرته بنفسي مباشرة.",
    "sec.training": "اتدربت فين",
    "sec.training.hint": "تدريب وتعليم، من الأحدث للأقدم.",
    "t1.date": "نوفمبر ٢٠٢٥ – يوليو ٢٠٢٦",
    "t1.title": "البنية التحتية والأمن (VAPT)",
    "t1.org": "مبادرة رواد مصر الرقمية (DEPI)",
    "t1.a": "مسار تسعة أشهر في تقييم الثغرات واختبار الاختراق، برعاية وزارة الاتصالات وتكنولوجيا المعلومات.",
    "t1.b": "غطّى أمن البنية التحتية والشبكات، ولينكس، واختبار تطبيقات الويب.",
    "t1.c": "أكملت مخرجات التعلّم الأساسية وحصلت على شهادة DEPI في يوليو ٢٠٢٦.",
    "t2.date": "نوفمبر ٢٠٢٥ – يوليو ٢٠٢٦",
    "t2.title": "مسار الإنجليزية للأعمال (الدفعة الرابعة)",
    "t2.org": "DEPI × OTO Courses",
    "t2.a": "مسار إنجليزية لبيئة العمل، بالتوازي مع المسار التقني.",
    "t2.b": "ركّز على الكتابة والتحدث المهني للفرق التقنية.",
    "t2.c": "شهادة إتمام صدرت في يوليو ٢٠٢٦.",
    "t3.date": "سبتمبر ٢٠٢١ – فبراير ٢٠٢٦",
    "t3.title": "بكالوريوس (بمرتبة الشرف) في تكنولوجيا المعلومات والحوسبة (الذكاء الاصطناعي)",
    "t3.org": "الجامعة العربية المفتوحة، مصر",
    "t3.a": "علوم حاسب بتخصص الذكاء الاصطناعي.",
    "t3.b": "مشروع التخرج: Streamix، تطبيق أفلام بـ Flutter مع نظام توصيات، بنيته لوحدي.",
    "sec.skills": "ستيكرات اللابتوب",
    "sec.skills.hint": "مهاراتي. اسحبها زي ما تحب.",
    "lid.note": "Flutter · Python · أساسيات الأمن",
    "learning.title": "بتعلّم إيه دلوقتي",
    "learning.body": "الأمن السيبراني، بتركيز على SOC: اكتشاف ورصد وتحليل سجلات وأساسيات التعامل مع الحوادث. لسه في البداية وبمشي بثبات.",
    "langs.title": "اللغات",
    "langs.body": "العربية (لغة أم). الإنجليزية: إجادة مهنية للعمل.",
    "sec.certs": "الشهادات",
    "sec.certs.hint": "شهادات التخرج وشهادات DEPI. اضغط على أي شهادة لفتحها.",
    "c1.name": "بكالوريوس تقنية المعلومات والحوسبة (ذكاء اصطناعي)",
    "c1.meta": "الجامعة المفتوحة البريطانية · العربية المفتوحة · فبراير ٢٠٢٦",
    "c2.name": "شهادة معادلة الدرجة العلمية",
    "c2.meta": "الجامعة العربية المفتوحة · مارس ٢٠٢٦",
    "c3.name": "البنية التحتية والأمن (VAPT)",
    "c3.meta": "DEPI · نوفمبر ٢٠٢٥ – يوليو ٢٠٢٦",
    "c4.name": "مسار الإنجليزية للأعمال (الدفعة الرابعة)",
    "c4.meta": "DEPI · OTO Courses · نوفمبر ٢٠٢٥ – يوليو ٢٠٢٦",
    "sec.contact": "قول أهلاً",
    "v.phone": "الهاتف",
    "v.place": "الموقع",
    "contact.lede": "يسعدني التواصل مع العاملين في الذكاء الاصطناعي أو تطوير الموبايل أو الأمن السيبراني. الإيميل أسرع طريقة للوصول ليّا."
  };

  var root = document.documentElement;
  var langBtn = document.getElementById("langBtn");
  var themeBtn = document.getElementById("themeBtn");
  var tidyBtn = document.getElementById("tidy");
  var desk = document.getElementById("desk");
  var labels = Array.prototype.slice.call(document.querySelectorAll("[data-i18n]"));

  labels.forEach(function (el) { el.dataset.en = el.textContent; });

  function remember(key, value) {
    try { localStorage.setItem(key, value); } catch (err) { /* private mode */ }
  }

  function recall(key) {
    try { return localStorage.getItem(key); } catch (err) { return null; }
  }

  function applyLanguage(code) {
    var isArabic = code === "ar";
    root.lang = code;
    root.dir = isArabic ? "rtl" : "ltr";
    labels.forEach(function (el) {
      var key = el.dataset.i18n;
      el.textContent = isArabic && ARABIC[key] ? ARABIC[key] : el.dataset.en;
    });
    langBtn.textContent = isArabic ? "EN" : "العربية";
    document.title = isArabic ? "إسلام عبد البديع | المكتب" : "Islam Abdelbadie | Desk";
    remember("portfolio.lang", code);
  }

  langBtn.addEventListener("click", function () {
    applyLanguage(root.lang === "ar" ? "en" : "ar");
  });

  function darkNow() {
    var set = root.getAttribute("data-theme");
    if (set) return set === "dark";
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function labelThemeButton() { themeBtn.textContent = darkNow() ? "light" : "dark"; }

  themeBtn.addEventListener("click", function () {
    var next = darkNow() ? "light" : "dark";
    root.setAttribute("data-theme", next);
    remember("portfolio.theme", next);
    labelThemeButton();
  });

  var storedTheme = recall("portfolio.theme");
  if (storedTheme === "light" || storedTheme === "dark") root.setAttribute("data-theme", storedTheme);
  labelThemeButton();

  if (recall("portfolio.lang") === "ar") applyLanguage("ar");

  window.addEventListener("pointermove", function (event) {
    root.style.setProperty("--px", event.clientX + "px");
    root.style.setProperty("--py", event.clientY + "px");
  }, { passive: true });

  /* Drag the loose objects on the desk, desktop only. */
  var wideScreen = window.matchMedia("(min-width: 960px)");
  var draggables = Array.prototype.slice.call(document.querySelectorAll(".drag"));
  var stackTop = 20;

  function toggleFlip(card) {
    var flipped = card.classList.toggle("flipped");
    card.setAttribute("aria-pressed", flipped ? "true" : "false");
  }

  draggables.forEach(function (item) {
    var startX = 0, startY = 0, originX = 0, originY = 0, moved = false, grabbing = false;

    item.addEventListener("pointerdown", function (event) {
      if (!wideScreen.matches || (event.button && event.button !== 0)) return;
      if (event.target.closest("a, button, input")) return;
      grabbing = true;
      moved = false;
      startX = event.clientX;
      startY = event.clientY;
      originX = parseFloat(item.style.getPropertyValue("--mx")) || 0;
      originY = parseFloat(item.style.getPropertyValue("--my")) || 0;
      item.style.zIndex = ++stackTop;
      try { item.setPointerCapture(event.pointerId); } catch (err) { /* older engines */ }
    });

    item.addEventListener("pointermove", function (event) {
      if (!grabbing) return;
      var dx = event.clientX - startX;
      var dy = event.clientY - startY;
      if (!moved && Math.abs(dx) + Math.abs(dy) < 5) return;
      if (!moved) {
        moved = true;
        item.classList.add("held");
      }
      item.style.setProperty("--mx", (originX + dx) + "px");
      item.style.setProperty("--my", (originY + dy) + "px");
    });

    item.addEventListener("pointerup", function () {
      if (!grabbing) return;
      grabbing = false;
      item.classList.remove("held");
      if (!moved && item.classList.contains("pol")) toggleFlip(item);
    });

    item.addEventListener("pointercancel", function () {
      grabbing = false;
      item.classList.remove("held");
    });

    if (item.classList.contains("pol")) {
      item.addEventListener("click", function (event) {
        if (wideScreen.matches || event.target.closest("a")) return;
        toggleFlip(item);
      });
      item.addEventListener("keydown", function (event) {
        if (event.target !== item) return;
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          toggleFlip(item);
        }
      });
    }
  });

  tidyBtn.addEventListener("click", function () {
    desk.classList.add("tidying");
    draggables.forEach(function (item) {
      item.style.removeProperty("--mx");
      item.style.removeProperty("--my");
      item.classList.remove("flipped");
      if (item.classList.contains("pol")) item.setAttribute("aria-pressed", "false");
    });
    window.setTimeout(function () { desk.classList.remove("tidying"); }, 700);
  });

  Array.prototype.forEach.call(document.querySelectorAll(".copy-btn"), function (button) {
    button.addEventListener("click", function () {
      var value = button.getAttribute("data-copy");
      var original = button.textContent;
      var finish = function (message) {
        button.textContent = message;
        window.setTimeout(function () { button.textContent = original; }, 1400);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(function () { finish("copied"); }, function () { finish("select it"); });
      } else {
        finish("select it");
      }
    });
  });
})();
