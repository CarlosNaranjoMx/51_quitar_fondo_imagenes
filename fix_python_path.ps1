# Script para hacer Python 3.10 la versión por defecto
# Ejecutar como Administrador

Write-Host "🔧 Configurando Python 3.10 como versión por defecto..." -ForegroundColor Yellow

# Obtener PATH actual
$currentPath = [Environment]::GetEnvironmentVariable("Path", "Machine")
$pathArray = $currentPath -split ";"

# Separar rutas de Python
$python310Paths = $pathArray | Where-Object { $_ -like "*Python310*" }
$python313Paths = $pathArray | Where-Object { $_ -like "*Python313*" }
$otherPaths = $pathArray | Where-Object { $_ -notlike "*Python3*" }

# Reordenar: Python 3.10 primero, luego Python 3.13, luego el resto
$newPathArray = @()
$newPathArray += $python310Paths
$newPathArray += $otherPaths
$newPathArray += $python313Paths

# Reconstruir PATH
$newPath = ($newPathArray | Where-Object { $_ -ne "" }) -join ";"

# Establecer nuevo PATH
try {
    [Environment]::SetEnvironmentVariable("Path", $newPath, "Machine")
    Write-Host "✅ PATH actualizado exitosamente" -ForegroundColor Green
    Write-Host "🔄 Reinicia la terminal para ver los cambios" -ForegroundColor Cyan
} catch {
    Write-Host "❌ Error: Ejecuta PowerShell como Administrador" -ForegroundColor Red
}

# Mostrar orden actual
Write-Host "`n📋 Orden actual de Python en PATH:" -ForegroundColor Yellow
$python310Paths | ForEach-Object { Write-Host "  ✅ $_" -ForegroundColor Green }
$python313Paths | ForEach-Object { Write-Host "  📝 $_" -ForegroundColor White }
