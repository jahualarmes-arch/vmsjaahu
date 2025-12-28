# 📺 GUIA COMPLETO - GRAVADORES E CLOUD P2P

## 🎯 Como Adicionar Gravador (DVR/NVR)

### Método 1: Por IP/Porta (Rede Local)

1. **Abra o VMS** e clique em **"+ Adicionar"**

2. **Escolha o método**: IP/Porta (Rede Local)

3. **Selecione o tipo**: Gravador (NVR/DVR)

4. **Preencha os dados**:
   - **Nome**: Gravador Garagem
   - **IP**: 192.168.1.153 (seu gravador)
   - **Porta HTTP**: 80
   - **Porta RTSP**: 554
   - **Usuário**: admin
   - **Senha**: (sua senha)
   - **Número de Canais**: 8 (ou 4, 16, 32)

5. **Clique em "Adicionar"**

6. **Pronto!** O sistema vai adicionar TODOS os 8 canais automaticamente:
   - Gravador Garagem - Canal 1
   - Gravador Garagem - Canal 2
   - Gravador Garagem - Canal 3
   - ... até Canal 8

---

### Método 2: Cloud Intelbras P2P (Número de Série) ⭐

**🌟 NOVO! Adicione gravadores de QUALQUER LUGAR usando apenas o número de série!**

1. **Abra o VMS** e clique em **"+ Adicionar"**

2. **Escolha o método**: Cloud P2P (Número de Série)

3. **Pegue o número de série** do seu gravador:
   - Está na **etiqueta** do aparelho
   - Ou no **menu do DVR/NVR**: Sistema → Informações
   - Exemplo: **NVD1108ABCD1234**

4. **Preencha**:
   - **Número de Série**: NVD1108ABCD1234
   - **Senha**: (senha do admin)
   - ☑️ Detectar canais automaticamente

5. **Clique em "Adicionar"**

6. **Selecione os canais** que você quer visualizar:
   - O sistema mostra TODOS os canais do gravador
   - Marque os que você quer (pode marcar todos)
   - Clique em "Adicionar Selecionados"

7. **PRONTO!** Seu gravador está conectado via Cloud P2P!
   - Funciona de QUALQUER LUGAR (internet)
   - Não precisa configurar rede/portas
   - Conexão segura e criptografada

---

## 🔢 Detectar Número de Canais Automaticamente

O VMS detecta automaticamente quantos canais seu gravador tem pelo número de série:

| Número de Série | Canais Detectados |
|-----------------|-------------------|
| NVD**11**04...  | 4 canais          |
| NVD**11**08...  | 8 canais          |
| MHDX**11**16... | 16 canais         |
| NVD**31**32...  | 32 canais         |

**Exemplos de números de série:**
- NVD1108ABCD1234 → 8 canais
- MHDX1116XYZW5678 → 16 canais
- NVD3132QWER9012 → 32 canais

---

## 🎥 Visualizar Canais do Gravador

### Opção 1: Visualizar Canal Específico

1. No **painel esquerdo**, você verá:
   ```
   📹 Gravador Garagem - Canal 1
   📹 Gravador Garagem - Canal 2
   📹 Gravador Garagem - Canal 3
   ...
   ```

2. Clique em **"Visualizar"** no canal que deseja

3. O vídeo aparece no grid principal

### Opção 2: Visualizar Todos os Canais

1. Escolha layout **9** ou **16** câmeras

2. Clique em cada slot vazio

3. Selecione os canais na ordem:
   - Slot 1 → Canal 1
   - Slot 2 → Canal 2
   - Slot 3 → Canal 3
   - ...

4. **Dica**: Use o layout **9** para gravador de 8 canais!

---

## 🌐 Cloud P2P vs IP/Porta

### Quando usar Cloud P2P:
✅ Acesso remoto (internet)  
✅ Não tem acesso à rede local  
✅ Quer facilidade (sem configurar portas)  
✅ Conexão segura  
✅ Gravador em outro local  

