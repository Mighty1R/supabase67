import { initMobileMenu } from "./components/menu.js";
import { initHeroCarousel } from "./components/hero.js";
import { renderTeams } from "./components/teams.js";
import { renderNews } from "./components/news.js";
import { renderTournaments } from "./components/tournaments.js";
import { renderLiveStreams } from "./components/streams.js";

document.addEventListener("DOMContentLoaded", () => {
    initMobileMenu();
    initHeroCarousel(featuredStreams);

    fetch('/api/liveStreams').then(res => res.json()).then(data => renderLiveStreams(data))

    fetch('/api/topTeams').then(response => response.json()).then(data => renderTeams(data));

    fetch('/api/tournaments').then(response => response.json()).then(data => renderTournaments(data));

    fetch('/api/news').then(response => response.json()).then(data => {
        const newsArticles = data;
        const highlights = data.highlights;
        renderNews(newsArticles, highlights);
    });
});