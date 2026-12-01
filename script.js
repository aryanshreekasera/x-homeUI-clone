/*const main_tabs = document.querySelectorAll(".main-tab");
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

let bar_positions = [
    "translate-x-[0%]",
    "translate-x-full",
    "translate-x-[200%]",
    "translate-x-[300%]"
];
main_tabs[0].addEventListener("click", () => {
    bar_positions.forEach(e => {
        if(bar.classList.contains(e)){
            bar.classList.remove(e);
        }
    });
    bar.classList.add("translate-x-[0%]");
});
main_tabs[1].addEventListener("click", () => {
    bar_positions.forEach(e => {
        if(bar.classList.contains(e)){
            bar.classList.remove(e);
        }
    });
    bar.classList.add("translate-x-full");
});
main_tabs[2].addEventListener("click", () => {
    bar_positions.forEach(e => {
        if(bar.classList.contains(e)){
            bar.classList.remove(e);
        }
    });
    bar.classList.add("translate-x-[200%]");
});
main_tabs[3].addEventListener("click", () => {
    bar_positions.forEach(e => {
        if(bar.classList.contains(e)){
            bar.classList.remove(e);
        }
    });
    bar.classList.add("translate-x-[300%]");
});
*/
const main_tabs = document.querySelectorAll(".main-tab");
const bar = document.querySelector(".tab-bar");

const bar_positions = [
    "translate-x-[0%]",
    "translate-x-full",
    "translate-x-[200%]",
    "translate-x-[300%]"
];

main_tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => {
        main_tabs.forEach((t, j) => {
            t.classList.toggle("text-white", i === j);
            t.classList.toggle("text-gray-400", i !== j);
        });

        bar.classList.remove(...bar_positions);
        bar.classList.add(bar_positions[i]);
    });
});