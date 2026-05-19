document.addEventListener('DOMContentLoaded', function() {
    let originalSerializd;

    chrome.storage.sync.get(['serializd'], function(items) {
        originalSerializd = items.serializd !== false;

        document.getElementById('serializd').checked = originalSerializd;
    });

    document.getElementById('save').addEventListener('click', function() {
        let newSerializd = document.getElementById('serializd').checked;

        chrome.storage.sync.set({
            serializd: newSerializd,
        }, function() {
            console.log('Settings saved');

            chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
                let activeTab = tabs[0];
                if (activeTab) {
                    let url = activeTab.url;
                        if (url.includes('serializd.com') && newSerializd !== originalSerializd) {
                        chrome.tabs.reload(activeTab.id);
                    }
                }
                window.close();
            });
        });
    });
});