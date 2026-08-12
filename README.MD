# Backend Universidad - Servidor HTTP Básico

Este proyecto consiste en un servidor HTTP elemental desarrollado utilizando el entorno de ejecución **Node.js** y **TypeScript** de forma nativa, sirviendo como entrega evaluable para la Unidad 1.

## ⚙️ Instalación y Configuración

1. Ingrese a la carpeta del proyecto e instale las dependencias de desarrollo de forma limpia:
   ```bash
   npm install
   ```

## 🏃 Ejecución del Servidor

Para compilar el código fuente e iniciar el servidor en modo desarrollo con transpilación automática, ejecute:
```bash
npm run dev
```
El servidor se iniciará y quedará disponible escuchando conexiones en: `http://localhost:3000`.

## 🧪 Casos de Prueba (Endpoints de la API)

Abra una terminal secundaria y ejecute los siguientes comandos `curl.exe` para auditar el funcionamiento y los encabezados de respuesta (`-i`):

* **Verificar estado de salud del sistema:**
  ```bash
  curl.exe -i http://localhost:3000/salud
  ```
* **Consultar la hora del servidor:**
  ```bash
  curl.exe -i http://localhost:3000/hora
  ```
* **Consultar un estudiante existente (ID 42):**
  ```bash
  curl.exe -i http://localhost:3000/estudiantes/42
  ```
* **Manejo de errores ante un recurso inexistente (ID 999):**
  ```bash
  curl.exe -i http://localhost:3000/estudiantes/999
  ```

