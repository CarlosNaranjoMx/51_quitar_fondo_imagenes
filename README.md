# 🖼️ Quitar Fondo de Imágenes

**Aplicación Electron para remover el fondo de imágenes usando IA**

Una aplicación de escritorio moderna que utiliza **Inteligencia Artificial** con la librería `rembg` para eliminar el fondo de imágenes de forma automática y precisa.

## ✨ Características

- 🤖 **IA Avanzada**: Utiliza `rembg` para eliminación precisa de fondos
- �️ **Vista Previa**: Comparación lado a lado del antes y después
- � **Selección Flexible**: Elige imagen y directorio de destino
- 🎨 **Interfaz Moderna**: Diseño intuitivo paso a paso
- ⚡ **Drag & Drop**: Arrastra imágenes directamente a la aplicación
- 🔄 **Múltiples Formatos**: Soporte para JPG, PNG, BMP, TIFF, WebP
- 💾 **Salida Optimizada**: Resultado en PNG con transparencia
- 📂 **Abrir Ubicación**: Acceso directo al archivo procesado

## 🚀 Instalación Rápida

```bash
# 1. Instalar dependencias de Node.js
npm install

# 2. Instalar dependencias de Python (rembg + pillow)
npm run setup-python

# 3. Verificar instalación de Python
npm run test-python

# 4. Ejecutar aplicación
npm start
```

## 📋 Requisitos del Sistema

### Node.js y Electron
- **Node.js**: versión 16 o superior
- **npm**: versión 7 o superior
- **Electron**: versión 28.0.0

### Python y Librerías IA
- **Python**: versión 3.7 o superior
- **rembg**: versión 2.0.50 (para IA de eliminación de fondo)
- **Pillow**: versión 10.0.0 (para procesamiento de imágenes)

**⚠️ Importante**: Python debe estar disponible en el PATH del sistema.

### Instalación desde Código Fuente

1. **Clonar el repositorio**:
   ```bash
   git clone [URL_DEL_REPOSITORIO]
   cd 51_quitar_fondo_imagenes
   ```

2. **Instalar dependencias**:
   ```bash
   npm install
   ```

3. **Ejecutar en modo desarrollo**:
   ```bash
   npm run dev
   ```

4. **Ejecutar aplicación**:
   ```bash
   npm start
   ```

## 📦 Scripts Disponibles

- `npm start`: Ejecuta la aplicación Electron
- `npm run dev`: Ejecuta en modo desarrollo (con DevTools)
- `npm run build`: Construye la aplicación para distribución
- `npm run dist`: Genera ejecutables para distribución

## 🏗️ Construcción para Distribución

Para generar ejecutables para diferentes plataformas:

```bash
npm run build
```

### Ejecutables Generados

- **Windows**: Instalador NSIS (`.exe`)
- **macOS**: Archivo DMG (`.dmg`)
- **Linux**: AppImage (`.AppImage`)

## 🛠️ Tecnologías Utilizadas

### Core
- **Electron**: Framework para aplicaciones de escritorio
- **Node.js**: Runtime de JavaScript
- **Sharp**: Biblioteca de procesamiento de imágenes

### Procesamiento de IA
- **@xenova/transformers**: Modelos de IA para eliminación de fondo
- **Algoritmos personalizados**: Detección de bordes y transparencia

### Frontend
- **HTML5**: Estructura de la interfaz
- **CSS3**: Estilos modernos con gradientes y animaciones
- **JavaScript ES6+**: Lógica de la aplicación

## 📁 Estructura del Proyecto

```
51_quitar_fondo_imagenes/
├── main.js              # Proceso principal de Electron
├── preload.js           # Script de precarga para IPC
├── renderer.js          # Lógica del frontend
├── index.html           # Interfaz principal
├── styles.css           # Estilos de la aplicación
├── package.json         # Configuración y dependencias
├── icon.png            # Icono de la aplicación
├── README.md           # Este archivo
└── dist/               # Ejecutables generados (después del build)
```

## 🎨 Personalización

### Modificar Algoritmo de Procesamiento

El procesamiento se realiza en `main.js` en la función `remove-background`. Actualmente usa Sharp para procesamiento básico, pero se puede integrar con:

- **@xenova/transformers**: Para modelos de IA más avanzados
- **OpenCV**: Para algoritmos de visión por computadora
- **APIs externas**: Como Remove.bg o similar

### Personalizar Interfaz

Modifica `styles.css` para cambiar:
- Colores y gradientes
- Animaciones y transiciones
- Layout y disposición de elementos

### Agregar Formatos de Imagen

