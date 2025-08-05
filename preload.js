const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  selectImage: () => ipcRenderer.invoke('select-image'),
  selectOutputDirectory: () => ipcRenderer.invoke('select-output-directory'),
  removeBackground: (data) => ipcRenderer.invoke('remove-background', data),
  openFileLocation: (filePath) => ipcRenderer.invoke('open-file-location', filePath)
});
