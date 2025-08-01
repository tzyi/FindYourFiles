const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  checkFileExists: (filePath) => ipcRenderer.invoke('check-file-exists', filePath),
  openFileLocation: (filePath) => ipcRenderer.invoke('open-file-location', filePath)
});