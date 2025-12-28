#!/bin/bash

echo "========================================"
echo " INTELBRAS VMS PRO - Instalador Linux"
echo "========================================"
echo ""

# Verificar Node.js
echo "[1/4] Verificando Node.js..."
if ! command -v node &> /dev/null; then
    echo "ERRO: Node.js não encontrado!"
    echo ""
    echo "Instalando Node.js..."
    
    # Detectar distribuição
    if [ -f /etc/debian_version ]; then
        # Debian/Ubuntu
        sudo apt update
        sudo apt install -y nodejs npm
    elif [ -f /etc/redhat-release ]; then
        # RedHat/CentOS/Fedora
        sudo yum install -y nodejs npm
    else
        echo "Distribuição não suportada automaticamente."
        echo "Por favor, instale Node.js manualmente: https://nodejs.org"
        exit 1
    fi
else
    echo "✓ Node.js instalado: $(node --version)"
fi

# Verificar FFmpeg
echo "[2/4] Verificando FFmpeg..."
if ! command -v ffmpeg &> /dev/null; then
    echo "FFmpeg não encontrado. Instalando..."
    
    if [ -f /etc/debian_version ]; then
        sudo apt install -y ffmpeg
    elif [ -f /etc/redhat-release ]; then
        sudo yum install -y ffmpeg
    fi
else
    echo "✓ FFmpeg instalado: $(ffmpeg -version | head -n1)"
fi

# Instalar dependências
echo "[3/4] Instalando dependências do projeto..."
npm install
if [ $? -ne 0 ]; then
    echo "ERRO: Falha ao instalar dependências"
    exit 1
fi
echo "✓ Dependências instaladas"

# Criar pastas
echo "[4/4] Criando estrutura de pastas..."
mkdir -p data recordings snapshots
chmod +x run_vms.sh
echo "✓ Estrutura criada"

echo ""
echo "========================================"
echo " INSTALAÇÃO CONCLUÍDA!"
echo "========================================"
echo ""
echo "Para iniciar o VMS Pro, execute:"
echo "  npm start"
echo ""
echo "Ou simplesmente:"
echo "  ./run_vms.sh"
echo ""
