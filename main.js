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

// TRANSLATIONS
const t = {
  EN: {
    badge: "Discover Your Emotional Pattern",
    h1: ["Discover Your", "Attachment", "Style"],
    p: "Your emotional patterns shape your relationships.",
    btn: "Learn the Styles"
  },
  AR: {
    badge: "اكتشف نمطك العاطفي",
    h1: ["اكتشف", "نمط التعلّق", "الخاص بك"],
    p: "أنماطك العاطفية تشكّل علاقاتك.",
    btn: "تعرّف على الأنماط"
  }
};

// LANGUAGE SWITCH
document.querySelectorAll(".lang").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".lang").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const lang = btn.textContent;
    document.body.dir = lang === "AR" ? "rtl" : "ltr";

    document.querySelector(".badge").textContent = t[lang].badge;
    document.querySelectorAll("h1 span").forEach((s, i) => {
      s.textContent = t[lang].h1[i];
    });
    document.querySelector(".hero-text p").textContent = t[lang].p;
    document.querySelector(".hero-btn").childNodes[0].textContent = t[lang].btn;
  });
});

// // LOGIN MODAL
// let loginModal = document.getElementById("loginModal");
// let loginBtn = document.querySelector(".login-btn"); // <-- use querySelector for the class
// let loginForm = document.getElementById("loginForm");
// let errorMsg = document.getElementById("loginError");

// // open modal
// loginBtn.addEventListener("click", () => {
//   loginModal.classList.add("active");
// });
// document.querySelectorAll(".demo-avatar").forEach(avatar => {
//   avatar.addEventListener("click", () => {
//     const username = avatar.dataset.user;
//     const password = avatar.dataset.pass;

//     document.getElementById("username").value = username;
//     document.getElementById("password").value = password;

//     // Trigger login form submission
//     loginForm.dispatchEvent(new Event("submit"));
//   });
// });

const buttons = document.querySelectorAll('.attachment-toggle');

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const moreText = button.previousElementSibling;
    if (moreText.style.display === 'block') {
      moreText.style.display = 'none';
      button.textContent = 'Read More';
    } else {
      moreText.style.display = 'block';
      button.textContent = 'Read Less';
    }
  });
});


const attachmentStats = [
  {
    percent: "50%",
    text: "Have secure attachment",
    class: "stat-secure"
  },
  {
    percent: "20%",
    text: "Anxious attachment",
    class: "stat-anxious"
  },
  {
    percent: "25%",
    text: "Avoidant attachment",
    class: "stat-avoidant"
  },
  {
    percent: "5%",
    text: "Disorganized attachment",
    class: "stat-disorganized"
  }
];

const statsWrapper = document.getElementById("patternsStats");

attachmentStats.forEach(item => {
  const card = document.createElement("div");
  card.className = "stat-card";

  card.innerHTML = `
    <div class="stat-percent ${item.class}">${item.percent}</div>
    <div class="stat-text ${item.class}">${item.text}</div>
  `;

  statsWrapper.appendChild(card);
});

const aboutContent = [
  {
    type: "image",
    img: "assets/magnet.png",
    alt: "Attachment magnet illustration"
  },
  {
    type: "text",
    tag: "Relationships",
    tagClass: "",
    title: "What Are Attachment Styles?",
    text: [
      "The way we connect with others is shaped by our emotional patterns.",
      "Attachment styles are patterns of how we relate to people in relationships. They affect trust, communication, and emotional closeness.",
      "Everyone has one style, and understanding it helps build healthier relationships."
    ]
  },
  {
    type: "text",
    tag: "Development",
    tagClass: "peach",
    title: "How They Are Formed",
    text: [
      "Our earliest relationships shape how we connect later in life.",
      "The good news? While attachment styles are formed early, they're not set in stone.",
      "With awareness and effort, you can develop more secure attachment patterns at any age."
    ]
  },
  {
    type: "image",
    img: "assets/timeline.png",
    alt: "Attachment development illustration"
  }
];

const aboutGrid = document.getElementById("aboutGrid");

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


const quotes = [
  "The way we attach to others begins in our first relationship.",
  "Understanding your attachment style is the first step to healing.",
  "Your past patterns don't have to define your future relationships."
];

let currentQuote = 0;

const quoteText = document.getElementById("quoteText");
const quoteDots = document.getElementById("quoteDots");

// Create dots
quotes.forEach((_, index) => {
  const dot = document.createElement("div");
  dot.className = "quote-dot";
  if (index === 0) dot.classList.add("active");

  dot.addEventListener("click", () => {
    currentQuote = index;
    updateQuote();
  });

  quoteDots.appendChild(dot);
});

const dots = document.querySelectorAll(".quote-dot");

function updateQuote() {
  quoteText.textContent = `"${quotes[currentQuote]}"`;

  dots.forEach(dot => dot.classList.remove("active"));
  dots[currentQuote].classList.add("active");
}

// Initial load
updateQuote();

function validateForm() {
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
    nameError.textContent = "Please enter your name";
    isValid = false;
  }

  if (email === "") {
    emailError.textContent = "Please enter your email";
    isValid = false;
  } else if (!/\S+@\S+\.\S+/.test(email)) {
    emailError.textContent = "Please enter a valid email";
    isValid = false;
  }

  if (message === "") {
    messageError.textContent = "Please enter your message";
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

