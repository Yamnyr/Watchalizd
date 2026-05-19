// Service pour gérer la surveillance de l'URL et la récupération des épisodes
const urlMonitorService = {
    previousUrl: '',
    urlCheckInterval: null,

    // Démarre la surveillance de l'URL
    startUrlMonitoring() {
        console.log("Starting URL monitoring");
        this.checkUrl();

        // Vérifie l'URL toutes les 500ms
        this.urlCheckInterval = setInterval(() => this.checkUrl(), 500);
    },

    getSeasonCount() {
        const seasonContainer = document.querySelector('div[style*="margin-top:16px;margin-bottom:16px;display:flex;align-items:center"]');
        if (seasonContainer) {
            const seasonLinks = seasonContainer.querySelectorAll('a.common-hover-link');
            return seasonLinks.length;
        }
        return 0;
    },

    getEpisodeCount() {
        const elements = document.querySelectorAll('.col-md-8.col-12 a[href*="/episode/"]');
        return elements.length;
    },

    checkUrl() {
        const currentUrl = window.location.href;
        if (currentUrl !== this.previousUrl) {
            console.log("URL changed:", currentUrl);
            this.previousUrl = currentUrl;

            if (this.isValidShowUrl(currentUrl)) {
                console.log("Valid show URL detected, starting extraction");
                this.extractEpisodesData();
            }
        }
    },

    isValidShowUrl(url) {
        const showPattern = /^https:\/\/www\.serializd\.com\/show\/[^\/]+-\d+\/season\/\d+\/\d+$/;
        return showPattern.test(url);
    },

    extractEpisodesData() {
        const checkElements = () => {
            const elements = document.querySelectorAll('.col-md-8.col-12');

            if (elements.length > 0) {
                console.log(`Found ${elements.length} episode containers`);
                const episodesData = [];

                elements.forEach((element) => {
                    const episodeLink = element.querySelector('a[href*="/episode/"]');
                    console.log(episodeLink)
                    if (!episodeLink) return;

                    const url = episodeLink.getAttribute('href');
                    const showMatch = url.match(/\/show\/([^/]+)-(\d+)\/season\/(\d+)\/(\d+)\/episode\/(\d+)/);

                    if (showMatch) {
                        const extractedData = {
                            showName: showMatch[1],
                            tmdbId: showMatch[2],
                            seasonId: showMatch[3],
                            seasonNumber: showMatch[4],
                            episode: showMatch[5],
                            url: url
                        };
                        episodesData.push(extractedData);
                    }
                });

                if (episodesData.length > 0) {
                    console.log("Extracted episodes data:", episodesData);
                }
            } else {
                // Si aucun élément n'est trouvé, vérifie à nouveau après 500ms
                setTimeout(checkElements, 500);
            }
        };

        checkElements();
    },
};
