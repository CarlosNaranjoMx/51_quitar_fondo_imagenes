# 🐍 Configuración de Python para Quitar Fondo de Imágenes

## 📋 Requisitos Previos

Esta aplicación requiere **Python** y las librerías **rembg** y **pillow** para funcionar correctamente.

## 🚀 Instalación Rápida

```bash
# 1. Instalar dependencias Node.js
npm install

# 2. Instalar dependencias Python
npm run setup-python

# 3. Verificar instalación Python
npm run test-python

# 4. Ejecutar aplicación
npm start
```

## 🐍 Instalación Detallada de Python

### Windows
1. **Descargar Python** desde [python.org](https://www.python.org/downloads/)
2. **Durante la instalación**, marcar la opción **"Add Python to PATH"**
3. **Verificar instalación** abriendo CMD y ejecutando:
   ```cmd
   python --version
   ```

### Linux (Ubuntu/Debian)
```bash
sudo apt update
sudo apt install python3 python3-pip
```

### macOS
```bash
# Usando Homebrew (recomendado)
brew install python

# O descargar desde python.org
```

## 📦 Instalación de Dependencias Python

### Opción 1: Script automático (Recomendado)
```bash
npm run setup-python
```

### Opción 2: Instalación manual
```bash
pip install rembg pillow
```

### Opción 3: Desde requirements.txt
```bash
pip install -r requirements.txt
```

## ✅ Verificar Instalación

**Verificar Python:**
```bash
python --version
```

**Verificar rembg:**
```bash
python -c "import rembg; print('rembg instalado correctamente')"
```

**Verificar desde npm:**
```bash
npm run test-python
```

## 🚨 Solución de Problemas

### ❌ Error: 'python' no reconocido
**Windows:**
- Reinstalar Python marcando "Add to PATH"
- O agregar manualmente Python al PATH del sistema

**Linux/Mac:**
- Usar `python3` en lugar de `python`
- Instalar python3: `sudo apt install python3`

### ❌ Error: pip no encontrado
```bash
# Windows
python -m ensurepip --upgrade

# Linux
sudo apt install python3-pip

# macOS
python3 -m ensurepip --upgrade
```

### ❌ Error: No module named 'rembg'
```bash
# Reinstalar dependencias
pip install rembg pillow

# Con python3
python3 -m pip install rembg pillow

# Solo para usuario actual (sin permisos admin)
pip install --user rembg pillow
```

### ❌ Error de permisos
```bash
# Instalar solo para usuario actual
pip install --user rembg pillow

# En Linux/Mac con sudo (no recomendado)
sudo pip install rembg pillow
```

### ❌ Error de memoria al procesar
- Las imágenes muy grandes pueden requerir más RAM
- Reducir el tamaño de la imagen antes de procesar
- Cerrar otras aplicaciones que consuman memoria

### ❌ Primera ejecución lenta
- `rembg` descarga modelos de IA (~176MB) en el primer uso
- Las siguientes ejecuciones serán mucho más rápidas
- Asegúrese de tener conexión a internet estable

## 🔧 Configuración Avanzada

### Usar Python3 específicamente
Si su sistema usa `python3` en lugar de `python`, modifique `main.js`:

```javascript
// Cambiar esta línea:
const pythonProcess = spawn('python', [pythonScript, imagePath, outputPath]);

// Por esta:
const pythonProcess = spawn('python3', [pythonScript, imagePath, outputPath]);
```

### Optimización para GPU (Opcional)
Para mejor rendimiento con GPU compatible:
```bash
pip install torch torchvision --index-url https://download.pytorch.org/whl/cu118
```

### Entorno Virtual (Recomendado)
```bash
# Crear entorno virtual
python -m venv venv

# Activar entorno virtual
# Windows:
venv\Scripts\activate
# Linux/Mac:
source venv/bin/activate

# Instalar dependencias
pip install rembg pillow

# Desactivar entorno virtual
deactivate
```

## 📊 Modelos de IA Disponibles

El script Python puede usar diferentes modelos. Para cambiar el modelo, edite `remove_background.py`:

```python
from rembg import remove, new_session

# Modelos disponibles:
# - u2net (default): General, 176MB
# - u2netp: Ligero, 4MB  
# - silueta: Para contornos, 43MB
# - isnet-general-use: Alta precisión, 173MB

session = new_session('u2net')  # Cambiar aquí
output_data = remove(input_data, session=session)
```

## 🎯 Prueba Manual

Para probar el script Python directamente:

```bash
# Navegar al directorio del proyecto
cd "D:\resources_psycho\resources_github\repos_publicos\51_quitar_fondo_imagenes"

# Ejecutar script con imagen de prueba
python remove_background.py "ruta/a/imagen.jpg" "ruta/salida/imagen_sin_fondo.png"
```

## 📝 Notas Importantes

- **Python debe estar en PATH** para que Electron pueda encontrarlo
- **Primera ejecución** puede tardar más por descarga de modelos
- **Conexión a internet** requerida solo para la primera ejecución
- **Formato de salida** siempre será PNG para soportar transparencia
- **Tamaño recomendado** de imagen: menor a 10MB para mejor rendimiento

## 🆘 Obtener Ayuda

Si continúan los problemas:

1. **Verificar versiones:**
   ```bash
   python --version
   pip --version
   node --version
   npm --version
   ```

2. **Logs detallados:**
   ```bash
   npm run dev
   # Luego abrir DevTools (F12) para ver errores
   ```

3. **Reinstalación completa:**
   ```bash
   # Limpiar cache npm
   npm cache clean --force
   
   # Reinstalar dependencias
   npm run setup-all
   ```

---

💡 **Tip**: Para evitar problemas, se recomienda usar un entorno virtual de Python para este proyecto.
