document.addEventListener('DOMContentLoaded', function () {
    const urlParams = new URLSearchParams(window.location.search);
    const tmdbId = urlParams.get('tmdbId');
    const seasonId = urlParams.get('seasonId');
    const episodeId = urlParams.get('episodeId');
    const seasonNumber = urlParams.get('seasonNumber');
    const totalSeasons = parseInt(urlParams.get('totalSeasons'));
    const totalEpisodes = parseInt(urlParams.get('totalEpisodes'));

    if (tmdbId && seasonId && episodeId) {
        const iframe = document.getElementById('vidSrcPlayer');
        const playerControls = document.getElementById('playerControls');
        const btnGroup = playerControls.querySelector('.btn-group');

        const players = [
            {
                name: 'Lecteur 1',
                url: `https://vidsrc.cc/v3/embed/tv/${tmdbId}/${seasonNumber}/${episodeId}`,
                disabled: false
            },
            {
                name: 'Lecteur 2',
                url: `https://vidlink.pro/tv/${tmdbId}/${seasonNumber}/${episodeId}?primaryColor=0d9488&secondaryColor=0d9488&iconColor=ffffff&icons=default&player=default&title=true&poster=true&autoplay=false&nextbutton=false&sub_label=french`,
                disabled: false
            },
            {
                name: 'Lecteur 3',
                url: `https://streamr.pages.dev/?modal=${tmdbId}&type=tv&season=${seasonNumber}&episode=${episodeId}`,
                disabled: false
            },
            {
                name: 'Lecteur 4',
                url: `https://www.kaitovault.com/watch/tv/${tmdbId}/${seasonNumber}/${episodeId}`,
                disabled: false
            },
            // {
            //     name: 'Lecteur 5',
            //     url: `https://www.m-zone.org/watch/tv/${tmdbId}/${seasonNumber}/${episodeId}`,
            //     disabled: false
            // },
            {
                name: 'Lecteur 5',
                url: `https://vidfast.me/tv/${tmdbId}/${seasonNumber}/${episodeId}?autoPlay=false&theme=0D9488`,
                disabled: false
            },
            // {
            //     name: 'Lecteur 7',
            //     url: `https://moviepire.org/watch/tv/${tmdbId}/${seasonNumber}/${episodeId}`,
            //     disabled: false
            // }
        ];

        // Existing player initialization code...
        const firstActivePlayer = players.find(player => !player.disabled);
        if (firstActivePlayer) {
            iframe.src = firstActivePlayer.url;
            iframe.allowFullscreen = true;
            iframe.referrerPolicy = "origin";
        } else {
            document.body.innerHTML = '<p>Erreur: Aucun lecteur disponible.</p>';
            return;
        }

        let activeButton = null;

        // Existing player button creation code...
        players.forEach((player) => {
            const button = document.createElement('button');
            button.textContent = player.name;
            button.disabled = player.disabled;

            if (!player.disabled && !activeButton) {
                button.classList.add('active');
                activeButton = button;
            }

            if (!player.disabled) {
                button.onclick = () => {
                    if (activeButton) {
                        activeButton.classList.remove('active');
                    }
                    button.classList.add('active');
                    activeButton = button;

                    iframe.src = player.url;
                };
            } else {
                button.style.backgroundColor = '#777';
                button.style.cursor = 'not-allowed';
            }

            btnGroup.appendChild(button);
        });

        // Create episode navigation buttons
        const episodeNavContainer = playerControls.querySelector('.episode-nav');
        episodeNavContainer.className = 'btn-group episode-nav';
        episodeNavContainer.style.marginTop = '10px';

        const prevButton = document.createElement('button');
        prevButton.textContent = '← Episode précédent';
        prevButton.className = 'nav-button prev-episode';

        // Next Episode Button
        const nextButton = document.createElement('button');
        nextButton.textContent = 'Episode suivant →';
        nextButton.className = 'nav-button next-episode';

        // Navigation logic
        function navigateEpisode(direction) {
            let newEpisodeNumber = parseInt(episodeId);
            let newSeasonNumber = parseInt(seasonNumber);

            if (direction === 'next') {
                newEpisodeNumber++;
                // If we've reached the last episode of the season
                if (newEpisodeNumber > totalEpisodes) {
                    // Move to next season
                    if (newSeasonNumber < totalSeasons) {
                        newSeasonNumber++;
                        newEpisodeNumber = 1;
                    } else {
                        // No more seasons/episodes
                        return;
                    }
                }
            } else if (direction === 'prev') {
                newEpisodeNumber--;
                // If we've gone before the first episode of the season
                if (newEpisodeNumber < 1) {
                    // Move to previous season
                    if (newSeasonNumber > 1) {
                        newSeasonNumber--;
                        newEpisodeNumber = totalEpisodes;
                    } else {
                        // No more seasons/episodes
                        return;
                    }
                }
            }

            // Construct new URL with updated parameters
            const newUrl = new URL(window.location.href);
            newUrl.searchParams.set('seasonNumber', newSeasonNumber);
            newUrl.searchParams.set('episodeId', newEpisodeNumber);

            // Reload page with new parameters
            window.location.href = newUrl.toString();
        }

        // Add event listeners
        prevButton.addEventListener('click', () => navigateEpisode('prev'));
        nextButton.addEventListener('click', () => navigateEpisode('next'));

        // Manage button states
        if (parseInt(episodeId) === 1 && parseInt(seasonNumber) === 1) {
            prevButton.disabled = true;
        }
        if (parseInt(episodeId) === totalEpisodes && parseInt(seasonNumber) === totalSeasons) {
            nextButton.disabled = true;
        }

        // Append episode navigation buttons to container
        episodeNavContainer.appendChild(prevButton);
        episodeNavContainer.appendChild(nextButton);

        // Add to document under player controls
        playerControls.appendChild(episodeNavContainer);
    } else {
        document.body.innerHTML = '<p>Erreur: Paramètres manquants.</p>';
    }
});