### Quando usar IP/Porta:
✅ Mesma rede local (casa/empresa)  
✅ Máxima velocidade  
✅ Controle total da conexão  
✅ Não depende de servidores externos  

**💡 Dica:** Você pode adicionar o MESMO gravador pelos 2 métodos!

---

## 📍 Exemplo Completo

**Cenário**: Tenho um gravador Intelbras MHDX1116 (16 canais) na loja

### Passo a Passo:

1. **Adicionar por Cloud P2P**:
   ```
   Número de Série: MHDX1116LOJA2024
   Senha: minhasenha123
   ```

2. **Sistema detecta**: 16 canais

3. **Seleciono canais importantes**:
   - ☑️ Canal 1 - Entrada Principal
   - ☑️ Canal 2 - Caixa
   - ☑️ Canal 5 - Estoque
   - ☑️ Canal 8 - Estacionamento
   - ☐ Canal 3 (não preciso)
   - ☐ Canal 4 (não preciso)
   - ...

4. **Resultado**: 4 câmeras adicionadas:
   ```
   📹 Gravador Loja - Canal 1
   📹 Gravador Loja - Canal 2  
   📹 Gravador Loja - Canal 5
   📹 Gravador Loja - Canal 8
   ```

5. **Visualizo no layout 4 câmeras** simultaneamente!

---

## ⚠️ Solução de Problemas

### "Dispositivo não encontrado no Cloud"

✅ **Solução:**
1. Verifique se o número de série está CORRETO
2. Verifique se o gravador está ONLINE
3. Confirme que o Cloud está ativado no gravador:
   - Menu → Rede → P2P/Cloud → Habilitar

### "Senha incorreta"

✅ **Solução:**
- Use a senha do usuário **admin** do gravador
- Não é a senha do app Intelbras Cloud
- Senhas padrão: admin, 12345, 123456

### "Canais não aparecem"

✅ **Solução:**
1. Marque "Detectar canais automaticamente"
2. Ou adicione manualmente por IP escolhendo o número de canais

### "Vídeo não carrega"

✅ **Solução:**
1. Verifique se a câmera está conectada naquele canal do gravador
2. No menu do gravador, veja se o canal está ativo
3. Tente outro canal para testar

---

## 🎯 Dicas Profissionais

### Organização

**Nomeie os canais de forma clara:**
- ❌ "Canal 1", "Canal 2", "Canal 3"
- ✅ "Entrada", "Caixa", "Estoque", "Garagem"

**Como renomear:**
1. Clique com botão direito no canal
2. Selecione "Renomear"
3. Digite o novo nome

### Performance

**Para visualizar muitos canais:**
- Use **Stream Secundário** (subtype=1) para economizar banda
- Layout 9 ou 16: ~30-40% menos CPU que individual
- Desative IA nos canais menos importantes

### Layouts Salvos

**Crie layouts personalizados:**
1. Configure as câmeras nos slots
2. Menu → Salvar Layout → "Loja Completa"
3. Próxima vez: Menu → Layouts → "Loja Completa"

---

## 📊 Compatibilidade Testada

### Gravadores Intelbras:
- ✅ MHDX 1004 / 1008 / 1016 / 1032
- ✅ NVD 1108 / 1116 / 3132 / 5132
- ✅ DVR Intelbras (modelos antigos)
- ✅ HVR (híbridos analógico + IP)

### Câmeras nos Canais:
- ✅ Analógicas (AHD, TVI, CVI)
- ✅ IP (conectadas no NVR)
- ✅ Híbridas

### Cloud P2P:
- ✅ Todos os modelos 2018+
- ⚠️ Modelos antigos: use IP/Porta

---

## 🆘 Suporte Rápido

**Precisa de ajuda?**

1. Pressione **F12** (abrir console)
2. Veja os erros em vermelho
3. Anote a mensagem
4. Reporte o problema

**Teste de Conexão:**
```
Ping: ping 192.168.1.153
RTSP: rtsp://admin:senha@IP:554/cam/realmonitor?channel=1&subtype=0
```

---

🎉 **Aproveite seu sistema VMS profissional com suporte completo a gravadores!**
