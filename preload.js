const { contextBridge, ipcRenderer } = require('electron');
const call = c => (...a) => ipcRenderer.invoke(c, ...a);
contextBridge.exposeInMainWorld('storeApi', {
  status: call('auth:status'), setup: call('auth:setup'), login: call('auth:login'),
  lock: call('auth:lock'), change: call('auth:change'),
  load: call('data:get'), save: call('data:save'), restore: call('data:restore'),
  getSettings: call('set:get'), pickBackupDir: call('set:backupDir'), setKey: call('set:apiKey'),
  importFile: call('file:import'), exportFile: call('file:export'), readBill: call('bill:read')
});
