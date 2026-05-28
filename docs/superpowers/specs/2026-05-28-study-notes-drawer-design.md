# Especificación de Diseño: Study Notes Drawer & Integración con NotebookLM

**Fecha:** 28 de Mayo de 2026  
**Aesthetic Family:** Dark Tech Minimalist  
**Dials:** `DESIGN_VARIANCE: 7` | `MOTION_INTENSITY: 7` | `VISUAL_DENSITY: 4`  

---

## 1. Contexto y Objetivos

Para maximizar la sostenibilidad y el éxito de la especialización de Ingeniería Cloud sin que el plan quede en medio de nada, se diseña un **Panel Lateral Deslizable de Estudio (Study Drawer)**. Esta característica permite al usuario registrar apuntes estructurados por cada recurso sugerido del Roadmap e integrar de forma directa sus anotaciones con el modelo de **NotebookLM**, permitiendo adjuntar capturas técnicas ordenadas sin desorganizar la interfaz del portal.

---

## 2. Arquitectura de Datos y Persistencia

### 2.A Estructura de Recursos
Cada recurso en las bases de datos de `techRoadmap` y `englishRoadmap` en `app.js` contará con un identificador único:
*   Formato: `month-{num}-res-{index}` (ej. `month-1-res-0`, `month-1-res-1`).

### 2.B Estructura del Estado (`state.resourceNotes`)
Se incorpora una propiedad en el estado unificado de la aplicación para guardar las notas, enlaces Base64 e inputs de NotebookLM:

```javascript
state.resourceNotes = {
  "[resource-id]": {
    notes: "Texto de la nota de estudio...",
    image: "data:image/png;base64,iVBORw0KGgo...", // String Base64 optimizado
    notebookLM: "https://notebooklm.google.com/notebook/..." // Enlace al cuaderno
  }
}
```

### 2.C Pipeline de Optimización de Imágenes (Base64)
Para evitar saturar la memoria local de `localStorage` del navegador (capacidad máxima aproximada de 5MB), se implementa un pipeline de carga con compresión integrada:
1.  El usuario selecciona una imagen usando un `<input type="file" accept="image/*">`.
2.  La aplicación lee el archivo como `dataURL` usando `FileReader`.
3.  Se instancia un objeto `Image` y se dibuja sobre un elemento auxiliar `<canvas>` en Javascript.
4.  El canvas redimensiona automáticamente la imagen a un ancho máximo de **800 píxeles** (manteniendo el aspecto proporcional) y la exporta como JPEG/PNG comprimido de alta eficiencia.
5.  El string Base64 resultante (típicamente menor a 40KB) se guarda en el estado y se guarda en `localStorage` mediante `saveToLocalStorage()`.

---

## 3. Composición Visual e Interfaz de Usuario

### 3.A Estructura del "Study Drawer" (HTML/CSS)
*   **Posicionamiento:** El panel ocupará el 100% de la altura de la pantalla y un ancho fijo de `480px` en escritorio, fijado al lado derecho (`position: fixed; right: 0; top: 0; bottom: 0`).
*   **Aesthetic (Vidrio Refractivo):** 
    *   Fondo semitransparente oscuro: `background: rgba(6, 11, 23, 0.8)`.
    *   Desenfoque: `backdrop-filter: blur(20px)`.
    *   Borde refractivo izquierdo: `border-left: 1px solid rgba(255, 255, 255, 0.06)`.
    *   Sombra de elevación: `box-shadow: -10px 0 30px rgba(0, 0, 0, 0.5)`.
*   **Animación:** Desplazamiento controlado por transiciones CSS usando aceleración por hardware:
    *   Oculto: `transform: translate3d(100%, 0, 0)`.
    *   Abierto (`.open`): `transform: translate3d(0, 0, 0)`.
    *   Transición: `transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)`.

### 3.B Elementos Interactivos Internos
1.  **Botón de Cierre:** Icono de cruz (`times`) con rotación interactiva en hover.
2.  **Cabecera de Recurso:** Nombre del recurso activo y su mes de estudio.
3.  **NotebookLM Input:** Caja de texto con icono para almacenar el link de NotebookLM.
4.  **Editor de Apuntes:** Textarea con scroll interno suave y tipografía de lectura clara.
5.  **Área de Imágenes:** 
    *   Botón discreto "Adjuntar Captura" (`<input type="file">` oculto).
    *   Contenedor fijo de previsualización al final con bordes redondeados (`border-radius: 10px`) y un botón para eliminar la foto.
6.  **Acción Rápida (Portapapeles):** Botón "Copiar para NotebookLM" que compila los apuntes del recurso en un formato Markdown impecable y los copia al portapapeles, mostrando un aviso temporal "¡Copiado!" con un micro-glow.

---

## 4. Plan de Pruebas y Validación

*   **Verificación de Persistencia:** Garantizar que al escribir notas, subir fotos y recargar la página, todo el contenido de notas se recupere intacto de `localStorage`.
*   **Compresión de Canvas:** Probar con fotos grandes (2MB+) y validar que el pipeline de canvas las reduzca a strings Base64 optimizados de baja carga en caché.
*   **Copiado Seguro:** Validar que al pulsar "Copiar para NotebookLM", el portapapeles contenga el Markdown con la estructura requerida.
