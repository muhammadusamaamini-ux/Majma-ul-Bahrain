// Majma ul Bahrain for Windows: the window and the app updates. The tafsir itself is in web/ and works offline.
const { app, BrowserWindow, ipcMain, dialog, Notification, Menu } = require('electron');
const path = require('path');
const fs = require('fs');

app.setAppUserModelId('com.usama.majmaulbahrain.pc');
const gotLock = app.requestSingleInstanceLock();
if (!gotLock) app.quit();

let win = null;
const dataFile = (name) => path.join(app.getPath('userData'), name);
const readJson = (name, fallback) => { try { return JSON.parse(fs.readFileSync(dataFile(name), 'utf8')); } catch (e) { return fallback; } };
const writeJson = (name, value) => { try { fs.writeFileSync(dataFile(name), JSON.stringify(value)); } catch (e) { /* ignore */ } };
const buildOf = (v) => String(v || '').split('.').pop();

function showWin() {
  if (!win) createWindow();
  if (win.isMinimized()) win.restore();
  win.show(); win.focus();
}

function createWindow() {
  const saved = readJson('window.json', {});
  win = new BrowserWindow({
    width: saved.width || 1000,
    height: saved.height || 860,
    x: saved.x, y: saved.y,
    minWidth: 360,
    minHeight: 560,
    title: 'Majma ul Bahrain',
    autoHideMenuBar: true,
    backgroundColor: '#0b3c4b',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      spellcheck: false,
      partition: 'persist:majma',
      devTools: !app.isPackaged,
    },
  });
  Menu.setApplicationMenu(null);
  win.loadFile(path.join(__dirname, 'web', 'index.html'));
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  win.webContents.on('will-navigate', (e) => e.preventDefault());
  win.on('close', () => { if (!win.isMaximized() && !win.isMinimized()) writeJson('window.json', win.getBounds()); });
  win.on('closed', () => { win = null; });
}

app.on('second-instance', showWin);
app.whenReady().then(() => {
  if (!gotLock) return;
  createWindow();
  setupUpdates();
});
app.on('window-all-closed', () => app.quit());

ipcMain.handle('app:version', () => app.getVersion());

// ---------- updates (from the newest GitHub release) ----------
let updater = null;
let manual = false;
let downloading = false;
let lastInfo = null;

function notesText(info) {
  let n = info && info.releaseNotes;
  if (Array.isArray(n)) n = n.map((x) => x.note || '').join('\n');
  return String(n || '').replace(/<[^>]+>/g, '\n').split(/\r?\n/).map((s) => s.trim())
    .filter((l) => l && !/^(Co-Authored-By|Claude-Session)/i.test(l))
    .map((l) => (l.startsWith('- ') ? '• ' + l.slice(2) : l)).join('\n');
}

function box(opts) { return win && win.isVisible() ? dialog.showMessageBox(win, opts) : dialog.showMessageBox(opts); }

function offer(info) {
  if (!info) return;
  const notes = notesText(info);
  box({
    type: 'info', buttons: ['Download and install', 'Later'], defaultId: 0, cancelId: 1,
    title: 'Update available',
    message: `Build ${buildOf(info.version)} is ready (you have build ${buildOf(app.getVersion())}).`,
    detail: (notes ? "What's new:\n" + notes + '\n\n' : '') + 'Your bookmarks are kept.',
  }).then((r) => {
    if (r.response !== 0) return;
    downloading = true;
    if (win) win.setProgressBar(2);
    updater.downloadUpdate().catch(() => {});
  });
}

function notifyOnce(info) {
  const seen = readJson('updates.json', {});
  if (seen.notified === info.version) return;
  writeJson('updates.json', { notified: info.version });
  if (!Notification.isSupported()) return;
  const notes = notesText(info);
  const n = new Notification({
    title: 'Majma ul Bahrain update available',
    body: notes ? "What's new: " + notes.replace(/\n/g, ' ') : `Build ${buildOf(info.version)} is ready. Click to install it.`,
  });
  n.on('click', () => { showWin(); offer(lastInfo); });
  n.show();
}

function setupUpdates() {
  if (!app.isPackaged) return;
  try { updater = require('electron-updater').autoUpdater; } catch (e) { return; }
  updater.autoDownload = false;
  updater.autoInstallOnAppQuit = true;
  updater.on('update-available', (info) => {
    lastInfo = info;
    if (manual) { manual = false; offer(info); } else notifyOnce(info);
  });
  updater.on('update-not-available', () => {
    if (!manual) return;
    manual = false;
    box({ type: 'info', title: "You're up to date", message: `You have the newest version (build ${buildOf(app.getVersion())}).` });
  });
  updater.on('download-progress', (p) => { if (win) win.setProgressBar(Math.max(0.01, p.percent / 100)); });
  updater.on('update-downloaded', () => {
    downloading = false;
    if (win) win.setProgressBar(-1);
    box({
      type: 'info', buttons: ['Restart now', 'Later'], defaultId: 0, cancelId: 1,
      title: 'Update ready', message: 'The update is downloaded. Restart Majma ul Bahrain to finish installing it.',
    }).then((r) => { if (r.response === 0) updater.quitAndInstall(false, true); });
  });
  updater.on('error', () => {
    if (win) win.setProgressBar(-1);
    if (manual || downloading) {
      box({ type: 'warning', title: 'Update failed', message: "Couldn't reach GitHub or finish the download. Check your internet connection and try again." });
    }
    manual = false; downloading = false;
  });
  const quiet = () => { if (!manual && !downloading) updater.checkForUpdates().catch(() => {}); };
  setTimeout(quiet, 5000);
  setInterval(quiet, 6 * 60 * 60 * 1000);
}

ipcMain.handle('upd:check', async () => {
  if (!updater) {
    box({ type: 'info', title: 'Check for updates', message: 'Updates work in the installed app.' });
    return false;
  }
  if (downloading) return true;
  manual = true;
  try { await updater.checkForUpdates(); } catch (e) { /* the error event shows the message */ }
  return true;
});
