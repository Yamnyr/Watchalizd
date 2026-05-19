// console.log("Script starting...");

function init() {
    // console.log("Init function called");

    if (!chrome || !chrome.storage) {
        console.error("Chrome storage API not available");
        return;
    }

    chrome.storage.sync.get(['serializd'], function (items) {
        // console.log("Chrome storage items:", items);

        if (items.serializd !== false) {
            // console.log("Starting URL monitoring");
            urlMonitorService.startUrlMonitoring();
        } else {
            // console.log("Serializd monitoring is disabled");
        }
    });
}

// Démarrage
// console.log("Calling init function");
init();