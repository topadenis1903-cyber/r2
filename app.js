const results = document.getElementById("results");
const player = document.getElementById("player");
const playerTitle = document.getElementById("playerTitle");

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

const fullscreenBtn = document.getElementById("fullscreenBtn");

const API =
    "https://api.tvmaze.com/search/shows?q=";

async function searchShows(query) {

    results.innerHTML = "<h2>Загрузка...</h2>";

    const response =
        await fetch(API + query);

    const data =
        await response.json();

    results.innerHTML = "";

    data.forEach(item => {

        const show = item.show;

        const card =
            document.createElement("div");

        card.className = "card";

        card.innerHTML = `
            <img src="${
                show.image
                ? show.image.medium
                : 'https://via.placeholder.com/300x450'
            }">

            <div class="card-content">

                <div class="card-title">
                    ${show.name}
                </div>

            </div>
        `;

        card.addEventListener("click", () => {

            openPlayer(show);

        });

        results.appendChild(card);

    });

}

function openPlayer(show) {

    playerTitle.innerText =
        show.name;

    const search =
        encodeURIComponent(show.name);

    player.src =
        `https://reyohoho.github.io/reyohoho/#/search/${search}`;

    window.scrollTo({
        top: document.body.scrollHeight,
        behavior: "smooth"
    });

    saveHistory(show);

}

function saveHistory(show) {

    let history =
        JSON.parse(
            localStorage.getItem("history")
        ) || [];

    history.unshift(show);

    history =
        history.slice(0, 20);

    localStorage.setItem(
        "history",
        JSON.stringify(history)
    );

}

searchBtn.addEventListener("click", () => {

    const value =
        searchInput.value.trim();

    if(value.length > 1) {

        searchShows(value);

    }

});

searchInput.addEventListener("keydown", e => {

    if(e.key === "Enter") {

        searchBtn.click();

    }

});

fullscreenBtn.addEventListener("click", () => {

    if(player.requestFullscreen) {

        player.requestFullscreen();

    }

});

searchShows("breaking bad");