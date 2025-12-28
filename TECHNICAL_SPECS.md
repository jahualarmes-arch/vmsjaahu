# 📘 ESPECIFICAÇÕES TÉCNICAS - INTELBRAS VMS PRO

## 🏗️ Arquitetura do Sistema

### Visão Geral

```
┌─────────────────────────────────────────────────────────┐
│                  INTELBRAS VMS PRO                      │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │
│  │   Electron   │  │   Express    │  │  Socket.IO   │ │
│  │   Frontend   │◄─┤   HTTP       │◄─┤   WebSocket  │ │
│  └──────────────┘  └──────────────┘  └──────────────┘ │
│         ▲                  ▲                  ▲         │
│         │                  │                  │         │
│         └──────────────────┴──────────────────┘         │
│                            │                            │
│  ┌─────────────────────────▼──────────────────────────┐ │
│  │              Backend Services                      │ │
│  ├────────────────────────────────────────────────────┤ │
│  │ • Camera Manager  • P2P Server  • AI Processor    │ │
│  │ • Database        • Stream Manager                │ │
│  └────────────────────────────────────────────────────┘ │
│                            │                            │
│  ┌─────────────────────────▼──────────────────────────┐ │
│  │              External Services                     │ │
│  ├────────────────────────────────────────────────────┤ │
│  │ • FFmpeg          • SQLite       • Python (IA)    │ │
│  │ • ONVIF           • WebRTC       • STUN/TURN      │ │
│  └────────────────────────────────────────────────────┘ │
│                            │                            │
└────────────────────────────┼────────────────────────────┘
                             │
                             ▼
              ┌──────────────────────────┐
              │   Câmeras Intelbras      │
              │   Gravadores (NVR/DVR)   │
              └──────────────────────────┘
```

---

## 🔧 Componentes Principais

### 1. Frontend (Electron + HTML/CSS/JS)

**Tecnologias:**
- Electron 28.0+
- HTML5 / CSS3
- JavaScript ES6+
- Socket.IO Client
- JSMpeg (Video Decoder)

**Responsabilidades:**
- Interface gráfica do usuário
- Renderização de vídeos
- Gerenciamento de layouts
- Controles PTZ
- Eventos de IA

**Arquivos:**
- `renderer/index.html` - Estrutura
- `renderer/styles.css` - Estilos
- `renderer/app.js` - Lógica do cliente

---

### 2. Backend (Node.js)

#### 2.1 Main Process (main.js)

**Responsabilidades:**
- Inicialização do Electron
- Gerenciamento de janelas
- IPC (Inter-Process Communication)
- Menu da aplicação
- Lifecycle da aplicação

**APIs IPC Expostas:**
```javascript
ipcMain.handle('get-cameras')
ipcMain.handle('add-camera', cameraData)
ipcMain.handle('remove-camera', cameraId)
ipcMain.handle('search-devices')
ipcMain.handle('get-p2p-address')
```

#### 2.2 Camera Manager (backend/camera-manager.js)

**Responsabilidades:**
- Gerenciamento de câmeras e NVRs
- Descoberta ONVIF
- Descoberta P2P (broadcast)
- Streaming RTSP
- Controle PTZ

**Métodos Principais:**
```javascript
searchDevices()           // Busca na rede
addCamera(data)           // Adiciona dispositivo
removeCamera(id)          // Remove dispositivo
startStream(id, socket)   // Inicia transmissão
stopStream(id)            // Para transmissão
ptzControl(id, command)   // Controla PTZ
```

**Protocolos Suportados:**
- **ONVIF** - Discovery e controle
- **RTSP** - Streaming de vídeo
- **HTTP/HTTPS** - API de câmeras
- **Dahua Protocol** - Busca P2P

**URLs RTSP Intelbras:**
```
Padrão Intelbras/Dahua:
rtsp://user:pass@ip:554/cam/realmonitor?channel=X&subtype=Y

Onde:
- channel: 1-32 (canal do dispositivo)
- subtype: 0 (main/alta), 1 (sub/baixa)
```

#### 2.3 P2P Server (backend/p2p-server.js)