En `main.js`, modifica el array de extensiones soportadas:

```javascript
extensions: ['jpg', 'jpeg', 'png', 'bmp', 'tiff', 'webp', 'gif']
```

## ⌨️ Atajos de Teclado

- `Ctrl/Cmd + O`: Abrir imagen
- `Ctrl/Cmd + S`: Seleccionar directorio de salida
- `Enter`: Procesar imagen (si está habilitado)
- `Escape`: Limpiar y reiniciar

## 🐛 Solución de Problemas

### Error: "Cannot find module 'sharp'"
```bash
npm rebuild sharp
```

### Error de permisos en directorio
- Asegúrate de tener permisos de escritura en el directorio seleccionado
- Ejecuta la aplicación como administrador si es necesario

### Imagen no se procesa
- Verifica que el formato de imagen sea soportado
- Comprueba que la imagen no esté corrupta
- Revisa la consola de desarrollador (`F12` en modo dev)

## 📊 Rendimiento

### Tiempos de Procesamiento Aproximados
- **Imagen 1920x1080**: ~2-5 segundos
- **Imagen 4K**: ~5-15 segundos
- **Imagen grande (>10MB)**: ~15-30 segundos

### Optimizaciones
- Las imágenes se procesan en un hilo separado
- Uso de memoria optimizado con Sharp
- Preview inmediato sin reprocesamiento

## 🤝 Contribución

Las contribuciones son bienvenidas. Para cambios importantes:

1. **Fork** el proyecto
2. **Crea una rama** para tu feature (`git checkout -b feature/AmazingFeature`)
3. **Commit** tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. **Push** a la rama (`git push origin feature/AmazingFeature`)
5. **Abre un Pull Request**

### Áreas de Mejora

- [ ] Integración con modelos de IA más avanzados
- [ ] Soporte para procesamiento por lotes
- [ ] Ajustes manuales de umbral
- [ ] Historial de imágenes procesadas
- [ ] Filtros adicionales y efectos

## 📄 Licencia

Este proyecto está bajo la **Licencia MIT**. Consulte el archivo `LICENSE` para más detalles.

## 👨‍💻 Autor

**CarlosNaranjoMx**
- GitHub: [@CarlosNaranjoMx](https://github.com/CarlosNaranjoMx)

## 🙏 Agradecimientos

- **Electron Team**: Por el excelente framework
- **Sharp Team**: Por la biblioteca de procesamiento de imágenes
- **Xenova**: Por los modelos de transformers en JavaScript

---

## 📝 Notas sobre el Peso de las Aplicaciones Electron

### ¿Por qué pesan tanto las aplicaciones Electron?

Las aplicaciones Electron pueden ser pesadas (50-200MB) porque incluyen:

1. **Chromium completo**: ~100-150MB
2. **Node.js runtime**: ~20-30MB  
3. **Tu aplicación**: Variable
4. **Dependencias**: Pueden ser grandes

### 🎯 Alternativas Más Ligeras

#### 1. **Tauri** (Recomendado)
- **Peso**: 5-15MB
- **Tecnología**: Rust + WebView nativo
- **Pros**: Muy ligero, muy rápido, seguro
- **Contras**: Curva de aprendizaje de Rust

#### 2. **Neutralino.js**
- **Peso**: 3-8MB
- **Tecnología**: C++ + WebView nativo
- **Pros**: Extremadamente ligero
- **Contras**: Menos ecosistema

#### 3. **Flutter Desktop**
- **Peso**: 15-30MB
- **Tecnología**: Dart + Skia
- **Pros**: Rendimiento nativo, multiplataforma
- **Contras**: Diferente paradigma de UI

#### 4. **Progressive Web App (PWA)**
- **Peso**: <5MB
- **Tecnología**: Web estándar
- **Pros**: Sin instalación, multiplataforma
- **Contras**: Limitaciones de acceso al sistema

### 🔧 Optimizaciones para Electron

Si decides seguir con Electron:

```json
{
  "build": {
    "compression": "maximum",
    "nsis": {
      "oneClick": false,
      "allowToChangeInstallationDirectory": true
    }
  }
}
```

**Para este proyecto específico**, recomendaría **Tauri** ya que:
- Necesitas acceso al sistema de archivos
- El procesamiento de imágenes se beneficia del rendimiento nativo
- El resultado final sería ~10MB vs ~150MB con Electron

¿Te gustaría que implemente una versión en Tauri del mismo proyecto?

---

**🚀 ¡Disfruta eliminando fondos de imágenes de forma fácil y rápida!**
