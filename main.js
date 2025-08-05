const { app, BrowserWindow, ipcMain, dialog, shell } = require('electron');
const path = require('path');
const fs = require('fs');
const { spawn } = require('child_process');

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      enableRemoteModule: false,
      preload: path.join(__dirname, 'preload.js')
    },
    icon: path.join(__dirname, 'icon.png'),
    show: false,
    titleBarStyle: 'default'
  });

  mainWindow.loadFile('index.html');

  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
  });

  // Abrir DevTools en modo desarrollo
  if (process.argv.includes('--dev')) {
    mainWindow.webContents.openDevTools();
  }
}

// Manejar selección de archivo de imagen
ipcMain.handle('select-image', async () => {
  try {
    const result = await dialog.showOpenDialog(mainWindow, {
      title: 'Seleccionar imagen',
      filters: [
        {
          name: 'Imágenes',
          extensions: ['jpg', 'jpeg', 'png', 'bmp', 'tiff', 'webp']
        }
      ],
      properties: ['openFile']
    });

    if (!result.canceled && result.filePaths.length > 0) {
      const imagePath = result.filePaths[0];
      
      // Leer la imagen y convertirla a base64 para mostrar en la interfaz
      const imageBuffer = fs.readFileSync(imagePath);
      const base64Image = imageBuffer.toString('base64');
      const mimeType = getMimeType(imagePath);
      
      return {
        success: true,
        path: imagePath,
        filename: path.basename(imagePath),
        base64: `data:${mimeType};base64,${base64Image}`
      };
    }
    
    return { success: false, message: 'No se seleccionó ninguna imagen' };
  } catch (error) {
    console.error('Error seleccionando imagen:', error);
    return { success: false, message: error.message };
  }
});

// Manejar selección de directorio de salida
ipcMain.handle('select-output-directory', async () => {
  try {
    const result = await dialog.showOpenDialog(mainWindow, {
      title: 'Seleccionar directorio de salida',
      properties: ['openDirectory']
    });

    if (!result.canceled && result.filePaths.length > 0) {
      return {
        success: true,
        path: result.filePaths[0]
      };
    }
    
    return { success: false, message: 'No se seleccionó ningún directorio' };
  } catch (error) {
    console.error('Error seleccionando directorio:', error);
    return { success: false, message: error.message };
  }
});

// Procesar imagen para quitar fondo usando Python
ipcMain.handle('remove-background', async (event, { imagePath, outputDir }) => {
  return new Promise((resolve) => {
    try {
      // Generar nombre de archivo de salida
      const originalName = path.parse(imagePath).name;
      const outputPath = path.join(outputDir, `${originalName}_sin_fondo.png`);
      
      // Ruta al script de Python
      const pythonScript = path.join(__dirname, 'remove_background.py');
      
      // Verificar que el script de Python existe
      if (!fs.existsSync(pythonScript)) {
        resolve({
          success: false,
          message: 'Script de Python no encontrado. Asegúrese de que remove_background.py existe en la carpeta del proyecto.'
        });
        return;
      }

      console.log('Ejecutando Python script:', pythonScript);
      console.log('Input:', imagePath);
      console.log('Output:', outputPath);

      // Ejecutar script de Python (usando ruta específica como respaldo)
      const pythonCmd = process.platform === 'win32' ? 'python' : 'python3';
      const pythonProcess = spawn(pythonCmd, [pythonScript, imagePath, outputPath], {
        cwd: __dirname
      });
      
      let outputData = '';
      let errorData = '';

      pythonProcess.stdout.on('data', (data) => {
        outputData += data.toString();
      });

      pythonProcess.stderr.on('data', (data) => {
        errorData += data.toString();
        console.error('Python stderr:', data.toString());
      });

      pythonProcess.on('close', (code) => {
        console.log('Python process closed with code:', code);
        console.log('Python stdout:', outputData);
        
        if (code !== 0) {
          let errorMessage = 'Error en el procesamiento con Python';
          
          if (errorData.includes('ModuleNotFoundError') || errorData.includes('No module named')) {
            errorMessage = 'Error: rembg no está instalado. Ejecute: pip install rembg pillow';
          } else if (errorData.includes('Permission denied')) {
            errorMessage = 'Error de permisos. Verifique que tiene acceso de escritura al directorio de salida.';
          } else if (errorData) {
            errorMessage = `Error de Python: ${errorData}`;
          }
          
          resolve({
            success: false,
            message: errorMessage
          });
          return;
        }

        try {
          // Parsear respuesta JSON del script de Python
          const result = JSON.parse(outputData.trim());
          
          if (result.success) {
            // Leer la imagen procesada para mostrar preview
            if (fs.existsSync(result.output_path)) {
              const processedBuffer = fs.readFileSync(result.output_path);
              const base64Result = processedBuffer.toString('base64');
              
              resolve({
                success: true,
                outputPath: result.output_path,
                filename: path.basename(result.output_path),
                base64: `data:image/png;base64,${base64Result}`,
                message: result.message
              });
            } else {
              resolve({
                success: false,
                message: 'El archivo procesado no se encontró en la ubicación esperada.'
              });
            }
          } else {
            resolve({
              success: false,
              message: result.error || 'Error desconocido en el procesamiento'
            });
          }
        } catch (parseError) {
          console.error('Error parsing Python output:', parseError);
          resolve({
            success: false,
            message: `Error parseando respuesta de Python: ${parseError.message}. Output: ${outputData}`
          });
        }
      });

      pythonProcess.on('error', (error) => {
        console.error('Error launching Python process:', error);
        let errorMessage = `Error ejecutando Python: ${error.message}`;
        
        if (error.code === 'ENOENT') {
          errorMessage = 'Python no está instalado o no está disponible en PATH. Instale Python desde python.org';
        }
        
        resolve({
          success: false,
          message: errorMessage
        });
      });

    } catch (error) {
      console.error('Unexpected error:', error);
      resolve({
        success: false,
        message: `Error inesperado: ${error.message}`
      });
    }
  });
});

// Abrir ubicación del archivo
ipcMain.handle('open-file-location', async (event, filePath) => {
  try {
    shell.showItemInFolder(filePath);
    return { success: true };
  } catch (error) {
    console.error('Error abriendo ubicación:', error);
    return { success: false, message: error.message };
  }
});

// Función auxiliar para obtener el tipo MIME
function getMimeType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const mimeTypes = {
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.bmp': 'image/bmp',
    '.tiff': 'image/tiff',
    '.webp': 'image/webp'
  };
  return mimeTypes[ext] || 'image/jpeg';
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

// Manejar errores no capturados
process.on('uncaughtException', (error) => {
  console.error('Error no capturado:', error);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Rechazo no manejado en:', promise, 'razón:', reason);
});
