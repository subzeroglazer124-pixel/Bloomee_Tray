const { app, BrowserWindow, Tray, Menu } = require('electron');
const path = require('path');

let win;
let tray;

function createWindow() {
  win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: { nodeIntegration: true }
  });

  win.loadFile('index.html');

  // Hide instead of closing
  win.on('close', (event) => {
    if (!app.isQuiting) {
      event.preventDefault();
      win.hide();
    }
  });
}

app.on('ready', () => {
  createWindow();

  tray = new Tray(path.join(__dirname, 'icon.png')); // add your own icon
  const contextMenu = Menu.buildFromTemplate([
    { label: 'Show Bloomee', click: () => win.show() },
    { label: 'Quit', click: () => { app.isQuiting = true; app.quit(); } }
  ]);
  tray.setToolTip('Bloomee Tunes');
  tray.setContextMenu(contextMenu);

  tray.on('click', () => {
    win.isVisible() ? win.hide() : win.show();
  });
});
