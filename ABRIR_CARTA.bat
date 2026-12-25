@echo off
title Abriendo Carta
python server.py

if %errorlevel% neq 0 (
    echo.
    echo No se encontro Python. Debes descargar python y configurar el path.
    pause
)
