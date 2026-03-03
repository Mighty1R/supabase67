export function renderLiveStreams(liveStreams) {
    const container = document.getElementById("streamsGrid");
    if (!container) return;
    container.innerHTML = liveStreams.map(s => `
        <div class="stream-card">
            <div class="stream-thumb"><img src="${s.thumbnail}" alt="${s.title}">
                <div class="stream-badges">
                    <span class="badge live-badge">● LIVE</span>
                    <span class="badge">👁️ ${s.viewers}</span>
                </div>
            </div>
            <div class="stream-content">
                <span class="badge game-badge">${s.game}</span>
                <span class="badge">${s.category}</span>
                <h3>${s.title}</h3>
                <div>👥 ${s.streamer} • ${s.language}</div>
            </div>
        </div>`).join("");
}