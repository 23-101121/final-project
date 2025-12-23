 let loginForm = document.getElementById("loginForm");
    let errorMsg = document.getElementById("loginError");

    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const username = document.getElementById("username").value;
      const password = document.getElementById("password").value;

      errorMsg.classList.add("hidden");

      if (
        (username === "male" && password === "male123") ||
        (username === "female" && password === "female123")
      ) {
        sessionStorage.setItem("user", username);
        window.location.href = "index.html";
      } else {
        errorMsg.classList.remove("hidden");
      }
    });

    document.querySelectorAll(".demo-avatar").forEach(avatar => {
      avatar.addEventListener("click", () => {
        document.getElementById("username").value = avatar.dataset.user;
        document.getElementById("password").value = avatar.dataset.pass;
        loginForm.requestSubmit();
      });
    });