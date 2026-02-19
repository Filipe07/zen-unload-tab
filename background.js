/**
 * Background script for unloading/loading tabs
 */

// URL of the unloaded page
const UNLOADED_PAGE = browser.runtime.getURL("unloaded.html");

// Ensure shortcut is properly configured on installation
browser.runtime.onInstalled.addListener((details) => {
  if (details.reason === "install" || details.reason === "update") {
    // Get all commands to check if ours is properly configured
    browser.commands.getAll().then((commands) => {
      const ourCommand = commands.find(cmd => cmd.name === "unload-tab");
      
      if (ourCommand) {
        // Check if shortcut is set (not undefined/null)
        if (!ourCommand.shortcut || ourCommand.shortcut === "") {
          // If shortcut is not set, try to update it
          const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
          const shortcut = isMac ? "Command+Shift+S" : "Ctrl+Shift+S";
          
          // Try to update the command shortcut
          if (browser.commands.update) {
            browser.commands.update({
              name: "unload-tab",
              shortcut: shortcut
            }).catch(() => {
              // If update API is not available, the manifest shortcut will be used
            });
          }
        }
      }
    }).catch(() => {
      // If commands API is not fully available, manifest shortcut will be used
    });
  }
});

// Function to save the original URL and title of an unloaded tab
function saveUnloadedTabInfo(tabId, url, title) {
  return browser.storage.local.set({ 
    [`unloaded_${tabId}`]: { url: url, title: title }
  });
}

// Function to get the original URL and title of an unloaded tab
function getUnloadedTabInfo(tabId) {
  return browser.storage.local.get([`unloaded_${tabId}`])
    .then((result) => {
      const info = result[`unloaded_${tabId}`];
      if (info && typeof info === 'object') {
        return info;
      }
      // Compatibility with old version that only saved URL
      if (typeof info === 'string') {
        return { url: info, title: null };
      }
      return null;
    });
}

// Function to get only the URL (compatibility)
function getUnloadedUrl(tabId) {
  return getUnloadedTabInfo(tabId)
    .then((info) => info ? info.url : null);
}

// Function to remove saved information
function removeUnloadedUrl(tabId) {
  return browser.storage.local.remove([`unloaded_${tabId}`]);
}

// Function to reload an unloaded tab
function reloadUnloadedTab(tabId) {
  return getUnloadedTabInfo(tabId)
    .then((info) => {
      if (info && info.url) {
        return browser.tabs.update(tabId, { url: info.url })
          .then(() => {
            return removeUnloadedUrl(tabId);
          });
      } else {
        // If no URL is saved, do a normal reload
        return browser.tabs.reload(tabId);
      }
    });
}

// Listener for when a tab is activated - show unloaded page if necessary
// and try to discard previous tabs that are on the unloaded page
browser.tabs.onActivated.addListener((activeInfo) => {
  // Check if the activated tab is discarded or on the unloaded page
  browser.tabs.get(activeInfo.tabId)
    .then((tab) => {
      // If it's discarded or on the unloaded page, ensure it shows the unloaded page
      if (tab.discarded || tab.url === UNLOADED_PAGE) {
        // Check if we already have the saved information
        getUnloadedTabInfo(tab.id)
          .then((info) => {
            if (info && info.url) {
              // If not already on the unloaded page, show it
              if (tab.url !== UNLOADED_PAGE) {
                browser.tabs.update(tab.id, { url: UNLOADED_PAGE });
              }
            }
          });
      }
      
      // Try to discard the previous tab that was active and is on the unloaded page
      // This helps free memory when we switch tabs
      return browser.tabs.query({ windowId: tab.windowId });
    })
    .then((allTabs) => {
      // Find tabs that are on the unloaded page but not discarded and not active
      const tabsToDiscard = allTabs.filter(t => 
        t.url === UNLOADED_PAGE && 
        !t.discarded && 
        t.id !== activeInfo.tabId &&
        !t.active
      );
      
      // Discard those tabs to free memory
      tabsToDiscard.forEach(tabToDiscard => {
        getUnloadedTabInfo(tabToDiscard.id)
          .then((info) => {
            if (info && info.url) {
              // Wait a bit before discarding to avoid flash
              setTimeout(() => {
                browser.tabs.discard(tabToDiscard.id).catch(() => {
                  // Silently fail if discard is not possible
                });
              }, 200);
            }
          });
      });
    })
    .catch((error) => {
      console.error("Error checking activated tab:", error);
    });
});

// Listener for when a tab is updated - check if it was discarded
browser.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'loading' && tab.discarded) {
    // Tab was discarded, save original URL and title if not already saved
    getUnloadedTabInfo(tabId)
      .then((savedInfo) => {
        if (!savedInfo && tab.url && !tab.url.startsWith('moz-extension://')) {
          saveUnloadedTabInfo(tabId, tab.url, tab.title);
        }
      });
  }
});

// Listener for messages from unloaded.html page
browser.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'getUnloadedUrl') {
    // Legacy support - return URL only
    getUnloadedTabInfo(sender.tab.id)
      .then((info) => {
        sendResponse({ url: info ? info.url : null });
      })
      .catch((error) => {
        console.error("Error getting URL:", error);
        sendResponse({ url: null });
      });
    return true; // Keep channel open for async response
  }
  
  if (message.action === 'getUnloadedTabInfo') {
    // Return both URL and title
    getUnloadedTabInfo(sender.tab.id)
      .then((info) => {
        sendResponse({ 
          url: info ? info.url : null,
          title: info ? info.title : null
        });
      })
      .catch((error) => {
        console.error("Error getting tab info:", error);
        sendResponse({ url: null, title: null });
      });
    return true; // Keep channel open for async response
  }
  
  if (message.action === 'reloadUnloadedTab') {
    reloadUnloadedTab(sender.tab.id)
      .then(() => {
        sendResponse({ success: true });
      })
      .catch((error) => {
        console.error("Error reloading tab:", error);
        sendResponse({ success: false, error: error.message });
      });
    return true;
  }
});

browser.commands.onCommand.addListener((command) => {
  if (command === "unload-tab") {
    // Get the current tab
    browser.tabs.query({ active: true, currentWindow: true })
      .then((tabs) => {
        if (tabs.length > 0) {
          const currentTab = tabs[0];
          
          // Check if it's on the unloaded page
          const isOnUnloadedPage = currentTab.url === UNLOADED_PAGE;
          
          // If the tab is already discarded or on the unloaded page, reload it
          if (currentTab.discarded || isOnUnloadedPage) {
            reloadUnloadedTab(currentTab.id).catch((error) => {
              console.error("Error reloading tab:", error);
            });
          } else {
            // If the tab is not discarded, show unloaded page
            // We keep the current tab active and only show the visual page
            const originalUrl = currentTab.url;
            const originalTitle = currentTab.title;
            
            // Save the original URL and title
            if (originalUrl && !originalUrl.startsWith('moz-extension://') && originalUrl !== UNLOADED_PAGE) {
              saveUnloadedTabInfo(currentTab.id, originalUrl, originalTitle);
            }
            
            // Show the unloaded page on the current tab (keeps the tab active)
            // Note: We cannot change the tab title via tabs.update() API
            browser.tabs.update(currentTab.id, { 
              url: UNLOADED_PAGE
            }).catch((error) => {
              console.error("Error showing unloaded page:", error);
            });
          }
        }
      })
      .catch((error) => {
        console.error("Error getting current tab:", error);
      });
  }
});
