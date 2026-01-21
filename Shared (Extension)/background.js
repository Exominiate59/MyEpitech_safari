const api = (typeof browser !== "undefined") ? browser : chrome;

api.tabs.onUpdated.addListener(function (tabId, changeInfo, tab) {
    if (changeInfo.url) {
        console.log("[MyEpitechExt] %s intercepted, send refresh message", changeInfo.url);
        api.tabs.sendMessage(tabId, {
            message: "refresh",
            url: changeInfo.url,
        });
    }
});
