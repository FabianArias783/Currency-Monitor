const { app, BrowserWindow } = require('electron');
const path = require('path');
const { spawn } = require('child_process');

if (require('electron-squirrel-startup')) {
  app.quit();
}

let mainWindow;
let apiProcess;

const createWindow = () => {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: true,
      contextIsolation: false
    },
    vibrancy: 'under-window',
    visualEffectState: 'active',
    backgroundColor: '#00000000',
    frame: true
  });

  const startUrl = process.env.ELECTRON_START_URL || `file://${path.join(__dirname, '../dist/index.html')}`;

  if (process.env.ELECTRON_START_URL) {
      mainWindow.loadURL(startUrl);
  } else {
      mainWindow.loadURL(`http://localhost:5173`);
  }
};

const startPythonBackend = () => {
  apiProcess = spawn('python3', [path.join(__dirname, '../../backend/main.py')]);

  apiProcess.stdout.on('data', (data) => {
    console.log(`Backend: ${data}`);
  });

  apiProcess.stderr.on('data', (data) => {
    console.error(`Backend Error: ${data}`);
  });
};

app.on('ready', () => {
  startPythonBackend();
  setTimeout(createWindow, 1000);
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('will-quit', () => {
    if (apiProcess) {
        apiProcess.kill();
    }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});
