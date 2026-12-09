const main_tabs = document.querySelectorAll(".main-tab");
const bar = document.querySelector(".tab-bar");
const menu = document.getElementById("menu");
const sidebar = document.querySelector(".right_sidebar");
const close = document.querySelector(".menu_close");
const like_buttons = document.querySelectorAll(".like");
const bookmark_buttons = document.querySelectorAll(".bookmark");

for (let i = 0; i < main_tabs.length; i++) {
    main_tabs[i].addEventListener("click", () => {
        for (let j = 0; j < main_tabs.length; j++) {
            if (main_tabs[j].classList.contains("text-white")) {
                main_tabs[j].classList.remove("text-white");
                main_tabs[j].classList.add("text-gray-400");
            }
        }
        main_tabs[i].classList.remove("text-gray-400");
        main_tabs[i].classList.add("text-white");
    });
}

main_tabs[0].addEventListener("click", () => {
    bar.style.transform = "translateX(0%)";
});
main_tabs[1].addEventListener("click", () => {
    bar.style.transform = "translateX(100%)";
});
main_tabs[2].addEventListener("click", () => {
    bar.style.transform = "translateX(200%)";
});
main_tabs[3].addEventListener("click", () => {
    bar.style.transform = "translateX(300%)";
});

menu.addEventListener("click", () => {
    sidebar.classList.remove("hidden");
    setTimeout(() => {
        sidebar.classList.remove("right-[-100%]");
    }, 0);
});

close.addEventListener("click", () => {
    sidebar.classList.add("right-[-100%]");
    setTimeout(() => {
        sidebar.classList.add("hidden");
    }, 300);
});

like_buttons.forEach((e, i) => {
    e.addEventListener("click", () => {
        document
            .querySelector(`.post${i + 1} .like .outlined`)
            .classList.toggle("hidden");
        document
            .querySelector(`.post${i + 1} .like .filled`)
            .classList.toggle("hidden");
        if (e.style.fill === "rgb(255, 100, 103)") {
            e.style.fill = "";
        } else {
            e.style.fill = "#ff6467ff";
        }
    });
});

bookmark_buttons.forEach((e, i) => {
    e.addEventListener("click", () => {
        document
            .querySelector(`.post${i + 1} .bookmark .outlined`)
            .classList.toggle("hidden");
        document
            .querySelector(`.post${i + 1} .bookmark .filled`)
            .classList.toggle("hidden");
        if (e.style.fill === "rgb(255, 255, 255)") {
            e.style.fill = "";
        } else {
            e.style.fill = "#ffffff";
        }
    });
});
