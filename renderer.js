// Variables globales
let selectedImagePath = null;
let selectedOutputPath = null;

// Elementos del DOM
const selectImageBtn = document.getElementById('selectImageBtn');
const selectOutputBtn = document.getElementById('selectOutputBtn');
const processBtn = document.getElementById('processBtn');
const clearImageBtn = document.getElementById('clearImageBtn');
const clearOutputBtn = document.getElementById('clearOutputBtn');
const processAnotherBtn = document.getElementById('processAnotherBtn');
const openLocationBtn = document.getElementById('openLocationBtn');

const selectedImageInfo = document.getElementById('selectedImageInfo');
const selectedImageName = document.getElementById('selectedImageName');
const selectedOutputInfo = document.getElementById('selectedOutputInfo');
const selectedOutputPathElement = document.getElementById('selectedOutputPath');

const originalImage = document.getElementById('originalImage');
const originalPlaceholder = document.getElementById('originalPlaceholder');
const resultImage = document.getElementById('resultImage');
const resultPlaceholder = document.getElementById('resultPlaceholder');

const processingStatus = document.getElementById('processingStatus');
const resultsSection = document.getElementById('resultsSection');
const resultFilename = document.getElementById('resultFilename');
const resultPath = document.getElementById('resultPath');

const statusMessage = document.getElementById('statusMessage');

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    setupEventListeners();
    updateProcessButton();
});

function setupEventListeners() {
    // Seleccionar imagen
    selectImageBtn.addEventListener('click', async () => {
        try {
            updateStatus('Seleccionando imagen...');
            const result = await window.electronAPI.selectImage();
            
            if (result.success) {
                selectedImagePath = result.path;
                selectedImageName.textContent = result.filename;
                selectedImageInfo.classList.remove('hidden');
                
                // Mostrar preview de la imagen
                originalImage.src = result.base64;
                originalImage.classList.remove('hidden');
                originalPlaceholder.classList.add('hidden');
                
                updateStatus(`Imagen seleccionada: ${result.filename}`);
                updateProcessButton();
            } else {
                updateStatus(result.message || 'Error seleccionando imagen');
            }
        } catch (error) {
            console.error('Error:', error);
            updateStatus('Error al seleccionar imagen');
        }
    });

    // Limpiar selección de imagen
    clearImageBtn.addEventListener('click', () => {
        clearImageSelection();
    });

    // Seleccionar directorio de salida
    selectOutputBtn.addEventListener('click', async () => {
        try {
            updateStatus('Seleccionando directorio...');
            const result = await window.electronAPI.selectOutputDirectory();
            
            if (result.success) {
                selectedOutputPath = result.path;
                selectedOutputPathElement.textContent = result.path;
                selectedOutputInfo.classList.remove('hidden');
                
                updateStatus(`Directorio seleccionado: ${result.path}`);
                updateProcessButton();
            } else {
                updateStatus(result.message || 'Error seleccionando directorio');
            }
        } catch (error) {
            console.error('Error:', error);
            updateStatus('Error al seleccionar directorio');
        }
    });

    // Limpiar selección de directorio
    clearOutputBtn.addEventListener('click', () => {
        clearOutputSelection();
    });

    // Procesar imagen
    processBtn.addEventListener('click', async () => {
        if (!selectedImagePath || !selectedOutputPath) {
            updateStatus('Por favor seleccione una imagen y un directorio de salida');
            return;
        }

        try {
            // Mostrar estado de procesamiento
            processingStatus.classList.remove('hidden');
            processBtn.disabled = true;
            updateStatus('Procesando imagen...');
            
            // Ocultar resultados anteriores
            resultsSection.classList.add('hidden');
            resultImage.classList.add('hidden');
            resultPlaceholder.classList.remove('hidden');

            const result = await window.electronAPI.removeBackground({
                imagePath: selectedImagePath,
                outputDir: selectedOutputPath
            });

            // Ocultar estado de procesamiento
            processingStatus.classList.add('hidden');
            processBtn.disabled = false;

            if (result.success) {
                // Mostrar imagen resultado
                resultImage.src = result.base64;
                resultImage.classList.remove('hidden');
                resultPlaceholder.classList.add('hidden');
                
                // Mostrar información del resultado
                resultFilename.textContent = result.filename;
                resultPath.textContent = result.outputPath;
                resultsSection.classList.remove('hidden');
                
                updateStatus(result.message);
                
                // Scroll hacia los resultados
                resultsSection.scrollIntoView({ behavior: 'smooth' });
            } else {
                updateStatus(result.message || 'Error procesando imagen');
            }
        } catch (error) {
            console.error('Error:', error);
            processingStatus.classList.add('hidden');
            processBtn.disabled = false;
            updateStatus('Error durante el procesamiento');
        }
    });

    // Procesar otra imagen
    processAnotherBtn.addEventListener('click', () => {
        resetApplication();
    });

    // Abrir ubicación del archivo
    openLocationBtn.addEventListener('click', async () => {
        const pathElement = document.getElementById('resultPath');
        if (pathElement && pathElement.textContent) {
            try {
                await window.electronAPI.openFileLocation(pathElement.textContent);
            } catch (error) {
                console.error('Error abriendo ubicación:', error);
                updateStatus('Error al abrir la ubicación del archivo');
            }
        }
    });

    // Drag and Drop para imágenes
    setupDragAndDrop();
}

