const main_tabs = document.querySelectorAll(".main-tab");
const bar = document.querySelector(".tab-bar");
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
