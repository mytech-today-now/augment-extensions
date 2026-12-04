const storageKey = 'example:cordova-ui-state:v1';
const allowedScreens = new Set(['home', 'settings']);
let currentScreen = 'home';

function readSavedScreen() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(storageKey) || 'null');
    return saved && allowedScreens.has(saved.screen) ? saved.screen : 'home';
  } catch (_error) {
    console.warn('Saved interface state is unavailable.');
    return 'home';
  }
}

function displayScreen(screen) {
  currentScreen = screen;
  document.querySelectorAll('[data-screen]').forEach(section => {
    section.hidden = section.dataset.screen !== currentScreen;
  });
}

function saveScreen() {
  try {
    window.localStorage.setItem(storageKey, JSON.stringify({ screen: currentScreen }));
  } catch (_error) {
    console.warn('Interface state could not be saved.');
  }
}

function restoreScreen() {
  displayScreen(readSavedScreen());
}

document.addEventListener('deviceready', () => {
  restoreScreen();
  document.addEventListener('pause', saveScreen);
  document.addEventListener('resume', restoreScreen);
}, { once: true });
