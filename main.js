// PRELOADER
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("preloader").style.display = "none";
  }, 1200);
});

// DARK MODE
const themeBtn = document.getElementById("themeToggle");
const themeIcon = themeBtn.querySelector("img");

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeIcon.src = document.body.classList.contains("dark")
    ? "assets/sun.png"
    : "assets/moon.png";
});

// COMPLETE TRANSLATIONS
const t = {
  EN: {
    // Navigation
    logo: "Attached.",
    navHome: "Home",
    navStyles: "Styles",
    navStats: "Statistics",
    navAbout: "About",
    navGallery: "Gallery",
    navQuotes: "Quotes",
    loginBtn: "Login",
    
    // Hero
    badge: "Discover Your Emotional Pattern",
    h1: ["Discover Your", "Attachment", "Style"],
    p: "Your emotional patterns shape your relationships.",
    btn: "Learn the Styles",
    
    // Attachment Styles Section
    stylesTitle: "THE FOUR ATTACHMENT STYLES",
    stylesSubtitle: "Learn about the four main attachment style types",
    
    // Attachment boxes
    secureTitle: "Secure",
    secureDesc: "Balanced, trusting, and open to intimacy. Comfortable with both closeness and independence.",
    securePoints: [
      "Healthy emotional regulation",
      "Trusts others easily",
      "Comfortable with vulnerability",
      "Balanced need for connection and autonomy"
    ],
    
    anxiousTitle: "Anxious",
    anxiousDesc: "Fears abandonment, needs constant reassurance. Seeks close connection.",
    anxiousPoints: [
      "Preoccupied with relationships",
      "Seeks constant validation",
      "Fear of being left alone",
      "Highly sensitive to partner's moods"
    ],
    
    avoidantTitle: "Avoidant",
    avoidantDesc: "Values independence, avoids emotional closeness. Prefers self-reliance and keeps distance.",
    avoidantPoints: [
      "Highly values independence",
      "Uncomfortable with emotional intimacy",
      "Suppresses emotions",
      "Prefers to handle things alone"
    ],
    
    disorganizedTitle: "Disorganized",
    disorganizedDesc: "Push and pull behavior, fear of closeness. Conflicted between wanting and fearing intimacy.",
    disorganizedPoints: [
      "Unpredictable relationship patterns",
      "Both craves and fears intimacy",
      "Often stems from trauma",
      "Difficulty trusting self and others"
    ],
    
    readMore: "Read More",
    readLess: "Read Less",
    
    // Statistics Section
    statsTitle: "YOU ARE NOT ALONE",
    statsSubtitle: "Millions share these patterns. Understanding the landscape helps us find our place in it.",
    chartLabel1: "Distribution",
    chartLabel2: "Percentages",
    
    statSecure: "Have secure attachment",
    statAnxious: "Anxious attachment",
    statAvoidant: "Avoidant attachment",
    statDisorganized: "Disorganized attachment",
    
    // About Section
    aboutTitle: "ABOUT\nATTACHMENT STYLES",
    aboutTag1: "Relationships",
    aboutTitle1: "What Are Attachment Styles?",
    aboutText1: [
      "The way we connect with others is shaped by our emotional patterns.",
      "Attachment styles are patterns of how we relate to people in relationships. They affect trust, communication, and emotional closeness.",
      "Everyone has one style, and understanding it helps build healthier relationships."
    ],
    
    aboutTag2: "Development",
    aboutTitle2: "How They Are Formed",
    aboutText2: [
      "Our earliest relationships shape how we connect later in life.",
      "The good news? While attachment styles are formed early, they're not set in stone.",
      "With awareness and effort, you can develop more secure attachment patterns at any age."
    ],
    
    // Quotes Section
    quotesTitle: "INSPIRING QUOTES",
    quotes: [
      "The way we attach to others begins in our first relationship.",
      "Understanding your attachment style is the first step to healing.",
      "Your past patterns don't have to define your future relationships."
    ],
    
    // Gallery Section
    galleryTitle: "ATTACHMENT GALLERY",
    gallerySubtitle: "Inspiring images reflecting the beauty of human connection",
    galleryBtn: "View Full Gallery",
    
    // Contact Section
    contactTitle: "Contact Us",
    contactSubtitle: "Have questions or thoughts? We'd love to hear from you.",
    namePlaceholder: "Your Name",
    emailPlaceholder: "Your Email",
    messagePlaceholder: "Your Message",
    submitBtn: "Send Message",
    successMsg: "Your message has been sent successfully",
    errorName: "Please enter your name",
    errorEmail: "Please enter your email",
    errorEmailInvalid: "Please enter a valid email",
    errorMessage: "Please enter your message",
    
    // Footer
    footerDesc: "Understanding emotional patterns to build healthier relationships.",
    footerHome: "Home",
    footerStyles: "Attachment Styles",
    footerStats: "Statistics",
    footerGallery: "Gallery",
    footerQuotes: "Quotes",
    footerCopyright: "© 2025 Attached. All rights reserved."
  },
  
  AR: {
    // Navigation
    logo: "متعلّق.",
    navHome: "الرئيسية",
    navStyles: "الأنماط",
    navStats: "الإحصائيات",
    navAbout: "حول",
    navGallery: "المعرض",
    navQuotes: "اقتباسات",
    loginBtn: "تسجيل الدخول",
    
    // Hero
    badge: "اكتشف نمطك العاطفي",
    h1: ["اكتشف", "نمط التعلّق", "الخاص بك"],
    p: "أنماطك العاطفية تشكّل علاقاتك.",
    btn: "تعرّف على الأنماط",
    
    // Attachment Styles Section
    stylesTitle: "أنماط التعلق الأربعة",
    stylesSubtitle: "تعرف على الأنواع الأربعة الرئيسية لأنماط التعلق",
    
    // Attachment boxes
    secureTitle: "الآمن",
    secureDesc: "متوازن، واثق، ومنفتح على العلاقة الحميمة. مرتاح مع القرب والاستقلالية.",
    securePoints: [
      "تنظيم عاطفي صحي",
      "يثق بالآخرين بسهولة",
      "مرتاح مع الضعف",
      "حاجة متوازنة للتواصل والاستقلالية"
    ],
    
    anxiousTitle: "القلق",
    anxiousDesc: "يخاف من الهجر، يحتاج إلى طمأنينة مستمرة. يسعى للتواصل الوثيق.",
    anxiousPoints: [
      "منشغل بالعلاقات",
      "يسعى للتأكيد المستمر",
      "خوف من البقاء وحيداً",
      "حساس جداً لمشاعر الشريك"
    ],
    
    avoidantTitle: "التجنبي",
    avoidantDesc: "يقدّر الاستقلالية، يتجنب القرب العاطفي. يفضل الاعتماد على النفس ويحافظ على المسافة.",
    avoidantPoints: [
      "يقدّر الاستقلالية بشدة",
      "غير مرتاح مع العلاقة الحميمة العاطفية",
      "يكبت المشاعر",
      "يفضل التعامل مع الأمور بمفرده"
    ],
    
    disorganizedTitle: "الفوضوي",
    disorganizedDesc: "سلوك دفع وجذب، خوف من القرب. متضارب بين الرغبة والخوف من العلاقة الحميمة.",
    disorganizedPoints: [
      "أنماط علاقات غير متوقعة",
      "يتوق ويخاف من العلاقة الحميمة",
      "غالباً ما ينبع من الصدمة",
      "صعوبة في الثقة بالنفس والآخرين"
    ],
    
    readMore: "اقرأ المزيد",
    readLess: "اقرأ أقل",
    
    // Statistics Section
    statsTitle: "أنت لست وحدك",
    statsSubtitle: "الملايين يشاركون هذه الأنماط. فهم المشهد يساعدنا في إيجاد مكاننا فيه.",
    chartLabel1: "التوزيع",
    chartLabel2: "النسب المئوية",
    
    statSecure: "لديهم تعلق آمن",
    statAnxious: "تعلق قلق",
    statAvoidant: "تعلق تجنبي",
    statDisorganized: "تعلق فوضوي",
    
    // About Section
    aboutTitle: "حول\nأنماط التعلق",
    aboutTag1: "العلاقات",
    aboutTitle1: "ما هي أنماط التعلق؟",
    aboutText1: [
      "طريقة تواصلنا مع الآخرين تتشكل من خلال أنماطنا العاطفية.",
      "أنماط التعلق هي أنماط كيفية ارتباطنا بالأشخاص في العلاقات. تؤثر على الثقة والتواصل والقرب العاطفي.",
      "لكل شخص نمط واحد، وفهمه يساعد في بناء علاقات أكثر صحة."
    ],
    
    aboutTag2: "التطور",
    aboutTitle2: "كيف تتشكل",
    aboutText2: [
      "علاقاتنا الأولى تشكل طريقة تواصلنا في وقت لاحق من الحياة.",
      "الأخبار الجيدة؟ بينما تتشكل أنماط التعلق مبكراً، فهي ليست ثابتة.",
      "بالوعي والجهد، يمكنك تطوير أنماط تعلق أكثر أماناً في أي عمر."
    ],
    
    // Quotes Section
    quotesTitle: "اقتباسات ملهمة",
    quotes: [
      "طريقة تعلقنا بالآخرين تبدأ من علاقتنا الأولى.",
      "فهم نمط التعلق الخاص بك هو الخطوة الأولى للشفاء.",
      "أنماطك السابقة لا يجب أن تحدد علاقاتك المستقبلية."
    ],
    
    // Gallery Section
    galleryTitle: "معرض التعلق",
    gallerySubtitle: "صور ملهمة تعكس جمال التواصل الإنساني",
    galleryBtn: "عرض المعرض الكامل",
    
    // Contact Section
    contactTitle: "اتصل بنا",
    contactSubtitle: "هل لديك أسئلة أو أفكار؟ نحب أن نسمع منك.",
    namePlaceholder: "اسمك",
    emailPlaceholder: "بريدك الإلكتروني",
    messagePlaceholder: "رسالتك",
    submitBtn: "إرسال الرسالة",
    successMsg: "تم إرسال رسالتك بنجاح",
    errorName: "الرجاء إدخال اسمك",
    errorEmail: "الرجاء إدخال بريدك الإلكتروني",
    errorEmailInvalid: "الرجاء إدخال بريد إلكتروني صحيح",
    errorMessage: "الرجاء إدخال رسالتك",
    
    // Footer
    footerDesc: "فهم الأنماط العاطفية لبناء علاقات أكثر صحة.",
    footerHome: "الرئيسية",
    footerStyles: "أنماط التعلق",
    footerStats: "الإحصائيات",
    footerGallery: "المعرض",
    footerQuotes: "اقتباسات",
    footerCopyright: "© 2025 متعلّق. جميع الحقوق محفوظة."
  }
};

