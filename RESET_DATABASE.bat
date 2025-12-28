@echo off
echo ========================================
echo   Intelbras VMS Pro - Reset Database
echo ========================================
echo.
echo ATENCAO: Este script vai apagar TODAS as cameras
echo e configuracoes salvas no sistema!
echo.
set /p confirm="Deseja continuar? (S/N): "
if /i "%confirm%" NEQ "S" (
    echo Operacao cancelada.
    pause
    exit /b
)

echo.
echo Apagando banco de dados antigo...
if exist "data\vms.db" (
    del /f /q "data\vms.db"
    echo Banco de dados apagado com sucesso!
) else (
    echo Banco de dados nao encontrado - sera criado novo ao iniciar.
)

echo.
echo Pronto! Inicie o VMS Pro novamente para criar um novo banco.
echo.
pause
