@echo off
echo ========================================
echo  INTELBRAS VMS PRO - Instalador
echo ========================================
echo.

REM Verificar Node.js
echo [1/4] Verificando Node.js...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERRO: Node.js nao encontrado!
    echo.
    echo Por favor, instale o Node.js de https://nodejs.org
    echo Escolha a versao LTS e execute este script novamente.
    pause
    exit /b 1
)
echo OK - Node.js instalado

REM Verificar FFmpeg
echo [2/4] Verificando FFmpeg...
ffmpeg -version >nul 2>&1
if %errorlevel% neq 0 (
    echo AVISO: FFmpeg nao encontrado!
    echo O streaming pode nao funcionar corretamente.
    echo.
    echo Baixe FFmpeg de: https://www.gyan.dev/ffmpeg/builds/
    echo Extraia para C:\ffmpeg e adicione ao PATH
    echo.
    pause
) else (
    echo OK - FFmpeg instalado
)

REM Instalar dependencias
echo [3/4] Instalando dependencias...
call npm install
if %errorlevel% neq 0 (
    echo ERRO: Falha ao instalar dependencias
    pause
    exit /b 1
)
echo OK - Dependencias instaladas

REM Criar pastas
echo [4/4] Criando estrutura de pastas...
if not exist "data" mkdir data
if not exist "recordings" mkdir recordings
if not exist "snapshots" mkdir snapshots
echo OK - Pastas criadas

echo.
echo ========================================
echo  INSTALACAO CONCLUIDA!
echo ========================================
echo.
echo Para iniciar o VMS Pro, execute:
echo   npm start
echo.
echo Ou simplesmente clique duas vezes em:
echo   RUN_VMS.bat
echo.
pause
