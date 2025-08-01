@echo off
chcp 65001 >nul
echo 正在啟動開發模式...
cd /d "%~dp0"

REM 檢查 React 開發服務器是否已在運行
echo 檢查開發服務器狀態...
netstat -an | find "3000" >nul
if errorlevel 1 (
    echo 啟動 React 開發服務器...
    start "React Dev Server" cmd /c "npm start"
    echo 等待開發服務器啟動...
    timeout /t 8 >nul
) else (
    echo React 開發服務器已在運行
)

REM 設定環境變數並啟動 Electron
echo 啟動 Electron 視窗...
set ELECTRON_IS_DEV=true
set NODE_ENV=development
echo 環境變數設定完成
echo ELECTRON_IS_DEV=%ELECTRON_IS_DEV%
echo NODE_ENV=%NODE_ENV%

npx electron .

echo.
echo 如果視窗沒有顯示，請檢查控制台輸出的錯誤訊息
pause