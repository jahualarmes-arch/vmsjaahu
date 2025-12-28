# Correções Aplicadas - Intelbras VMS Pro

## Correção: Erro "NOT NULL constraint failed: cameras.ip"

### Problema
Quando dispositivos eram adicionados via Cloud P2P (usando número de série), o sistema tentava salvar câmeras sem IP definido, resultando em erro de constraint do SQLite.

### Causa
O banco de dados tinha `ip TEXT NOT NULL` na tabela `cameras`, mas dispositivos P2P Cloud não necessariamente têm IP local.

### Solução Aplicada

#### 1. Banco de Dados (backend/database.js)
- Removida constraint NOT NULL da coluna `ip`
- Adicionadas novas colunas:
  - `serial_number TEXT` - Número de série do dispositivo
  - `connection_mode TEXT DEFAULT 'ip'` - Modo de conexão ('ip' ou 'p2p')
- Adicionado sistema de migrações para atualizar bancos existentes

#### 2. Camera Manager (backend/camera-manager.js)
- `addCamera()` agora detecta automaticamente se é conexão P2P ou IP
- Streams são gerados de acordo com o modo de conexão
- Tratamento de erro ao salvar não quebra adição da câmera
- `startStream()` verifica modo de conexão e usa URL apropriada

#### 3. Main Process (main.js)
- Handler `add-device-p2p` agora aceita `localIp` opcional
- Novo handler `add-nvr-channels` para adicionar canais com informações completas

#### 4. Frontend (renderer/app.js)
- Formulário P2P agora tem campo opcional para IP local
- Seletor de canais usa IPC correto para adicionar com todas informações
- Melhor tratamento de erros

#### 5. Interface (renderer/index.html)
- Campo "IP Local (Opcional)" adicionado ao formulário P2P
- Instruções claras sobre quando usar IP local

### Como Usar Agora

#### Opção 1: P2P com IP Local (Recomendado para rede local)
1. Clique em "+ Adicionar"
2. Selecione "Cloud P2P (Número de Série)"
3. Digite o número de série do dispositivo
4. Digite a senha
5. **Informe o IP local** (ex: 192.168.1.153)
6. Clique em "Adicionar"

#### Opção 2: P2P sem IP (Para acesso remoto)
1. Clique em "+ Adicionar"
2. Selecione "Cloud P2P (Número de Série)"
3. Digite o número de série e senha
4. Deixe o IP local em branco
5. O sistema tentará usar relay P2P (em desenvolvimento)

#### Opção 3: Conexão direta por IP
1. Clique em "+ Adicionar"
2. Selecione "IP/Porta Direto"
3. Preencha IP, porta, usuário e senha
4. Selecione tipo (câmera ou gravador)
5. Clique em "Adicionar"

### Se ainda tiver erro

Execute o script `RESET_DATABASE.bat` para resetar o banco de dados:
1. Feche o VMS Pro
2. Execute `RESET_DATABASE.bat`
3. Inicie o VMS Pro novamente
4. Adicione as câmeras novamente

### Arquivos Modificados
- `backend/database.js` - Estrutura do banco e migrações
- `backend/camera-manager.js` - Lógica de adição de câmeras
- `main.js` - Handlers IPC
- `renderer/app.js` - Lógica do frontend
- `renderer/index.html` - Interface do formulário

### Observações
- Câmeras já existentes com IP válido continuarão funcionando
- A migração automática adiciona as novas colunas sem perder dados
- Para streaming P2P real sem IP local, seria necessário implementar servidor relay (TURN)
