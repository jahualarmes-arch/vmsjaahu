# 🎥 Intelbras VMS Pro

**Sistema de Monitoramento Profissional para Câmeras e Gravadores Intelbras**

Software VMS (Video Management System) completo com suporte a P2P, acesso via IP/porta HTTP e IA integrada para detecção inteligente.

---

## ✨ Recursos

### 🎯 Principais Funcionalidades
- ✅ **Suporte Intelbras Completo** - Câmeras IP e Gravadores (NVR/DVR)
- ✅ **P2P Funcional** - Conexão peer-to-peer com protocolo compatível Intelbras/Dahua
- ✅ **Acesso IP/Porta HTTP** - Conexão tradicional via IP e porta
- ✅ **ONVIF** - Descoberta automática e controle de dispositivos
- ✅ **Multi-Stream** - Visualização simultânea de até 16 câmeras
- ✅ **PTZ Control** - Controle Pan-Tilt-Zoom para câmeras compatíveis

### 🤖 Inteligência Artificial
- 🔍 **Detecção de Movimento** - Algoritmo otimizado
- 👤 **Detecção de Pessoas** - YOLO/OpenCV
- 🚗 **Detecção de Veículos** - Carros, motos, caminhões
- 👁️ **Reconhecimento Facial** - (em desenvolvimento)

### 📺 Interface Profissional
- 🖥️ **Design Escuro Moderno** - Similar ao SmartPSS
- 📱 **Layouts Flexíveis** - 1, 4, 9 ou 16 câmeras
- 🎛️ **Controles Intuitivos** - Interface amigável
- 📊 **Dashboard em Tempo Real** - Eventos e estatísticas

### 🔒 Segurança & Gravação
- 🔐 **Autenticação** - Usuário e senha
- 💾 **Gravação Local** - Armazenamento de vídeos
- 📸 **Snapshots** - Captura de imagens
- 📋 **Log de Eventos** - Histórico completo

---

## 📋 Requisitos

### Sistema Operacional
- Windows 10/11 (64-bit)
- Linux (Ubuntu 20.04+)
- macOS 10.15+

### Hardware Mínimo
- **CPU**: Intel Core i3 ou equivalente
- **RAM**: 4GB (8GB recomendado)
- **Disco**: 10GB livres (+ espaço para gravações)
- **Rede**: 100Mbps

