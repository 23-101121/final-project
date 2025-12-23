const galleryData = [
  {
    title: "Secure Attachment",
    description: "Trust and emotional balance",
    image: "assets/cf064f3ef9d301601d987e15cef81082.jpg"
  },
  {
    title: "Anxious Attachment",
    description: "Fear of abandonment",
    image: "assets/c2c731a5b27367d4e7b8d507b2c1de7d.jpg"
  },
  {
    title: "Avoidant Attachment",
    description: "Emotional distance",
    image: "assets/1eabe5fc38bfab6021d8ce08a2c3e4bf.jpg"
  },
  {
    title: "Healing Connection",
    description: "Growth and understanding",
    image: "assets/63629bb1755209c57a57ca12798b8cf2.jpg"
  },
  {
    title: "Emotional Safety",
    description: "Feeling seen and supported",
    image: "assets/Image (Gallery 4).png"
  },
  {
    title: "Healthy Boundaries",
    description: "Closeness with independence",
    image: "assets/804e4335b4371e98dd3225de846060c8.jpg"
  },
  {
    title: "Trust Building",
    description: "Connection over time",
    image: "assets/5877f9091170c97edc06c6caecd62adc.jpg"
  },
  {
    title: "Emotional Awareness",
    description: "Understanding feelings",
    image: "assets/f90a3495401b662219d4733b2663081b.jpg"
  },
  {
    title: "Shared Moments",
    description: "Human connection",
    image: "assets/8bf9eeafef5163b16eb2771cc907f071.jpg"
  }
];

const gallery = document.getElementById("gallery");

galleryData.forEach(item => {
  const card = document.createElement("div");
  card.className = "gallery-card22";

  card.innerHTML = `
    <img src="${item.image}" alt="${item.title}">
    <div class="caption22">
      <h3>${item.title}</h3>
      <p>${item.description}</p>
    </div>
  `;

  gallery.appendChild(card);
});
