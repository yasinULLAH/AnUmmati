const { app, BrowserWindow, Menu, session } = require('electron');
const path = require('node:path');

const APP_ID = 'com.noorzikr.pro';
app.setAppUserModelId(APP_ID);

// The "portable" Windows build extracts itself to a temp folder. Keep the app
// data next to the .exe instead so progress travels with the file.
if (process.env.PORTABLE_EXECUTABLE_DIR) {
  app.setPath('userData', path.join(process.env.PORTABLE_EXECUTABLE_DIR, 'NoorZikr-Data'));
}

let mainWindow = null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 420,
    minHeight: 560,
    fullscreen: true,
    backgroundColor: '#F4F7F5',
    autoHideMenuBar: true,
    title: 'NoorZikr Pro',
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      spellcheck: false,
    },
  });

  Menu.setApplicationMenu(null);
  mainWindow.loadFile(path.join(__dirname, 'www', 'index.html'));

  // Nothing in this app should ever open an external browser or popup.
  mainWindow.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  mainWindow.webContents.on('will-navigate', (event) => event.preventDefault());

  // F11 toggles between fullscreen and windowed mode. Esc is left for the app
  // itself (it closes dialogs and leaves Zen Focus Mode).
  mainWindow.webContents.on('before-input-event', (event, input) => {
    if (input.type === 'keyDown' && input.key === 'F11') {
      mainWindow.setFullScreen(!mainWindow.isFullScreen());
      event.preventDefault();
    }
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
  });

  app.whenReady().then(() => {
    // Microphone recording and reminder notifications are the only permissions
    // the app can ask for offline. Everything else is denied.
    session.defaultSession.setPermissionRequestHandler((_webContents, permission, callback) => {
      const allowed = ['media', 'audioCapture', 'notifications', 'fullscreen', 'clipboard-read'];
      callback(allowed.includes(permission));
    });

    createWindow();

    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
  });

  app.on('window-all-closed', () => {
    app.quit();
  });
}
