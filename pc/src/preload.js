// Gives the Majma ul Bahrain page a few small helpers from Windows.
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('tafsirPC', {
  version: () => ipcRenderer.invoke('app:version'),
  checkUpdates: () => ipcRenderer.invoke('upd:check'),
});
