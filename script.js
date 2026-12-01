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
