@echo off
chcp 65001 >nul
cls
echo ============================================
echo  Sistema de Gestão de Mentorias
echo  Instituto Organização
echo ============================================
echo.

echo [1/4] Verificando Node.js...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js não encontrado!
    echo.
    echo Por favor, instale o Node.js primeiro:
    echo https://nodejs.org
    echo.
    pause
    exit /b 1
)
echo ✅ Node.js encontrado!
node --version
npm --version
echo.

echo [2/4] Limpando instalações antigas...
if exist node_modules (
    echo Removendo node_modules...
    rmdir /s /q node_modules
)
if exist package-lock.json (
    echo Removendo package-lock.json...
    del package-lock.json
)
if exist .next (
    echo Removendo .next...
    rmdir /s /q .next
)
echo ✅ Limpeza concluída!
echo.

echo [3/4] Instalando dependências...
echo Isso pode levar alguns minutos...
echo.
npm install
if %errorlevel% neq 0 (
    echo.
    echo ❌ Erro ao instalar dependências!
    echo Tente rodar manualmente: npm install --legacy-peer-deps
    echo.
    pause
    exit /b 1
)
echo.
echo ✅ Dependências instaladas com sucesso!
echo.

echo [4/4] Configuração completa!
echo.
echo ============================================
echo  ✅ INSTALAÇÃO CONCLUÍDA!
echo ============================================
echo.
echo Para iniciar o sistema, execute:
echo   npm run dev
echo.
echo Depois acesse no navegador:
echo   http://localhost:3000
echo.
echo ============================================
pause

