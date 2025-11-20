#!/bin/bash

echo "===================================="
echo "  儿童算术闯关游戏"
echo "  启动服务器..."
echo "===================================="
echo ""

# 检查 Python 3
if command -v python3 &> /dev/null; then
    echo "使用 Python 3 启动本地服务器..."
    echo "请在浏览器访问: http://localhost:8000"
    echo ""
    echo "按 Ctrl+C 停止服务器"
    echo "===================================="
    echo ""
    
    # 在后台打开浏览器
    sleep 2 && (xdg-open http://localhost:8000 2>/dev/null || open http://localhost:8000 2>/dev/null) &
    
    python3 -m http.server 8000
    
# 检查 Python 2
elif command -v python &> /dev/null; then
    echo "使用 Python 启动本地服务器..."
    echo "请在浏览器访问: http://localhost:8000"
    echo ""
    echo "按 Ctrl+C 停止服务器"
    echo "===================================="
    echo ""
    
    # 在后台打开浏览器
    sleep 2 && (xdg-open http://localhost:8000 2>/dev/null || open http://localhost:8000 2>/dev/null) &
    
    python -m SimpleHTTPServer 8000
    
else
    echo "Python 未安装，直接打开 HTML 文件..."
    xdg-open index.html 2>/dev/null || open index.html 2>/dev/null || start index.html
fi

