function injectCss() {
    if (document.getElementById('watchalizd-styles')) return;
    const style = document.createElement('style');
    style.id = 'watchalizd-styles';
    style.textContent = `
        @media only screen and (min-width: 1600px) {
            .app-margins {
                margin-right: 18vw !important;
                margin-left: 18vw !important;
            }
        }
        .iframe-container {
            position: relative;
            width: 100%;
        }
        .iframe-container iframe {
            width: 100%;
            height: 480px;
            border: none;
            border-radius: 8px;
            background-color: #000;
        }
        .iframe-controls {
            margin-top: 12px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 10px;
        }
        .iframe-controls .btn-group {
            display: flex;
            gap: 6px;
            flex-wrap: wrap;
        }
        .iframe-controls button {
            border: none;
            border-radius: 4px;
            margin: 0;
            padding: 8px 14px;
            background: #1f2937;
            color: #9ca3af;
            cursor: pointer;
            font-weight: bold;
            transition: all 0.2s ease;
        }
        .iframe-controls button:hover {
            color: #fff;
            background: #374151;
        }
        .btn-group button.active {
            color: #fff !important;
            background-color: #0d9488 !important; /* Premium Serializd Teal Color */
        }
        .btn-player-page {
            background-color: #0d9488 !important;
            color: #fff !important;
        }
        .btn-player-page:hover {
            background-color: #0f766e !important;
        }
    `;
    document.head.appendChild(style);
}
