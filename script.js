const tabsData = {
    pop: {
        title: "Pop culture and art",
        content: `
            <h4>Movies, series and animation</h4>
            <ul>
                <li><a href="https://en.wikipedia.org/wiki/Garfield" target="_blank">Garfield</a></li>
                <li><a href="https://en.wikipedia.org/wiki/Tom_and_Jerry" target="_blank">Tom and Jerry</a></li>
                <li><a href="https://en.wikipedia.org/wiki/Puss_in_Boots_(2011_film)" target="_blank">Puss in Boots</a></li>
            </ul>
            <h4>Anime and manga</h4>
            <ul>
                <li><a href="https://ghibli.fandom.com/wiki/Jiji" target="_blank">Jiji</a></li>
                <li><a href="https://sailormoon.fandom.com/wiki/Luna_(anime)" target="_blank">Luna</a></li>
                <li><a href="https://fairytail.fandom.com/wiki/Happy" target="_blank">Happy</a></li>
            </ul>
            <h4>Art</h4>
            <ul>
                <li><a href="https://fr.wikipedia.org/wiki/Tourn%C3%A9e_du_Chat_noir" target="_blank">Théophile Alexandre Steinlen - Tournée du Chat Noir (1896)</a></li>
                <li><a href="https://www.artchive.com/artwork/the-contented-mascot-louis-wain/" target="_blank">Louis Wain - The Contented Mascot</a></li>
                <li><a href="https://www.artchive.com/artwork/the-king-of-cats-balthus-1935/" target="_blank">Balthus – The King of Cats (1935)</a></li>
            </ul>
        `
    },
    myth: {
        title: "Mythology and beliefs",
        content: `<p>cos tam pozniej dam no idopieca 67676767 (placeholder)</p>`
    },
    games: {
        title: "Games and entertainment",
        content: `<p>cos tam pozniej dam no idopieca 67676767 (placeholder)</p>`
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

        panel.innerHTML = `<h3>${item.title}</h3>${item.content}`;
    });
});