
document.addEventListener("DOMContentLoaded", () => {
  const languageToggle = document.getElementById("languageToggle");
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  const yearElement = document.getElementById("year");

  // Official academy name: never translate or modify.
  const translations = {
    en: {
      nav_home: "Home",
      nav_about: "About",
      nav_values: "Our Values",
      nav_programs: "Programs",
      nav_method: "Our Method",
      nav_contact: "Contact",

      hero_eyebrow: "ONLINE LANGUAGE EDUCATION",
      hero_title: "Where Language <em>Meets Knowledge.</em>",
      hero_description: "Build your English skills with a learning experience designed to help you learn, communicate, and explore the world.",
      hero_join: "Explore Our Programs",
      hero_about: "Discover Our Academy",
      hero_note: "Learn. Communicate. Explore the World.",

      about_kicker: "ABOUT THE ACADEMY",
      about_title: "Learning Languages. Opening Possibilities.",
      about_text: "SCIENCE LANGUAGE ACADEMY is an online language education academy based in Sana'a, Yemen. We aim to provide a structured and engaging learning experience that helps learners develop their language skills with confidence.",
      about_card_title: "Our Educational Approach",
      about_card_text: "We believe language learning should be clear, practical, interactive, and connected to real communication.",

      values_kicker: "WHAT GUIDES US",
      values_title: "The Principles Behind Our Learning Experience",
      value1_title: "Quality Education",
      value1_text: "Organized learning experiences with clear educational goals.",
      value2_title: "Practical Learning",
      value2_text: "Connecting knowledge with useful everyday communication.",
      value3_title: "Continuous Development",
      value3_text: "Encouraging learners to improve through practice and consistency.",

      programs_kicker: "OUR PROGRAMS",
      programs_title: "Start Your Language Journey",
      programs_text: "Our current educational focus is English language learning. We aim to support learners through structured lessons, practical activities, and guided practice.",
      program_label: "CURRENT FOCUS",
      program_title: "English Language",
      program_text: "A learning pathway designed to help learners build their English foundations and develop their communication skills.",

      method_kicker: "HOW WE TEACH",
      method_title: "A Learning Experience Built Around You",
      method_text: "Our approach combines structured lessons with active participation and continuous practice.",
      method1_title: "Structured Lessons",
      method1_text: "Clear lessons organized around learning objectives.",
      method2_title: "Interactive Activities",
      method2_text: "Activities that encourage participation and engagement.",
      method3_title: "Practical Practice",
      method3_text: "Opportunities to apply what learners study.",
      method4_title: "Continuous Review",
      method4_text: "Review and practice to support steady progress.",

      contact_kicker: "GET IN TOUCH",
      contact_title: "Let's Start a Conversation",
      contact_text: "Have a question about our academy or educational programs? Contact us through the channels below.",
      contact_email: "EMAIL",
      contact_phone: "PHONE / WHATSAPP",
      contact_location: "LOCATION",
      contact_location_value: "Sana'a, Yemen",
      contact_website: "WEBSITE",

      footer_text: "Learn. Communicate. Explore the World.",
      footer_rights: "All rights reserved."
    },

    ar: {
      nav_home: "الرئيسية",
      nav_about: "من نحن",
      nav_values: "قيمنا",
      nav_programs: "برامجنا",
      nav_method: "منهجيتنا",
      nav_contact: "تواصل معنا",

      hero_eyebrow: "تعليم اللغات عبر الإنترنت",
      hero_title: "حيث تلتقي اللغة <em>بالمعرفة.</em>",
      hero_description: "طوّر مهاراتك في اللغة الإنجليزية من خلال تجربة تعليمية تساعدك على التعلّم والتواصل واستكشاف العالم.",
      hero_join: "اكتشف برامجنا",
      hero_about: "تعرّف على الأكاديمية",
      hero_note: "تعلّم. تواصل. اكتشف العالم.",

      about_kicker: "عن الأكاديمية",
      about_title: "تعلّم اللغات. وافتح آفاقًا جديدة.",
      about_text: "أكاديمية ساينس للغات هي أكاديمية تعليم لغات عن بُعد، مقرها صنعاء، اليمن. نسعى إلى تقديم تجربة تعليمية منظمة وتفاعلية تساعد المتعلمين على تطوير مهاراتهم اللغوية بثقة.",
      about_card_title: "نهجنا التعليمي",
      about_card_text: "نؤمن بأن تعلّم اللغات يجب أن يكون واضحًا وعمليًا وتفاعليًا ومرتبطًا بالتواصل الحقيقي.",

      values_kicker: "ما الذي يوجّهنا؟",
      values_title: "المبادئ التي تقوم عليها تجربتنا التعليمية",
      value1_title: "جودة التعليم",
      value1_text: "تجارب تعليمية منظمة بأهداف واضحة.",
      value2_title: "التعلّم العملي",
      value2_text: "ربط المعرفة بالتواصل المفيد في الحياة اليومية.",
      value3_title: "التطوير المستمر",
      value3_text: "تشجيع المتعلمين على التحسن بالممارسة والاستمرارية.",

      programs_kicker: "برامجنا التعليمية",
      programs_title: "ابدأ رحلتك في تعلّم اللغات",
      programs_text: "ينصب تركيزنا التعليمي الحالي على اللغة الإنجليزية، ونسعى إلى دعم المتعلمين من خلال دروس منظمة وأنشطة عملية وممارسة موجّهة.",
      program_label: "تركيزنا الحالي",
      program_title: "اللغة الإنجليزية",
      program_text: "مسار تعليمي يهدف إلى مساعدة المتعلمين على بناء أساس قوي في اللغة الإنجليزية وتطوير مهارات التواصل لديهم.",

      method_kicker: "كيف نُعلّم؟",
      method_title: "تجربة تعليمية تتمحور حول المتعلم",
      method_text: "نجمع في منهجيتنا بين الدروس المنظمة والمشاركة الفعالة والممارسة المستمرة.",
      method1_title: "دروس منظمة",
      method1_text: "دروس واضحة مبنية على أهداف تعليمية محددة.",
      method2_title: "أنشطة تفاعلية",
      method2_text: "أنشطة تشجع على المشاركة والتفاعل.",
      method3_title: "ممارسة عملية",
      method3_text: "فرص لتطبيق ما يتعلمه الدارسون.",
      method4_title: "مراجعة مستمرة",
      method4_text: "المراجعة والممارسة لدعم التقدم المستمر.",

      contact_kicker: "تواصل معنا",
      contact_title: "يسعدنا التواصل معك",
      contact_text: "هل لديك استفسار عن الأكاديمية أو برامجنا التعليمية؟ يمكنك التواصل معنا عبر الوسائل التالية.",
      contact_email: "البريد الإلكتروني",
      contact_phone: "الهاتف / واتساب",
      contact_location: "الموقع",
      contact_location_value: "صنعاء، اليمن",
      contact_website: "الموقع الإلكتروني",

      footer_text: "تعلّم. تواصل. اكتشف العالم.",
      footer_rights: "جميع الحقوق محفوظة."
    }
  };

  function setLanguage(language) {
    const selectedLanguage = language === "ar" ? "ar" : "en";
    const content = translations[selectedLanguage];

    document.documentElement.lang = selectedLanguage;
    document.documentElement.dir = selectedLanguage === "ar" ? "rtl" : "ltr";
    document.body.classList.toggle("arabic", selectedLanguage === "ar");

    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.getAttribute("data-i18n");

      if (content[key] !== undefined) {
        element.innerHTML = content[key];
      }
    });

    if (languageToggle) {
      languageToggle.textContent =
        selectedLanguage === "ar" ? "English" : "العربية";

      languageToggle.setAttribute(
        "aria-label",
        selectedLanguage === "ar"
          ? "Switch to English"
          : "التبديل إلى العربية"
      );
    }

    document.title =
      selectedLanguage === "ar"
        ? "أكاديمية ساينس للغات | SCIENCE LANGUAGE ACADEMY"
        : "SCIENCE LANGUAGE ACADEMY | Where Language Meets Knowledge";

    try {
      localStorage.setItem("sla-language", selectedLanguage);
    } catch (error) {
      // The site still works if browser storage is unavailable.
    }
  }

  // Restore the visitor's last language choice.
  let savedLanguage = "en";

  try {
    savedLanguage = localStorage.getItem("sla-language") || "en";
  } catch (error) {
    savedLanguage = "en";
  }

  setLanguage(savedLanguage);

  // Language switch.
  if (languageToggle) {
    languageToggle.addEventListener("click", () => {
      const nextLanguage =
        document.documentElement.lang === "ar" ? "en" : "ar";

      setLanguage(nextLanguage);
    });
  }

  // Mobile navigation.
  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("active");

      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.textContent = isOpen ? "×" : "☰";
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
      });
    });

    document.addEventListener("click", (event) => {
      if (
        !mainNav.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        mainNav.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
      }
    });
  }

  // Automatic copyright year.
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
});