### Software
- Node.js 16+ (https://nodejs.org)
- FFmpeg (https://ffmpeg.org)
- Python 3.8+ (para IA, opcional)

---

## 🚀 Instalação

### 1️⃣ Clonar/Baixar o Projeto

```bash
# Se você tem o código compactado, extraia para uma pasta
# Navegue até a pasta do projeto
cd intelbras-vms-pro
```

### 2️⃣ Instalar Dependências

```bash
# Instalar dependências do Node.js
npm install

# Instalar dependências Python (opcional, para IA avançada)
pip install opencv-python numpy --break-system-packages
```

### 3️⃣ Instalar FFmpeg

**Windows:**
1. Baixe: https://www.gyan.dev/ffmpeg/builds/ffmpeg-release-essentials.zip
2. Extraia para `C:\ffmpeg`
3. Adicione ao PATH: `C:\ffmpeg\bin`

**Linux:**
```bash
sudo apt update
sudo apt install ffmpeg
```

**macOS:**
```bash
brew install ffmpeg
```

### 4️⃣ Executar o Aplicativo

```bash
# Modo desenvolvimento
npm start

# Ou com DevTools aberto
npm run dev
```

---

## 🎮 Como Usar

### Primeiro Acesso

1. **Inicie o aplicativo**
   - Execute `npm start`
   - Aguarde a janela principal abrir

2. **Adicione uma Câmera**
   - Clique em "Adicionar" no painel de dispositivos
   - Preencha os dados:
     - Nome: Ex: "Câmera Garagem"
     - IP: 192.168.1.100
     - Porta: 80
     - Usuário: admin
     - Senha: (sua senha)
   - Clique em "Adicionar"

3. **Busca Automática** (Opcional)
   - Clique no ícone de busca 🔍
   - O sistema encontrará automaticamente dispositivos Intelbras na rede
   - Digite a senha para cada dispositivo encontrado

### Visualização

1. **Selecione o Layout**
   - Use os botões 1, 4, 9, 16 na barra superior
   - Escolha quantas câmeras visualizar simultaneamente

2. **Adicione Câmeras ao Grid**
   - Clique em um slot vazio
   - Selecione a câmera da lista
   - O stream iniciará automaticamente

3. **Controle PTZ** (se disponível)
   - Selecione uma câmera PTZ
   - Use o painel de controle que aparece no canto inferior direito
   - Setas para movimentação
   - +/- para zoom

### Inteligência Artificial

1. **Ative as Detecções**
   - ☑️ Detecção de Movimento (sempre ativo)
   - ☑️ Pessoas (YOLO)
   - ☑️ Veículos (YOLO)

2. **Visualize Eventos**
   - Clique na aba "Eventos"
   - Veja todos os eventos detectados
   - Filtre por tipo

### Gravação

1. **Gravar Manualmente**
   - Clique no botão de gravação (●)
   - O ícone ficará piscando
   - Clique novamente para parar

2. **Capturas (Snapshots)**
   - Selecione uma câmera
   - Clique no ícone de câmera 📷
   - A imagem será salva

---

## 🔧 Configuração Avançada

### Configurar P2P

O sistema já vem com P2P configurado. Você verá o ID P2P na barra superior.

**Para acesso externo:**
1. Configure port forwarding no seu roteador
   - Porta TCP: 37777
   - Porta UDP: 37777
   - Porta HTTP: 8080

2. Use um serviço DDNS se seu IP for dinâmico

### URLs de Stream Intelbras

O sistema usa automaticamente os caminhos corretos:

**Stream Principal:**
```
rtsp://usuario:senha@ip:554/cam/realmonitor?channel=1&subtype=0
```

**Stream Secundário (menor qualidade):**
```
rtsp://usuario:senha@ip:554/cam/realmonitor?channel=1&subtype=1
```

### Portas Utilizadas

| Serviço | Porta | Protocolo |
|---------|-------|-----------|
| HTTP Server | 8080 | TCP |
| P2P Server | 37777 | TCP/UDP |
| Discovery | 37810 | UDP |
| WebSocket Streams | 9000-9999 | TCP |

---

## 📁 Estrutura de Arquivos

```
intelbras-vms-pro/
├── main.js                 # Processo principal Electron
├── package.json           # Configuração do projeto
├── backend/
│   ├── camera-manager.js  # Gerenciador de câmeras
│   ├── p2p-server.js      # Servidor P2P
│   ├── ai-processor.js    # Processamento de IA
│   ├── database.js        # Banco de dados SQLite
│   └── ai_detector.py     # Script Python para IA
├── renderer/
│   ├── index.html         # Interface principal
│   ├── styles.css         # Estilos
│   └── app.js             # Lógica do cliente
└── data/
    └── vms.db             # Banco de dados (criado automaticamente)
```

---

## 🐛 Solução de Problemas

### Câmeras não aparecem na busca

1. Verifique se está na mesma rede
2. Desative firewall temporariamente
3. Certifique-se que as câmeras estão ligadas

### Stream não inicia

1. Verifique usuário/senha
2. Teste o URL RTSP em outro player (VLC)
3. Verifique se FFmpeg está instalado: `ffmpeg -version`

### P2P não conecta

1. Verifique port forwarding
2. Teste conexão local primeiro
3. Verifique firewall/antivírus

### IA não funciona

1. Instale OpenCV: `pip install opencv-python --break-system-packages`
2. Baixe modelos YOLO (opcional):
   - yolov3.weights
   - yolov3.cfg
   - coco.names

---

## 🔄 Compilar para Produção

```bash
# Instalar electron-builder (se ainda não tiver)
npm install --save-dev electron-builder

# Compilar para Windows
npm run build

# O instalador será gerado em dist/
```

---

## 🆘 Suporte

### Dispositivos Testados
- ✅ Câmeras Intelbras VIP, VHD, VIP Flex
- ✅ Gravadores Intelbras MHDX, NVD
- ✅ Dispositivos com protocolo Dahua

### Protocolos Suportados
- ✅ ONVIF
- ✅ RTSP
- ✅ P2P Dahua/Intelbras
- ✅ HTTP/HTTPS

---

## 📝 Licença

MIT License - Uso livre para projetos pessoais e comerciais

---

## 🚀 Próximas Funcionalidades

- [ ] Gravação programada
- [ ] Backup em nuvem
- [ ] Aplicativo mobile
- [ ] Reconhecimento de placas
- [ ] Zonas de detecção customizadas
- [ ] Integração com Alexa/Google Home
- [ ] Notificações push
- [ ] Análise de comportamento (IA avançada)

---

## 👨‍💻 Desenvolvimento

Criado para ser uma alternativa completa e gratuita ao SmartPSS, focado em dispositivos Intelbras.

**Recursos técnicos:**
- Electron para interface desktop
- Node.js backend
- WebRTC para P2P moderno
- Socket.IO para comunicação em tempo real
- SQLite para persistência
- Python + OpenCV para IA

---

🎯 **Intelbras VMS Pro** - Monitoramento profissional ao seu alcance!
