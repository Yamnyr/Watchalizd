function applyCssModifications() {
    if (document.querySelector('.iframe-container')) return;

    const mainSection = document.querySelector('.col-md-9');
    if (!mainSection) return;

    const match = window.location.href.match(/\/show\/[^\/]+-(\d+)\/season\/(\d+)\/(\d+)\/episode\/(\d+)/);
    if (!match) return;

    const tmdbId = match[1];
    const seasonId = match[2];
    const seasonNumber = match[3];
    const episodeNumber = match[4];

    const iframeContainer = document.createElement('div');
    iframeContainer.className = 'iframe-container';

    const iframe = document.createElement('iframe');
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = "origin";

    const players = [
        { name: 'Lecteur 1', url: `https://vidsrc.cc/v3/embed/tv/${tmdbId}/${seasonNumber}/${episodeNumber}` },
        { name: 'Lecteur 2', url: `https://vidlink.pro/tv/${tmdbId}/${seasonNumber}/${episodeNumber}?primaryColor=0d9488&secondaryColor=0d9488&iconColor=ffffff&icons=default&player=default&title=true&poster=true&autoplay=false&nextbutton=false&sub_label=french` },
        // { name: 'Lecteur 3', url: `https://streamr.pages.dev/?modal=${tmdbId}&type=tv&season=${seasonNumber}&episode=${episodeNumber}` },
        // { name: 'Lecteur 4', url: `https://www.kaitovault.com/watch/tv/${tmdbId}/${seasonNumber}/${episodeNumber}` },
        // { name: 'Lecteur 5', url: `https://www.m-zone.org/watch/tv/${tmdbId}/${seasonNumber}/${episodeNumber}` },
        { name: 'Lecteur 3', url: `https://vidfast.me/tv/${tmdbId}/${seasonNumber}/${episodeNumber}?autoPlay=false&theme=0D9488` },
        // { name: 'Lecteur 7', url: `https://moviepire.org/watch/tv/${tmdbId}/${seasonNumber}/${episodeNumber}` }
    ];

    iframe.src = players[0].url;

    const btnGroup = document.createElement('div');
    btnGroup.className = 'btn-group';

    let activeButton = null;

    players.forEach((player, index) => {
        const button = document.createElement('button');
        button.textContent = player.name;

        if (index === 0) {
            button.classList.add('active');
            activeButton = button;
        }

        button.onclick = () => {
            if (activeButton) {
                activeButton.classList.remove('active');
            }
            button.classList.add('active');
            activeButton = button;

            iframe.src = player.url;
        };

        btnGroup.appendChild(button);
    });

    const controls = document.createElement('div');
    controls.className = 'iframe-controls';

    const btnPlayerPage = document.createElement('button');
    btnPlayerPage.textContent = 'Player Page';
    btnPlayerPage.className = 'btn-player-page';
    btnPlayerPage.onclick = () => {
        // Fetch values for navigation or use defaults
        const totalSeasons = 10;
        const totalEpisodes = 24;
        window.open(chrome.runtime.getURL(`playerPage/player.html?tmdbId=${tmdbId}&seasonId=${seasonId}&seasonNumber=${seasonNumber}&episodeId=${episodeNumber}&totalSeasons=${totalSeasons}&totalEpisodes=${totalEpisodes}`), '_blank');
    };

    controls.appendChild(btnGroup);
    controls.appendChild(btnPlayerPage);

    iframeContainer.appendChild(iframe);
    iframeContainer.appendChild(controls);

    mainSection.insertBefore(iframeContainer, mainSection.firstChild);
}

let lastUrl = '';
function checkEpisodePage() {
    const currentUrl = window.location.href;
    if (currentUrl === lastUrl) return;
    lastUrl = currentUrl;

    const match = currentUrl.match(/\/show\/[^\/]+-(\d+)\/season\/(\d+)\/(\d+)\/episode\/(\d+)/);
    if (match) {
        injectCss();
        // Remove existing to refresh with correct episode numbers upon route transitions
        const existing = document.querySelector('.iframe-container');
        if (existing) {
            existing.remove();
        }
        // Give Next.js DOM a brief moment to finish updating before rendering
        setTimeout(applyCssModifications, 300);
    } else {
        const existing = document.querySelector('.iframe-container');
        if (existing) {
            existing.remove();
        }
    }
}

chrome.storage.sync.get(['serializd'], function (items) {
    if (items.serializd !== false) {
        setInterval(checkEpisodePage, 500);
        checkEpisodePage();
    }
});