// Current language
let currentLang = "EN";

// LANGUAGE SWITCH
document.querySelectorAll(".lang").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".lang").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    currentLang = btn.textContent;
    document.body.dir = currentLang === "AR" ? "rtl" : "ltr";
    
    updateAllContent(currentLang);
  });
});

function updateAllContent(lang) {
  const trans = t[lang];
  
  // Navigation
  document.querySelector(".nav-logo span").textContent = trans.logo;
  document.querySelectorAll(".nav-links a")[0].textContent = trans.navHome;
  document.querySelectorAll(".nav-links a")[1].textContent = trans.navStyles;
  document.querySelectorAll(".nav-links a")[2].textContent = trans.navStats;
  document.querySelectorAll(".nav-links a")[3].textContent = trans.navAbout;
  document.querySelectorAll(".nav-links a")[4].textContent = trans.navGallery;
  document.querySelectorAll(".nav-links a")[5].textContent = trans.navQuotes;
  document.querySelector(".login-btn").textContent = trans.loginBtn;
  
  // Hero
  document.querySelector(".badge").textContent = trans.badge;
  document.querySelectorAll("h1 span").forEach((s, i) => {
    s.textContent = trans.h1[i];
  });
  document.querySelector(".hero-text p").textContent = trans.p;
  document.querySelector(".hero-btn").childNodes[0].textContent = trans.btn + " ";
  
  // Attachment Styles Section
  document.querySelector(".att-title").textContent = trans.stylesTitle;
  document.querySelector(".att-subtitle").textContent = trans.stylesSubtitle;
  
  // Attachment boxes
  const boxes = document.querySelectorAll(".attachment-box");
  
  // Secure
  boxes[0].querySelector("h3").textContent = trans.secureTitle;
  boxes[0].querySelector("p").textContent = trans.secureDesc;
  const secureList = boxes[0].querySelectorAll(".attachment-more li");
  trans.securePoints.forEach((point, i) => {
    if (secureList[i]) secureList[i].textContent = point;
  });
  boxes[0].querySelector(".attachment-toggle").textContent = trans.readMore;
  
  // Anxious
  boxes[1].querySelector("h3").textContent = trans.anxiousTitle;
  boxes[1].querySelector("p").textContent = trans.anxiousDesc;
  const anxiousList = boxes[1].querySelectorAll(".attachment-more li");
  trans.anxiousPoints.forEach((point, i) => {
    if (anxiousList[i]) anxiousList[i].textContent = point;
  });
  boxes[1].querySelector(".attachment-toggle").textContent = trans.readMore;
  
  // Avoidant
  boxes[2].querySelector("h3").textContent = trans.avoidantTitle;
  boxes[2].querySelector("p").textContent = trans.avoidantDesc;
  const avoidantList = boxes[2].querySelectorAll(".attachment-more li");
  trans.avoidantPoints.forEach((point, i) => {
    if (avoidantList[i]) avoidantList[i].textContent = point;
  });
  boxes[2].querySelector(".attachment-toggle").textContent = trans.readMore;
  
  // Disorganized
  boxes[3].querySelector("h3").textContent = trans.disorganizedTitle;
  boxes[3].querySelector("p").textContent = trans.disorganizedDesc;
  const disorganizedList = boxes[3].querySelectorAll(".attachment-more li");
  trans.disorganizedPoints.forEach((point, i) => {
    if (disorganizedList[i]) disorganizedList[i].textContent = point;
  });
  boxes[3].querySelector(".attachment-toggle").textContent = trans.readMore;
  
  // Statistics Section
  document.querySelector(".patterns-title").textContent = trans.statsTitle;
  document.querySelector(".patterns-subtitle").textContent = trans.statsSubtitle;
  document.querySelectorAll(".chart-label")[0].textContent = trans.chartLabel1;
  document.querySelectorAll(".chart-label")[1].textContent = trans.chartLabel2;
  
  // Update stats
  updateStats(lang);
  
  // About Section
  document.querySelector(".about-title").textContent = trans.aboutTitle;
  updateAboutSection(lang);
  
  // Quotes Section
  document.querySelector(".quotes-title").textContent = trans.quotesTitle;
  updateQuotes(lang);
  
  // Gallery Section
  document.querySelector(".attachment-gallery h1").textContent = trans.galleryTitle;
  document.querySelector(".attachment-gallery p").textContent = trans.gallerySubtitle;
  document.querySelector(".gallerybtn").textContent = trans.galleryBtn;
  
  // Contact Section
  document.querySelector(".contact-section h2").textContent = trans.contactTitle;
  document.querySelector(".contact-subtitle").textContent = trans.contactSubtitle;
  document.getElementById("name").placeholder = trans.namePlaceholder;
  document.getElementById("email").placeholder = trans.emailPlaceholder;
  document.getElementById("message").placeholder = trans.messagePlaceholder;
  document.querySelector(".button").textContent = trans.submitBtn;
  document.getElementById("successMessage").textContent = trans.successMsg;
  
  // Footer
  document.querySelector(".footer-brand p").textContent = trans.footerDesc;
  const footerLinks = document.querySelectorAll(".footer-links a");
  footerLinks[0].textContent = trans.footerHome;
  footerLinks[1].textContent = trans.footerStyles;
  footerLinks[2].textContent = trans.footerStats;
  footerLinks[3].textContent = trans.footerGallery;
  footerLinks[4].textContent = trans.footerQuotes;
  document.querySelector(".footer-bottom p").textContent = trans.footerCopyright;
}