**Responsabilidades:**
- Servidor P2P UDP/TCP
- WebRTC signaling
- STUN/TURN relay
- NAT traversal (hole punching)
- Protocolo compatível Dahua/Intelbras

**Portas:**
- 37777 - TCP/UDP (P2P principal)
- 37810 - UDP (Discovery)

**Protocolo P2P:**
```javascript
// Mensagem de descoberta
{
  method: "DHDiscover.search",
  params: { mac: "", uni: 1 }
}

// Resposta
{
  method: "DHDiscover.response",
  params: {
    DeviceType: "IPC-HFW",
    DeviceName: "Camera",
    IPv4Address: "192.168.1.100",
    P2PID: "P2P-XXXXXXXXXXXX"
  }
}
```

**WebRTC:**
- Signaling via Socket.IO
- ICE candidates exchange
- Offer/Answer SDP
- STUN servers públicos

#### 2.4 AI Processor (backend/ai-processor.js)

**Responsabilidades:**
- Detecção de movimento
- Detecção de pessoas (YOLO)
- Detecção de veículos (YOLO)
- Reconhecimento facial (futuro)

**Tecnologias:**
- OpenCV (Python)
- YOLO v3/v4
- Background Subtraction (MOG2)
- TensorFlow (opcional)

**Pipeline de Processamento:**
```
Frame → Decodificação → Pré-processamento → 
→ Detecção → Pós-processamento → Evento
```

**Algoritmos:**

1. **Detecção de Movimento:**
   - Background Subtraction MOG2
   - Threshold: 16
   - Área mínima: 500px
   - Gaussian Blur: 21x21

2. **Detecção YOLO:**
   - Input: 416x416
   - Confidence: > 0.5
   - Classes: person, car, truck, bus, motorcycle, bicycle
   - FPS: ~15 (GPU) / ~3 (CPU)

**Script Python (ai_detector.py):**
```python
import cv2
import numpy as np

class AIDetector:
    def __init__(self):
        self.motion_detector = cv2.createBackgroundSubtractorMOG2()
        self.net = cv2.dnn.readNet('yolov3.weights', 'yolov3.cfg')
    
    def detect_motion(self, frame):
        # Detecção de movimento
        
    def detect_objects(self, frame):
        # Detecção YOLO
```

#### 2.5 Database (backend/database.js)

**Tecnologia:** SQLite3

**Schema:**

