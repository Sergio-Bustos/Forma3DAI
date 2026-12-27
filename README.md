
<div align="center">

# Forma3D AI

### Estudio interactivo de visualización y personalización 3D

<img src="resources/images/icono.svg" width="110" alt="Logo de Forma3D AI">

<br>

**Explora · Visualiza · Personaliza · Exporta**

<br>

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/es/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/es/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/es/docs/Web/JavaScript)
[![Three.js](https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=threedotjs&logoColor=white)](https://threejs.org/)
[![WebGL](https://img.shields.io/badge/WebGL-990000?style=for-the-badge&logo=webgl&logoColor=white)](https://developer.mozilla.org/es/docs/Web/API/WebGL_API)
[![GLTF](https://img.shields.io/badge/GLB%20%2F%20GLTF-3D%20Models-6E56CF?style=for-the-badge)](https://www.khronos.org/gltf/)
[![IndexedDB](https://img.shields.io/badge/IndexedDB-Local%20Storage-4479A1?style=for-the-badge)](https://developer.mozilla.org/es/docs/Web/API/IndexedDB_API)
[![Web Audio API](https://img.shields.io/badge/Web_Audio_API-Audio-8B5CF6?style=for-the-badge&logo=webaudio&logoColor=white)](https://developer.mozilla.org/es/docs/Web/API/Web_Audio_API)

</div>

---

## 📖 ¿Qué es Forma3D AI?

Forma3D AI es un estudio web interactivo para explorar, visualizar y personalizar modelos tridimensionales directamente desde el navegador. Ofrece un espacio de trabajo que reúne un visor 3D, controles de cámara, herramientas de transformación, opciones de personalización y gestión de archivos.

La aplicación está construida con **JavaScript y Three.js**, y trabaja con modelos en formatos **GLB y GLTF**, sin requerir un backend propio ni instalar programas adicionales.

> El nombre Forma3D AI representa la visión del proyecto. La generación automática de modelos 3D mediante inteligencia artificial es una posible evolución, no una función que deba darse por implementada en esta versión.

---

## ✨ Características principales

- 🧊 **Visualización 3D interactiva** — Explora modelos tridimensionales dentro de un visor basado en Three.js.
- 📦 **Compatibilidad GLB y GLTF** — Carga modelos 3D en formatos ampliamente utilizados.
- 📂 **Importación local** — Abre archivos desde el dispositivo.
- 🎨 **Personalización visual** — Ajusta materiales y colores disponibles en el modelo.
- 🔄 **Transformaciones 3D** — Modifica posición, rotación y escala de los objetos.
- 🎥 **Controles de cámara** — Rota, acerca, aleja y desplaza la vista para inspeccionar cada modelo.
- 🖼️ **Imágenes de referencia** — Incorpora imágenes como apoyo visual durante el trabajo.
- 💾 **Almacenamiento en el navegador** — Conserva información y modelos localmente mediante las capacidades de almacenamiento del navegador.
- 📤 **Exportación 3D** — Exporta modelos en formato GLB.
- 📱 **Interfaz adaptable** — Experiencia diseñada para diferentes tamaños de pantalla.
- 🔊 **Efectos de sonido** — Interacciones acompañadas de sonidos que pueden activarse o desactivarse.

---

## 🌈 Capa visual

- Fondo 3D propio en WebGL (esfera que se deforma, cubos y olas de puntos).
- Mini escenas 3D en CSS, chispas al tocar, tarjetas con borde animado.
- La portada cambia de modelo sola hasta que la tocas.
- El nombre de la marca regresa al inicio desde cualquier barra.

Archivos: `frontend/css/efectos.css` y `frontend/js/efectos.js`.

---

## 🧰 Tecnologías utilizadas

### 🖥️ Frontend

| Tecnología | Uso |
|---|---|
| HTML5 | Estructura y contenido de la aplicación |
| CSS3 | Diseño visual, animaciones y adaptación a distintos dispositivos |
| JavaScript ES6+ | Lógica, eventos e interactividad |
| Three.js | Escena, cámara y renderizado de modelos 3D |
| WebGL | Renderizado gráfico acelerado por hardware |
| OrbitControls | Rotación, zoom y desplazamiento de la cámara |

### 🧊 Modelos 3D

| Tecnología | Uso |
|---|---|
| GLTFLoader | Carga de modelos GLB y GLTF |
| GLTFExporter | Exportación de modelos al formato GLB |
| GLB / GLTF | Formatos utilizados para los recursos tridimensionales |

### 💾 APIs del navegador

| Tecnología | Uso |
|---|---|
| IndexedDB | Almacenamiento local de datos y modelos |
| LocalStorage | Conservación de preferencias de la aplicación |
| Web Audio API | Gestión y reproducción de efectos de sonido |
| Fetch API | Carga de recursos de la aplicación |

---

## 🚀 Instalación y ejecución

### Requisitos previos

- Un navegador moderno compatible con WebGL.
- Git (opcional, para clonar el repositorio).
- Conexión a internet para cargar Three.js desde CDN.

### 1. Clonar el repositorio

```bash
git clone https://github.com/TU-USUARIO/Forma3DAI.git
```

### 2. Entrar al directorio

```bash
cd Forma3DAI
```

### 3. Ejecutar el proyecto

Puedes abrir `index.html` mediante un servidor local, por ejemplo, con la extensión **Live Server** de Visual Studio Code.

También puedes utilizar cualquier servidor HTTP estático.

> No se requiere configurar un backend, instalar dependencias de servidor ni crear una base de datos.

---

## 📁 Estructura del proyecto

```text
Forma3DAI/
│
├── index.html                # Estructura principal de la aplicación
├── frontend/
│   ├── css/
│   │   └── styles.css        # Estilos, diseño adaptable y animaciones
│   └── js/
│       └── script.js         # Lógica e interacciones de la aplicación
└── resources/
    ├── fonts/
    │   ├── font_archivo.woff2
    │   ├── font_b400.woff2
    │   ├── font_b500.woff2
    │   └── font_b600.woff2
    ├── images/
    │   └── icono.svg         # Identidad gráfica e icono del proyecto
    └── sounds/
        ├── click.wav         # Efecto de sonido de interacción
        └── whoosh.wav        # Efecto de sonido de transición
```

---

## 🔐 Almacenamiento y privacidad

Forma3D AI está planteado para funcionar desde el navegador:

- Los archivos se procesan en el entorno del cliente.
- Los datos locales pueden conservarse mediante las APIs de almacenamiento del navegador.
- No necesita un backend propio para las funciones incluidas en esta versión.
- Three.js y sus complementos se cargan desde una CDN externa.

---

## 🛣️ Próximas mejoras

Algunas líneas de evolución contempladas para el proyecto:

- Generación de modelos 3D mediante inteligencia artificial a partir de imágenes.
- Herramientas más avanzadas de edición de materiales y texturas.
- Incorporación de nuevos formatos de importación y exportación.
- Optimización y reducción de polígonos de modelos 3D.
- Gestión avanzada de escenas, objetos y proyectos.
- Nuevas herramientas para personalizar la iluminación y el entorno.

---

## 📜 Licencia

Consulta las condiciones de uso y distribución definidas en el repositorio.

---

<div align="center">

### Forma3D AI

**Dale forma a tus ideas en tres dimensiones.**

Hecho con JavaScript y Three.js.

</div>