function setupDragAndDrop() {
    const dropZones = [originalPlaceholder, document.body];
    
    dropZones.forEach(zone => {
        zone.addEventListener('dragover', (e) => {
            e.preventDefault();
            e.stopPropagation();
        });

        zone.addEventListener('drop', async (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            const files = Array.from(e.dataTransfer.files);
            const imageFile = files.find(file => file.type.startsWith('image/'));
            
            if (imageFile) {
                // Simular selección de archivo
                const reader = new FileReader();
                reader.onload = (event) => {
                    selectedImagePath = imageFile.path || imageFile.name;
                    selectedImageName.textContent = imageFile.name;
                    selectedImageInfo.classList.remove('hidden');
                    
                    originalImage.src = event.target.result;
                    originalImage.classList.remove('hidden');
                    originalPlaceholder.classList.add('hidden');
                    
                    updateStatus(`Imagen cargada: ${imageFile.name}`);
                    updateProcessButton();
                };
                reader.readAsDataURL(imageFile);
            }
        });
    });
}

function updateProcessButton() {
    const canProcess = selectedImagePath && selectedOutputPath;
    processBtn.disabled = !canProcess;
    
    if (canProcess) {
        processBtn.style.opacity = '1';
        processBtn.style.cursor = 'pointer';
    } else {
        processBtn.style.opacity = '0.6';
        processBtn.style.cursor = 'not-allowed';
    }
}

function clearImageSelection() {
    selectedImagePath = null;
    selectedImageInfo.classList.add('hidden');
    originalImage.classList.add('hidden');
    originalPlaceholder.classList.remove('hidden');
    
    updateStatus('Selección de imagen eliminada');
    updateProcessButton();
}

function clearOutputSelection() {
    selectedOutputPath = null;
    selectedOutputInfo.classList.add('hidden');
    
    updateStatus('Selección de directorio eliminada');
    updateProcessButton();
}

function resetApplication() {
    // Limpiar selecciones
    clearImageSelection();
    clearOutputSelection();
    
    // Ocultar resultados
    resultsSection.classList.add('hidden');
    resultImage.classList.add('hidden');
    resultPlaceholder.classList.remove('hidden');
    processingStatus.classList.add('hidden');
    
    // Reset botón de procesar
    processBtn.disabled = true;
    
    updateStatus('Listo para procesar imágenes');
    
    // Scroll hacia arriba
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateStatus(message) {
    statusMessage.textContent = message;
    console.log('Status:', message);
}

// Funciones utilitarias
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

function getFileExtension(filename) {
    return filename.slice((filename.lastIndexOf(".") - 1 >>> 0) + 2);
}

// Manejo de errores globales
window.addEventListener('error', (event) => {
    console.error('Error global:', event.error);
    updateStatus('Se produjo un error inesperado');
});

window.addEventListener('unhandledrejection', (event) => {
    console.error('Rechazo no manejado:', event.reason);
    updateStatus('Error en la aplicación');
});

// Atajos de teclado
document.addEventListener('keydown', (event) => {
    // Ctrl/Cmd + O para abrir imagen
    if ((event.ctrlKey || event.metaKey) && event.key === 'o') {
        event.preventDefault();
        selectImageBtn.click();
    }
    
    // Ctrl/Cmd + S para seleccionar directorio
    if ((event.ctrlKey || event.metaKey) && event.key === 's') {
        event.preventDefault();
        selectOutputBtn.click();
    }
    
    // Enter para procesar (si está habilitado)
    if (event.key === 'Enter' && !processBtn.disabled) {
        event.preventDefault();
        processBtn.click();
    }
    
    // Escape para limpiar
    if (event.key === 'Escape') {
        event.preventDefault();
        resetApplication();
    }
});

console.log('🖼️ Aplicación Quitar Fondo cargada correctamente');
