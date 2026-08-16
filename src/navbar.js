 const navbars = document.querySelectorAll("nav");

  navbars.forEach((nav) => {
    const openBtn = nav.querySelector(".sideopen");
    const closeBtn = nav.querySelector(".sidebarclose");
    const menu = nav.querySelector(".menu");

    if (openBtn && closeBtn && menu) {
      openBtn.addEventListener("click", () => {
        nav.classList.add("hello"); 
      });

      closeBtn.addEventListener("click", () => {
        nav.classList.remove("hello");
      });
      document.addEventListener("click", (e) => {
        if (
          nav.classList.contains("hello") &&
          !menu.contains(e.target) &&
          !openBtn.contains(e.target)
        ) {
          nav.classList.remove("hello");
        }
      });
    }
  });