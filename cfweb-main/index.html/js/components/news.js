export function renderNews(newsArticles, highlights) {
    const articles = document.getElementById("newsArticles");
    if (articles) articles.innerHTML = newsArticles.map((a, i) => `
        <div class="news-article ${i===0?"featured":""}">
            <img src="${a.thumbnail}" alt="${a.title}">
            <h3>${a.title}</h3>
            <p>${a.excerpt}</p>
        </div>`).join("");

    const highlightsContainer = document.getElementById("highlightsList");
    if (highlightsContainer) highlightsContainer.innerHTML = highlights.map(h => `
        <div class="highlight-card">
            <img src="${h.thumbnail}" alt="${h.title}">
            <h4>${h.title}</h4>
            <span>${h.player} • ${h.team}</span>
        </div>`).join("");
}