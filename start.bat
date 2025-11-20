@echo off
echo ====================================
echo   儿童算术闯关游戏
echo   启动服务器...
echo ====================================
echo.
echo 正在打开游戏...
echo 请在浏览器中访问显示的地址
echo.
echo 按 Ctrl+C 停止服务器
echo ====================================
echo.

REM 尝试使用 Python 3
python --version >nul 2>&1
if %errorlevel% equ 0 (
    echo 使用 Python 启动本地服务器...
    start http://localhost:8000
    python -m http.server 8000
    goto :end
)

REM 如果没有 Python，直接打开 HTML 文件
echo Python 未安装，直接打开 HTML 文件...
start index.html

:end
pause

