const { app, BrowserWindow, ipcMain, Menu, dialog } = require('electron');
const path = require('path');
const fs = require('fs');
const express = require('express');
const http = require('http');
const socketIO = require('socket.io');
const P2PServer = require('./backend/p2p-server');
const CameraManager = require('./backend/camera-manager');
const AIProcessor = require('./backend/ai-processor');
const DatabaseManager = require('./backend/database');
const IntelbrasCloud = require('./backend/intelbras-cloud');

// Armazenar janelas abertas
const windows = new Map();
let mainWindow;
let httpServer;
let io;
let p2pServer;
let cameraManager;
let aiProcessor;
let db;
let cloudP2P;

// Carregar configurações
const configPath = path.join(__dirname, 'config.json');
let config = {
  p2pPort: 37777,
  httpPort: 8080,
  maxWindows: 8
};

try {
  if (fs.existsSync(configPath)) {
    const configData = fs.readFileSync(configPath, 'utf8');
    config = { ...config, ...JSON.parse(configData) };
    console.log('Configurações carregadas de config.json');
  }
} catch (error) {
  console.log('Usando configurações padrão');
}

// Salvar configurações
function saveConfig() {
  try {
    fs.writeFileSync(configPath, JSON.stringify(config, null, 2));
  } catch (error) {
    console.error('Erro ao salvar configurações:', error);
  }
}

// Configuração do servidor Express
const expressApp = express();
const server = http.createServer(expressApp);

function createWindow(windowId = 'main') {
  const win = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1000,
    minHeight: 600,
    backgroundColor: '#1a1a2e',
    title: `Intelbras VMS Pro ${windowId !== 'main' ? `- Janela ${windowId}` : ''}`,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
      enableRemoteModule: true
    },
    frame: true,
    titleBarStyle: 'default'
  });

  // Menu
  const menuTemplate = [
    {
      label: 'Arquivo',
      submenu: [
        { 
          label: 'Nova Janela', 
          accelerator: 'CmdOrCtrl+N',
          click: () => createNewWindow() 
        },
        { type: 'separator' },
        { 
          label: 'Configurações', 
          accelerator: 'CmdOrCtrl+,',
          click: () => win.webContents.send('open-settings') 
        },
        { type: 'separator' },
        { label: 'Sair', role: 'quit' }
      ]
    },
    {
      label: 'Dispositivos',
      submenu: [
        { label: 'Adicionar Câmera', click: () => win.webContents.send('add-camera') },
        { label: 'Adicionar Gravador', click: () => win.webContents.send('add-nvr') },
        { label: 'Buscar na Rede', click: () => win.webContents.send('search-devices') }
      ]
    },
    {
      label: 'Visualização',
      submenu: [
        { label: '1 Tela', click: () => win.webContents.send('layout-change', 1) },
        { label: '4 Telas', click: () => win.webContents.send('layout-change', 4) },
        { label: '6 Telas', click: () => win.webContents.send('layout-change', 6) },
        { label: '9 Telas', click: () => win.webContents.send('layout-change', 9) },
        { label: '16 Telas', click: () => win.webContents.send('layout-change', 16) },
        { type: 'separator' },
        { label: 'Tela Cheia', accelerator: 'F11', click: () => win.setFullScreen(!win.isFullScreen()) }
      ]
    },
    {
      label: 'Janelas',
      submenu: [
        { label: 'Nova Janela de Visualização', click: () => createNewWindow() },
        { type: 'separator' },
        { label: 'Fechar Janela Atual', accelerator: 'CmdOrCtrl+W', click: () => win.close() }
      ]
    },
    {
      label: 'Ajuda',
      submenu: [
        { label: 'DevTools', accelerator: 'F12', click: () => win.webContents.toggleDevTools() },
        { label: 'Sobre', click: () => win.webContents.send('show-about') }
      ]
    }
  ];

  const menu = Menu.buildFromTemplate(menuTemplate);
  Menu.setApplicationMenu(menu);

  win.loadFile('renderer/index.html');
  
  win.on('closed', () => {
    windows.delete(windowId);
  });

  windows.set(windowId, win);
  
  if (windowId === 'main') {
    mainWindow = win;
  }
  
  return win;
}

function createNewWindow() {
  if (windows.size >= config.maxWindows) {
    dialog.showMessageBox({
      type: 'warning',
      title: 'Limite de Janelas',
      message: `Máximo de ${config.maxWindows} janelas permitidas.`
    });
    return;
  }
  
  const windowId = `window-${Date.now()}`;
  createWindow(windowId);
}

