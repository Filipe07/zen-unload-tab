/**
 * Script for unloaded.html page
 * Shows information about the unloaded tab and allows reloading
 */

// Detect operating system to show correct shortcut
const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
const shortcut = isMac ? 'Shift+Cmd+S' : 'Shift+Ctrl+S';

// Update shortcut text
document.getElementById('shortcut').textContent = shortcut;

// Get the original URL and title of the tab
browser.runtime.sendMessage({ action: 'getUnloadedTabInfo' })
  .then((response) => {
    if (response && response.url) {
      const urlPreview = document.getElementById('urlPreview');
      urlPreview.textContent = response.url;
      urlPreview.title = response.url;
      
      // Set the tab title to the original title to keep it in the tab bar
      if (response.title) {
        document.title = response.title;
      }
    } else {
      document.getElementById('urlPreview').textContent = 'URL not available';
    }
  })
  .catch((error) => {
    console.error('Error getting tab info:', error);
    document.getElementById('urlPreview').textContent = 'Error loading URL';
  });

// When clicking on the page, reload the tab
// Only reload on explicit click, not on focus (to prevent auto-reload)
let hasClicked = false;
document.body.addEventListener('click', () => {
  if (!hasClicked) {
    hasClicked = true;
    browser.runtime.sendMessage({ action: 'reloadUnloadedTab' })
      .catch((error) => {
        console.error('Error reloading tab:', error);
        hasClicked = false; // Reset on error
      });
  }
});
