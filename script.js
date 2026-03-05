const apiKey = "30cd300f";

window.onload = function () {
    loadTrending();
    loadFavorites();
};

async function searchMovies() {
    const query = document.getElementById("searchInput").value;
    const year = document.getElementById("yearInput").value;

    let url = `https://www.omdbapi.com/?s=${query}&apikey=${apiKey}`;

    if (year) {
        url += `&y=${year}`;
    }

    const response = await fetch(url);
    const data = await response.json();

    const resultsDiv = document.getElementById("searchResults");
    resultsDiv.innerHTML = "";

    if (data.Response === "False") {
        resultsDiv.innerHTML = "No movies found";
        return;
    }

    data.Search.forEach(movie => {
        createMovieCard(movie, resultsDiv);
    });
}

function createMovieCard(movie, container) {
    const card = document.createElement("div");
    card.className = "movie-card";

    card.innerHTML = `
        <img src="${movie.Poster !== "N/A" ? movie.Poster : ""}">
        <h4>${movie.Title}</h4>
        <p>${movie.Year}</p>
        <button onclick='addToFavorites(${JSON.stringify(movie)})'>❤️ Add</button>
    `;

    container.appendChild(card);
}

function loadTrending() {
    const trendingList = ["Inception", "Interstellar", "Avengers", "Bahubali"];

    const trendingDiv = document.getElementById("trendingMovies");

    trendingList.forEach(async title => {
        const response = await fetch(`https://www.omdbapi.com/?t=${title}&apikey=${apiKey}`);
        const data = await response.json();
        createMovieCard(data, trendingDiv);
    });
}

function addToFavorites(movie) {
    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    if (!favorites.some(fav => fav.imdbID === movie.imdbID)) {
        favorites.push(movie);
        localStorage.setItem("favorites", JSON.stringify(favorites));
        loadFavorites();
    }
}

function loadFavorites() {
    const favDiv = document.getElementById("favorites");
    favDiv.innerHTML = "";

    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    favorites.forEach(movie => {
        createMovieCard(movie, favDiv);
    });
}

function toggleMode() {
    document.body.classList.toggle("light-mode");
}