// Attachment toggle
const buttons = document.querySelectorAll('.attachment-toggle');

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const moreText = button.previousElementSibling;
    const trans = t[currentLang];
    
    if (moreText.style.display === 'block') {
      moreText.style.display = 'none';
      button.textContent = trans.readMore;
    } else {
      moreText.style.display = 'block';
      button.textContent = trans.readLess;
    }
  });
});

// Statistics
function updateStats(lang) {
  const trans = t[lang];
  const statsWrapper = document.getElementById("patternsStats");
  statsWrapper.innerHTML = '';
  
  const attachmentStats = [
    {
      percent: "50%",
      text: trans.statSecure,
      class: "stat-secure"
    },
    {
      percent: "20%",
      text: trans.statAnxious,
      class: "stat-anxious"
    },
    {
      percent: "25%",
      text: trans.statAvoidant,
      class: "stat-avoidant"
    },
    {
      percent: "5%",
      text: trans.statDisorganized,
      class: "stat-disorganized"
    }
  ];

  attachmentStats.forEach(item => {
    const card = document.createElement("div");
    card.className = "stat-card";

    card.innerHTML = `
      <div class="stat-percent ${item.class}">${item.percent}</div>
      <div class="stat-text ${item.class}">${item.text}</div>
    `;

    statsWrapper.appendChild(card);
  });
}

