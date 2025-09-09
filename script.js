const searchBtn = document.getElementById('searchBtn');
const searchInput = document.getElementById('search');
const musicContainer = document.getElementById('musicContainer');

searchBtn.addEventListener('click', () => {
    const query = searchInput.value.trim();
    if (query) {
        fetchMusic(query);
    }
});

function fetchMusic(query) {
    const script = document.createElement('script');
    const callbackName = 'displayMusic';
    script.src = `https://api.deezer.com/search?q=${encodeURIComponent(query)}&output=jsonp&callback=${callbackName}`;
    document.body.appendChild(script);
}

// Cette fonction sera appelée par Deezer JSONP
function displayMusic(response) {
    musicContainer.innerHTML = '';
    response.data.forEach(track => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${track.album.cover_medium}" alt="${track.title}">
            <h3>${track.title}</h3>
            <p>${track.artist.name}</p>
            <audio controls src="${track.preview}"></audio>
        `;
        musicContainer.appendChild(card);
    });
}
