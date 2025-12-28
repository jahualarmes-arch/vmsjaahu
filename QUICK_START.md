# 🚀 GUIA RÁPIDO - INTELBRAS VMS PRO

## ⚡ Instalação Rápida (5 minutos)

### Windows

1. **Instale Node.js**
   - Download: https://nodejs.org
   - Escolha a versão LTS
   - Siga o instalador (Next, Next, Install)

2. **Instale FFmpeg**
   - Download: https://www.gyan.dev/ffmpeg/builds/ffmpeg-release-essentials.zip
   - Extraia para `C:\ffmpeg`
   - Adicione ao PATH do sistema

3. **Execute o VMS**
   ```cmd
   cd intelbras-vms-pro
   npm install
   npm start
   ```

### Linux (Ubuntu/Debian)

```bash
# Instalar dependências
sudo apt update
sudo apt install nodejs npm ffmpeg -y

# Executar VMS
cd intelbras-vms-pro
npm install
npm start
```

---

## 🎯 Primeiro Uso (3 passos)

### Passo 1: Adicionar Câmera Manual

1. Abra o VMS
2. Clique em **"+ Adicionar"** no painel esquerdo
3. Preencha:
   - **Nome**: Câmera Garagem
   - **IP**: 192.168.1.100 (IP da sua câmera)
   - **Porta HTTP**: 80
   - **Porta RTSP**: 554
   - **Usuário**: admin
   - **Senha**: (sua senha)
   - **Canal**: 1
4. Clique em **"Adicionar"**

### Passo 2: Busca Automática (Recomendado)

1. Clique no ícone de **busca** 🔍
2. Aguarde 5 segundos
3. Sistema mostrará todas as câmeras Intelbras na rede
4. Digite a senha para cada uma
5. Pronto! Todas adicionadas automaticamente

### Passo 3: Visualizar

1. Escolha o layout (1, 4, 9 ou 16 câmeras)
2. Clique em um slot vazio
3. Selecione a câmera
4. Assista!

---

## 🔌 Configuração de Rede

### Descobrir IP da Câmera

**Opção 1: Config Tool Intelbras**
- Use o software oficial Intelbras para encontrar dispositivos

**Opção 2: Roteador**
- Acesse seu roteador (geralmente 192.168.1.1)
- Veja dispositivos conectados
- Procure por "IPC" ou "NVR"

**Opção 3: App de Rede**
- Use "Angry IP Scanner" ou "Advanced IP Scanner"
- Escaneie 192.168.1.1 até 192.168.1.254
- Procure portas 80, 554, 37777

### Portas Padrão Intelbras

- **HTTP**: 80
- **RTSP**: 554  
- **P2P**: 37777
- **ONVIF**: 80

---

## 🎥 URLs de Acesso Direto

### Câmera IP Intelbras

**Stream Principal (Alta Qualidade):**
```
rtsp://admin:senha@192.168.1.100:554/cam/realmonitor?channel=1&subtype=0
```

**Stream Secundário (Baixa Qualidade):**
```
rtsp://admin:senha@192.168.1.100:554/cam/realmonitor?channel=1&subtype=1
```

### Gravador (NVR/DVR)

Mesmo padrão, apenas mude o canal:
- Canal 1: `channel=1`
- Canal 2: `channel=2`
- ...
- Canal 16: `channel=16`

---

## 🤖 Ativar IA

1. Na barra de ferramentas superior, marque:
   - ☑️ **Detecção de Movimento** (já ativo)
   - ☑️ **Pessoas** (detecta pessoas)
   - ☑️ **Veículos** (detecta carros, motos)

2. Veja os eventos na aba **"Eventos"**

---

## 📱 Acesso Remoto (Internet)

### Configurar Port Forwarding

1. Acesse seu roteador (192.168.1.1)
2. Encontre "Port Forwarding" ou "Redirecionamento de Porta"
3. Adicione:
   - **Porta Externa**: 8080 → **Interna**: 8080 (HTTP)
   - **Porta Externa**: 37777 → **Interna**: 37777 (P2P)

4. Descubra seu IP público: https://meuip.com.br

5. Acesse de fora: `http://SEU_IP_PUBLICO:8080`

### Usar DDNS (IP Dinâmico)

Se seu IP muda, use DDNS gratuito:
- No-IP: https://www.noip.com
- DynDNS
- Duck DNS

---

## ⚙️ Senhas Padrão Intelbras

**Câmeras:**
- Usuário: `admin`
- Senha: `admin` ou vazio (em branco)
- Ou: últimos 6 dígitos do SN (serial number)

**Gravadores:**
- Usuário: `admin`  
- Senha: `admin` ou `12345` ou `123456`

**⚠️ IMPORTANTE:** Troque a senha padrão por segurança!

---

## 🆘 Problemas Comuns

### "Não consigo conectar na câmera"

✅ **Solução:**
1. Ping no IP: `ping 192.168.1.100`
2. Se não responder, verifique cabos e energia
3. Tente acessar pelo navegador: `http://192.168.1.100`
4. Verifique usuário/senha

### "Stream não carrega"

✅ **Solução:**
1. Teste no VLC: Mídia → Abrir Fluxo de Rede
2. Cole a URL RTSP completa
3. Se funcionar no VLC mas não no VMS, reinstale FFmpeg

### "Busca automática não acha nada"

✅ **Solução:**
1. Certifique-se que PC e câmeras estão na mesma rede
2. Desative firewall temporariamente
3. Use cabo de rede (Wi-Fi pode bloquear broadcast)

---

## 💡 Dicas Pro

### Melhor Performance

- Use Stream Secundário (subtype=1) se tiver muitas câmeras
- Limite a 9 câmeras simultâneas em PCs fracos
- Grave em 720p ao invés de 1080p para economizar espaço

### Organização

- Nomeie as câmeras por localização: "Garagem", "Portão", "Quintal"
- Use cores/ícones para identificar rapidamente
- Crie layouts salvos para diferentes propósitos

### Segurança

- Mude senhas padrão
- Use senhas fortes
- Não exponha porta 80 diretamente na internet
- Use VPN para acesso remoto seguro

---

## 🎓 Compatibilidade

### ✅ Testado e Funciona

**Câmeras:**
- Intelbras VIP (todas as séries)
- Intelbras VHD
- Intelbras VIP Flex

**Gravadores:**
- Intelbras MHDX
- Intelbras NVD
- Intelbras DVR

**Outros:**
- Qualquer dispositivo com protocolo Dahua
- Dispositivos ONVIF genéricos

---

## 📞 Suporte

**Problemas?**
1. Verifique o README.md completo
2. Teste com VLC primeiro
3. Confira se FFmpeg está instalado: `ffmpeg -version`

---

🎯 **Aproveite seu novo sistema VMS profissional!**