// About Section
function updateAboutSection(lang) {
  const trans = t[lang];
  const aboutGrid = document.getElementById("aboutGrid");
  aboutGrid.innerHTML = '';
  
  const aboutContent = [
    {
      type: "image",
      img: "assets/magnet.png",
      alt: "Attachment magnet illustration"
    },
    {
      type: "text",
      tag: trans.aboutTag1,
      tagClass: "",
      title: trans.aboutTitle1,
      text: trans.aboutText1
    },
    {
      type: "text",
      tag: trans.aboutTag2,
      tagClass: "peach",
      title: trans.aboutTitle2,
      text: trans.aboutText2
    },
    {
      type: "image",
      img: "assets/timeline.png",
      alt: "Attachment development illustration"
    }
  ];

  aboutContent.forEach(item => {
    const card = document.createElement("div");

    if (item.type === "image") {
      card.className = "about-card about-image";
      card.innerHTML = `<img src="${item.img}" alt="${item.alt}">`;
    }

    if (item.type === "text") {
      card.className = "about-card about-text";

      card.innerHTML = `
        <span class="about-tag ${item.tagClass}">${item.tag}</span>
        <h3>${item.title}</h3>
        ${item.text.map(p => `<p>${p}</p>`).join("")}
      `;
    }

    aboutGrid.appendChild(card);
  });
}