// Inicializar backend
async function initializeBackend() {
  try {
    // Banco de dados
    db = new DatabaseManager();
    await db.initialize();

    // Socket.IO
    io = socketIO(server, {
      cors: {
        origin: "*",
        methods: ["GET", "POST"]
      }
    });
    
    // P2P Server
    p2pServer = new P2PServer(io, config.p2pPort);
    await p2pServer.start();

    // Processador de IA
    aiProcessor = new AIProcessor();
    await aiProcessor.initialize();

    // Gerenciador de Câmeras
    cameraManager = new CameraManager(db, io, aiProcessor);
    await cameraManager.initialize();

    // Cloud Intelbras P2P
    cloudP2P = new IntelbrasCloud();
    console.log('✓ Cloud Intelbras P2P inicializado');

    // Servidor HTTP
    server.listen(config.httpPort, () => {
      console.log(`Servidor HTTP rodando na porta ${config.httpPort}`);
      console.log(`P2P Server: ${p2pServer.getP2PAddress()}`);
    });

    // Socket.IO eventos
    setupSocketEvents();

  } catch (error) {
    console.error('Erro ao inicializar backend:', error);
  }
}

function setupSocketEvents() {
  io.on('connection', (socket) => {
    console.log('Cliente conectado:', socket.id);

    socket.on('get-cameras', async () => {
      try {
        const cameras = await cameraManager.getAllCameras();
        socket.emit('cameras-list', cameras);
      } catch (error) {
        console.error('Erro ao obter câmeras:', error);
        socket.emit('error', { message: error.message });
      }
    });

    socket.on('add-camera', async (data) => {
      try {
        const result = await cameraManager.addCamera(data);
        io.emit('camera-added', result);
      } catch (error) {
        console.error('Erro ao adicionar câmera:', error);
        socket.emit('error', { message: error.message });
      }
    });

    socket.on('remove-camera', async (cameraId) => {
      try {
        await cameraManager.removeCamera(cameraId);
        io.emit('camera-removed', cameraId);
      } catch (error) {
        console.error('Erro ao remover câmera:', error);
        socket.emit('error', { message: error.message });
      }
    });

    socket.on('start-stream', async (cameraId) => {
      try {
        await cameraManager.startStream(cameraId, socket);
      } catch (error) {
        console.error('Erro ao iniciar stream:', error);
        socket.emit('stream-error', { cameraId, error: error.message });
      }
    });

    socket.on('stop-stream', async (cameraId) => {
      try {
        await cameraManager.stopStream(cameraId);
      } catch (error) {
        console.error('Erro ao parar stream:', error);
      }
    });

    socket.on('disconnect', () => {
      console.log('Cliente desconectado:', socket.id);
    });
  });
}

// IPC Handlers
ipcMain.handle('get-cameras', async () => {
  return await cameraManager.getAllCameras();
});

ipcMain.handle('add-camera', async (event, cameraData) => {
  return await cameraManager.addCamera(cameraData);
});

ipcMain.handle('remove-camera', async (event, cameraId) => {
  return await cameraManager.removeCamera(cameraId);
});

ipcMain.handle('search-devices', async () => {
  return await cameraManager.searchDevices();
});

ipcMain.handle('get-p2p-address', () => {
  return p2pServer ? p2pServer.getP2PAddress() : 'N/A';
});

ipcMain.handle('get-config', () => {
  return config;
});

ipcMain.handle('set-config', async (event, newConfig) => {
  config = { ...config, ...newConfig };
  saveConfig();
  return config;
});

ipcMain.handle('add-device-p2p', async (event, data) => {
  try {
    const device = await cloudP2P.addDeviceBySerial(data.serialNumber, data.password);
    const localIp = data.localIp || null;
    
    if (device.type === 'camera' || device.channels.length === 0) {
      await cameraManager.addCamera({
        ...device,
        username: 'admin',
        password: data.password,
        ip: localIp,
        serialNumber: data.serialNumber,
        connectionMode: localIp ? 'ip' : 'p2p'
      });
    }
    
    return { success: true, device: device };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

ipcMain.handle('add-nvr-channels', async (event, data) => {
  try {
    const { device, channels, localIp, password } = data;
    
    const addedCameras = [];
    for (const channel of channels) {
      const camera = await cameraManager.addCamera({
        name: `${device.name} - Canal ${channel.number}`,
        ip: localIp || null,
        port: 80,
        username: 'admin',
        password: password,
        rtspPort: 554,
        manufacturer: device.manufacturer || 'Intelbras',
        model: device.model || 'MHDX/NVD',
        type: 'nvr',
        channel: channel.number,
        serialNumber: device.serialNumber,
        p2pId: device.p2pId,
        connectionMode: localIp ? 'ip' : 'p2p'
      });
      addedCameras.push(camera);
    }
    
    return { success: true, cameras: addedCameras };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

ipcMain.handle('create-new-window', () => {
  createNewWindow();
  return { success: true, windowCount: windows.size };
});

ipcMain.handle('get-window-count', () => {
  return windows.size;
});

// Lifecycle
app.on('ready', async () => {
  await initializeBackend();
  createWindow('main');
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (windows.size === 0) {
    createWindow('main');
  }
});

app.on('before-quit', async () => {
  if (p2pServer) await p2pServer.stop();
  if (cameraManager) await cameraManager.cleanup();
  if (server) server.close();
});
