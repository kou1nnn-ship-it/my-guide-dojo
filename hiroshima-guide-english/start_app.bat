@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo ========================================================
echo   広島ガイド 毎朝ニュース＆語学ステップアップ道場
echo   Windows標準機能で起動中 (http://127.0.0.1:8765/)
echo ========================================================
echo.
echo [1/2] 最新ニュースの取得を試みます（ネット接続時）...
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0scripts\fetch_news.ps1"
echo.
echo [2/2] ブラウザでアプリを開きます...
start "" "http://127.0.0.1:8765/"
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0scripts\local_server.ps1" -Port 8765
pause