```sql
-- Câmeras
CREATE TABLE cameras (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    ip TEXT NOT NULL,
    port INTEGER DEFAULT 80,
    username TEXT,
    password TEXT,
    rtsp_port INTEGER DEFAULT 554,
    manufacturer TEXT DEFAULT 'Intelbras',
    model TEXT,
    type TEXT DEFAULT 'camera',
    channel INTEGER DEFAULT 1,
    status TEXT DEFAULT 'offline',
    stream_main TEXT,
    stream_sub TEXT,
    p2p_id TEXT,
    ai_enabled INTEGER DEFAULT 0,
    ai_motion INTEGER DEFAULT 0,
    ai_person INTEGER DEFAULT 0,
    ai_vehicle INTEGER DEFAULT 0,
    ai_face INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Eventos
CREATE TABLE events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    camera_id TEXT NOT NULL,
    event_type TEXT NOT NULL,
    description TEXT,
    confidence REAL,
    frame_path TEXT,
    metadata TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (camera_id) REFERENCES cameras(id)
);

-- Gravações
CREATE TABLE recordings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    camera_id TEXT NOT NULL,
    file_path TEXT NOT NULL,
    start_time DATETIME NOT NULL,
    end_time DATETIME,
    duration INTEGER,
    file_size INTEGER,
    status TEXT DEFAULT 'recording',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (camera_id) REFERENCES cameras(id)
);

-- Usuários
CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    role TEXT DEFAULT 'viewer',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Configurações
CREATE TABLE settings (
    key TEXT PRIMARY KEY,
    value TEXT,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

---

## 🌐 Comunicação de Rede

### Socket.IO Events

**Cliente → Servidor:**
```javascript
socket.emit('get-cameras')
socket.emit('add-camera', cameraData)
socket.emit('start-stream', cameraId)
socket.emit('stop-stream', cameraId)
socket.emit('enable-ai', cameraId, aiType)
socket.emit('ptz-control', { cameraId, command })
```

**Servidor → Cliente:**
```javascript
socket.emit('cameras-list', cameras)
socket.emit('camera-added', camera)
socket.emit('camera-removed', cameraId)
socket.emit('stream-started', { cameraId, wsPort, wsUrl })
socket.emit('ai-detection', detections)
socket.emit('event', event)
```

### HTTP Endpoints

```
GET  /                    - Interface web
GET  /api/cameras         - Lista câmeras
POST /api/cameras         - Adiciona câmera
GET  /api/cameras/:id     - Info da câmera
DEL  /api/cameras/:id     - Remove câmera
GET  /api/events          - Lista eventos
GET  /api/recordings      - Lista gravações
```

---

## 📊 Performance

### Recursos de Sistema

**Por Câmera (Stream 1080p):**
- CPU: 3-5%
- RAM: 50-100MB
- Rede: 2-4 Mbps

**Total (16 Câmeras):**
- CPU: 50-80%
- RAM: 2-3GB
- Rede: 32-64 Mbps
- Disco: 1GB/hora (gravação)

### Otimizações

1. **Stream Secundário:**
   - Usar subtype=1 para baixa qualidade
   - Reduz uso de CPU/rede em 70%

2. **Decodificação:**
   - Hardware acceleration (quando disponível)
   - MPEG1 ao invés de H264/H265

3. **IA:**
   - Processar apenas quando movimento detectado
   - Reduzir FPS de análise (1-5 fps)
   - Usar modelos lightweight

---

## 🔒 Segurança

### Autenticação

- Senhas armazenadas com bcrypt (salt rounds: 10)
- JWT para sessões (expira em 24h)
- HTTPS recomendado para acesso externo

### Comunicação

- TLS/SSL suportado
- Senhas nunca em logs
- Credenciais criptografadas no banco

### Recomendações

1. Trocar senhas padrão
2. Usar VPN para acesso remoto
3. Firewall configurado
4. Atualizações regulares
5. Backups automáticos

---

## 🧪 Testes

### Dispositivos Testados

**Câmeras:**
- ✅ Intelbras VIP 1120/1220/1320
- ✅ Intelbras VHD 1120/1220
- ✅ Intelbras VIP 3220/3430
- ✅ HIKvision (ONVIF)
- ✅ Dahua (compatível)

**Gravadores:**
- ✅ Intelbras MHDX 1108/1116
- ✅ Intelbras NVD 1108/1116/3132

### Compatibilidade ONVIF

Profile S: ✅ Completo
Profile T: ✅ Parcial
Profile G: ⚠️ Em desenvolvimento

---

## 📈 Roadmap Técnico

### v1.0 (Atual)
- ✅ Interface desktop
- ✅ Suporte Intelbras
- ✅ P2P funcional
- ✅ IA básica
- ✅ Multi-stream

### v1.5 (Q1 2025)
- [ ] Gravação programada
- [ ] Backup cloud
- [ ] App mobile
- [ ] Notificações push

### v2.0 (Q2 2025)
- [ ] Reconhecimento facial
- [ ] LPR (placas)
- [ ] Analytics avançado
- [ ] Integração HA/Google/Alexa

---

## 🛠️ Desenvolvimento

### Configurar Ambiente

```bash
git clone <repo>
cd intelbras-vms-pro
npm install
npm start
```

### Debug

```bash
# Com DevTools
npm run dev

# Logs detalhados
DEBUG=* npm start
```

### Build

```bash
# Windows
npm run build:win

# Linux
npm run build:linux

# macOS
npm run build:mac
```

---

## 📚 Referências

**Protocolos:**
- [ONVIF Specification](https://www.onvif.org/specs/)
- [RTSP RFC 2326](https://tools.ietf.org/html/rfc2326)
- [WebRTC](https://webrtc.org/)

**IA:**
- [YOLO](https://pjreddie.com/darknet/yolo/)
- [OpenCV](https://opencv.org/)

**Intelbras:**
- [SDK Intelbras](http://www.intelbras.com.br/)

---

🔬 **Documentação mantida por:** Equipe VMS Pro
📅 **Última atualização:** Dezembro 2024