// Quotes
let currentQuote = 0;
const quoteText = document.getElementById("quoteText");
const quoteDots = document.getElementById("quoteDots");

function updateQuotes(lang) {
  const trans = t[lang];
  currentQuote = 0;
  
  // Update dots
  quoteDots.innerHTML = '';
  trans.quotes.forEach((_, index) => {
    const dot = document.createElement("div");
    dot.className = "quote-dot";
    if (index === 0) dot.classList.add("active");

    dot.addEventListener("click", () => {
      currentQuote = index;
      displayQuote(lang);
    });

    quoteDots.appendChild(dot);
  });
  
  displayQuote(lang);
}

function displayQuote(lang) {
  const trans = t[lang];
  const dots = document.querySelectorAll(".quote-dot");
  
  quoteText.textContent = `"${trans.quotes[currentQuote]}"`;

  dots.forEach(dot => dot.classList.remove("active"));
  dots[currentQuote].classList.add("active");
}

// Initial load
updateStats("EN");
updateAboutSection("EN");
updateQuotes("EN");

// Contact form validation
function validateForm() {
  const trans = t[currentLang];
  let isValid = true;

  // Get values
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  // Error elements
  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const messageError = document.getElementById("messageError");

  // Reset errors
  nameError.textContent = "";
  emailError.textContent = "";
  messageError.textContent = "";

  // Validation
  if (name === "") {
    nameError.textContent = trans.errorName;
    isValid = false;
  }

  if (email === "") {
    emailError.textContent = trans.errorEmail;
    isValid = false;
  } else if (!/\S+@\S+\.\S+/.test(email)) {
    emailError.textContent = trans.errorEmailInvalid;
    isValid = false;
  }

  if (message === "") {
    messageError.textContent = trans.errorMessage;
    isValid = false;
  }

  if (isValid) {
    saveFormData(name, email, message);
    showSuccessSendMsg();
  }

  return false; // prevent page reload
}

function saveFormData(name, email, message) {
  const formData = {
    name,
    email,
    message,
    date: new Date().toISOString()
  };

  // Example: save to localStorage
  let messages = JSON.parse(localStorage.getItem("contactMessages")) || [];
  messages.push(formData);
  localStorage.setItem("contactMessages", JSON.stringify(messages));
}

function showSuccessSendMsg() {
  const form = document.getElementById("contactForm");
  const successMsg = document.getElementById("successMessage");

  form.reset();
  successMsg.style.display = "block";

  setTimeout(() => {
    successMsg.style.display = "none";
  }, 4000);
}

// BACK TO TOP BUTTON
const backToTopBtn = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 400) {
    backToTopBtn.style.display = "flex";
  } else {
    backToTopBtn.style.display = "none";
  }
});

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

function animateOnScroll(selector, options = {}) {
  gsap.from(selector, {
    opacity: 0,
    y: 50,
    duration: 1,
    ease: "power3.out",
    stagger: 0.15,
    scrollTrigger: {
      trigger: selector,
      start: "top 80%",
    },
    ...options
  });
}
gsap.from(".hero-text > *", {
  opacity: 0,
  y: 60,
  duration: 1,
  stagger: 0.2,
  ease: "power3.out"
});

animateOnScroll(".attachment-box");

animateOnScroll(".stat-card", {
  y: 40,
  stagger: 0.2
});
animateOnScroll(".about-card");

gsap.from(".quotes-box", {
  opacity: 0,
  scale: 0.95,
  duration: 1,
  scrollTrigger: {
    trigger: ".quotes-box",
    start: "top 80%",
  }
});
animateOnScroll(".gallery-item", {
  scale: 0.9
});
gsap.from("footer", {
  opacity: 0,
  y: 40,
  duration: 1,
  scrollTrigger: {
    trigger: "footer",
    start: "top 90%",
  }
});
