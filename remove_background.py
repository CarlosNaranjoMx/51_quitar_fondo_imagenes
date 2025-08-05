import sys
import os
import json
from rembg import remove
from PIL import Image

def remove_background(input_path, output_path):
    """
    Remueve el fondo de una imagen usando rembg
    """
    try:
        # Verificar que el archivo de entrada existe
        if not os.path.exists(input_path):
            return {"success": False, "error": "Archivo de entrada no encontrado"}
        
        # Crear directorio de salida si no existe
        output_dir = os.path.dirname(output_path)
        os.makedirs(output_dir, exist_ok=True)
        
        # Asegurar que el archivo de salida sea PNG para soportar transparencia
        if not output_path.lower().endswith('.png'):
            output_path = os.path.splitext(output_path)[0] + '.png'
        
        # Procesar imagen
        with open(input_path, 'rb') as input_file:
            input_data = input_file.read()
            output_data = remove(input_data)
        
        # Guardar resultado
        with open(output_path, 'wb') as output_file:
            output_file.write(output_data)
        
        return {
            "success": True, 
            "output_path": output_path,
            "message": f"✅ Fondo eliminado exitosamente"
        }
        
    except ImportError as e:
        return {
            "success": False, 
            "error": "Error: No se pudo importar rembg. Instale con: pip install rembg pillow"
        }
    except Exception as e:
        return {
            "success": False, 
            "error": f"Error procesando imagen: {str(e)}"
        }

def main():
    """
    Función principal que recibe argumentos de línea de comandos
    """
    if len(sys.argv) != 3:
        result = {
            "success": False, 
            "error": "Uso: python remove_background.py <ruta_entrada> <ruta_salida>"
        }
        print(json.dumps(result))
        sys.exit(1)
    
    input_path = sys.argv[1]
    output_path = sys.argv[2]
    
    # Procesar imagen
    result = remove_background(input_path, output_path)
    
    # Devolver resultado como JSON
    print(json.dumps(result))

if __name__ == "__main__":
    main()
