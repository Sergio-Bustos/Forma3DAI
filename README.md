# Forma3D AI

<div align="center">

<img src="resources/images/icono.svg" width="110" alt="Logo de Forma3D AI">

**Estudio web interactivo para visualizar, modificar y exportar modelos 3D**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/es/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/es/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/es/docs/Web/JavaScript)
[![Three.js](https://img.shields.io/badge/Three.js-0.128.0-000000?style=for-the-badge&logo=threedotjs&logoColor=white)](https://threejs.org/)

</div>

## Acerca del proyecto

Forma3D AI es una aplicación web estática que permite explorar modelos tridimensionales en el navegador. Incluye ocho modelos de demostración generados desde JavaScript al iniciar, además de carga local de archivos `.glb` y `.gltf`.

El proyecto no incluye un backend ni genera modelos mediante inteligencia artificial. Las imágenes de referencia son únicamente visuales y no se envían a ningún servicio externo.

## Funciones principales

- Visualización 3D con rotación, acercamiento y desplazamiento.
- Ocho modelos de demostración generados en el navegador.
- Carga de archivos GLB y GLTF desde el dispositivo.
- Controles de cámara: libre, frontal, lateral y superior.
- Auto-rotación, luces, rejilla, modo malla y fondos personalizables.
- Inspector de posición, escala y rotación.
- Edición de color, metalicidad y rugosidad de materiales compatibles.
- Captura PNG de la vista actual.
- Exportación GLB con las transformaciones aplicadas.
- Descarga del archivo original cargado.
- Guardado local de modelos en `IndexedDB`, desde **Mi espacio**.
- Carga de imágenes PNG, JPG o WEBP como referencia visual.
- Fondo WebGL animado y efectos visuales adaptados a la interfaz.
- Sonido de interacción configurable y preferencia guardada en `localStorage`.
- Diseño adaptable para escritorio y dispositivos móviles.

## Tecnologías

| Tecnología | Uso |
|---|---|
| HTML5 | Estructura de la portada y el estudio |
| CSS3 | Diseño, animaciones y diseño adaptable |
| JavaScript ES6 | Interactividad y construcción de modelos |
| Three.js 0.128.0 | Escena, cámara, luces y renderizado |
| OrbitControls | Navegación de la cámara |
| GLTFLoader | Lectura de archivos GLB y GLTF |
| GLTFExporter | Exportación binaria GLB |
| IndexedDB | Conservación local de modelos cargados |
| LocalStorage | Preferencia de sonido y configuración |
| Web Audio API | Efectos de clic y transición |
| WebGL | Fondo gráfico animado y visor 3D |

Three.js y sus complementos se cargan desde jsDelivr. La aplicación necesita conexión a Internet la primera vez o hasta que esos recursos queden disponibles en caché del navegador.

## Ejecución local

### Requisitos

- Navegador moderno con soporte WebGL.
- Conexión a Internet para descargar las bibliotecas 3D desde jsDelivr.
- Servidor HTTP local. No se debe abrir el archivo exclusivamente como `file://`.

### Con Visual Studio Code

1. Abre la carpeta del proyecto.
2. Instala la extensión **Live Server**.
3. Pulsa **Go Live** o abre `index.html` con Live Server.

### Con Python

Desde la raíz del proyecto:

```bash
python -m http.server 5500
```

Después visita:

```text
http://localhost:5500
```

### Con Node.js

Si tienes `npx` disponible:

```bash
npx serve .
```

No es necesario instalar paquetes ni ejecutar una compilación.

## Uso básico

1. Abre el sitio y espera a que se generen los modelos de demostración.
2. Selecciona uno de la galería o desde **Modelos de demostración**.
3. Usa el visor para girar, acercar o alejar el modelo.
4. Ajusta la cámara, la rejilla, las luces, el fondo o el modo malla desde la barra de herramientas.
5. Abre el panel **Ajustar** para cambiar posición, escala o rotación.
6. En **Materiales**, modifica los controles disponibles para cada material.
7. Desde **Exportar**, descarga un GLB transformado, el archivo original o una captura PNG.

### Cargar un modelo propio

En el visor, pulsa **Cargar GLB** o entra en **Mi espacio**. Los formatos admitidos son:

- `.glb`
- `.gltf`

Al cargar un modelo desde el visor se intenta guardar una copia en `IndexedDB`. Si el navegador bloquea el almacenamiento, el modelo puede abrirse durante la sesión actual, pero no permanecerá en **Mi espacio**.

## Estructura del proyecto

```text
Forma3DAI/
├── index.html
├── README.md
├── frontend/
│   ├── css/
│   │   ├── styles.css
│   │   └── efectos.css
│   └── js/
│       ├── script.js
│       └── efectos.js
└── resources/
    ├── fonts/
    ├── images/
    │   └── icono.svg
    └── sounds/
        ├── click.wav
        └── whoosh.wav
```

- `index.html`: interfaz completa, estructura del estudio y carga de librerías.
- `frontend/js/script.js`: visor 3D, navegación, modelos, almacenamiento e exportación.
- `frontend/js/efectos.js`: fondo WebGL, animaciones y efectos visuales.
- `frontend/css/styles.css`: estilos principales del sitio y el estudio.
- `frontend/css/efectos.css`: estilos de la capa visual animada.

## Limitaciones actuales

- No genera imágenes ni modelos 3D mediante IA.
- Los modelos GLTF que dependen de archivos externos pueden no cargar correctamente.
- El almacenamiento depende de las políticas y el espacio disponible del navegador.
- Algunas funciones WebGL o IndexedDB requieren permisos o compatibilidad del navegador.
- El proyecto no tiene actualmente un sistema de compilación, pruebas automáticas ni backend.

## Contribuir

1. Haz un fork del repositorio.
2. Crea una rama: `git checkout -b mejora/nueva-funcion`.
3. Realiza cambios pequeños y verificables.
4. Prueba la aplicación desde un servidor HTTP.
5. Abre una solicitud de cambios describiendo qué modificaste y cómo probarlo.

## Instalación rápida

```bash
git clone https://github.com/Sergio-Bustos/Forma3DAI.git
cd Forma3DAI
python -m http.server 5500
```

## Licencia

El repositorio no incluye actualmente un archivo de licencia. Antes de reutilizar o redistribuir el proyecto fuera de la revisión personal, confirma los términos correspondientes con el propietario del repositorio.

---

<div align="center">

**Forma3D AI**

Explora, ajusta y visualiza tus modelos tridimensionales directamente en el navegador.

</div>
