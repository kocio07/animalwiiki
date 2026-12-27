const tabsData = {
    pop: {
        title: "Pop culture and art",
        text: "cos tam pozniej dam no idopieca 67676767 (placeholder)"
    },
    myth: {
        title: "Mythology and beliefs",
        text: "cos tam pozniej dam no idopieca 67676767 (placeholder)"
    },
    games: {
        title: "Games and entertainment",
        text: "cos tam pozniej dam no idopieca 67676767 (placeholder)"
    }
};

const buttons = document.querySelectorAll(".tab-btn");
const panel = document.getElementById("tabcontent");

buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const item = tabsData[btn.dataset.tab];
        if (!item || !panel) return;

        buttons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        panel.innerHTML = `<h3>${item.title}</h3><p>${item.text}</p>`;
    });
});