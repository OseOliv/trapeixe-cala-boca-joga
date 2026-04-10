const episodioList = document.getElementById('episodioList');
const iframe = document.getElementById('episodioFrame');
const descricaoContainer = document.getElementById('descricao');
const descricaoTexto = document.getElementById('descricaoTexto');
const episodioTitle = document.getElementById('episodioTitle');

function getEmbedUrl(url) {
    if (url.includes('youtube.com/watch')) {
        const videoId = new URL(url).searchParams.get('v');
        return `https://www.youtube.com/embed/${videoId}`;
    }
    if (url.includes('youtu.be/')) {
        const videoId = url.split('youtu.be/')[1].split('?')[0];
        return `https://www.youtube.com/embed/${videoId}`;
    }
    if (url.includes('drive.google.com')) {
        return url;
    }
    return url;
}

episodios.forEach((episodio, index) => {
    const item = document.createElement('div');
    item.className = 'episodio-item';
    item.innerHTML = `
        <h3>${episodio.title}</h3>
        <p>${episodio.description}</p>
    `;
    item.addEventListener('click', () => loadEpisodio(index));
    episodioList.appendChild(item);
});

function loadEpisodio(index) {
    const ep = episodios[index];
    
    document.querySelectorAll('.episodio-item').forEach((item, i) => {
        item.classList.toggle('active', i === index);
    });
    
    iframe.src = getEmbedUrl(ep.url);
    descricaoTexto.textContent = ep.description;
    descricaoContainer.classList.add('visible');
    
    episodioTitle.innerHTML = `<h2>${ep.title}</h2>`;
    episodioTitle.classList.add('visible');
}