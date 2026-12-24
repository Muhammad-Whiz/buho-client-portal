@echo off
title Buho Client Portal
cd /d "%~dp0"
echo Buho Client Portal - Buhu Labs
where node >nul 2>nul || (echo Node.js required: https://nodejs.org && exit /b 1)
echo Starting on http://localhost:4173
start "" http://localhost:4173
node server.js
