
# Portafolio personal | React + Vite

Aplicación web académica que presenta el perfil profesional de Juan Guillermo Sánchez, permite consultar proyectos, conocer sus habilidades y experiencia laboral, y establecer contacto mediante un formulario y un asistente conversacional conectado a Google Gemini.

**Institución Universitaria Antonio José Camacho (UNIAJC)**

- **Programa:** Tecnología en Sistemas de Información.
- **Asignatura:** Desarrollo de Apps asistido con IA.
- **Grupo:** 711.
- **Autores:** Juan Guillermo Sánchez y Samuel Beltrán Dávila.
- **Estado:** Proyecto finalizado — cinco vistas implementadas.
- **Año:** 2026.

**Repositorio:** [Proyecto-final-react](https://github.com/Guillermo18-cpu/Proyecto-final-react)

---

## Tabla de contenido

- [Objetivo y alcance](#objetivo-y-alcance)
- [Tecnologías](#tecnologías)
- [Instalación y ejecución](#instalación-y-ejecución)
- [Arquitectura y estructura](#arquitectura-y-estructura)
- [Módulos y funcionamiento](#módulos-y-funcionamiento)
- [Diseño y navegación](#diseño-y-navegación)
- [Inteligencia artificial](#inteligencia-artificial)
- [Pruebas funcionales](#pruebas-funcionales)
- [Organización del desarrollo](#organización-del-desarrollo)
- [Alcance y limitaciones](#alcance-y-limitaciones)
- [Conclusiones](#conclusiones)
- [Referencias](#referencias)

---

## Objetivo y alcance

Desarrollar un portafolio personal interactivo que centralice información académica y profesional, facilite la exploración de proyectos y ofrezca un canal de consulta mediante inteligencia artificial.

El proyecto integra los conceptos de JavaScript, React y desarrollo asistido por inteligencia artificial estudiados durante la asignatura.

La aplicación fue desarrollada colaborativamente por dos estudiantes y representa el perfil profesional de Juan Guillermo Sánchez.

El sistema comprende cinco vistas principales:

1. Presentación y biografía.
2. Proyectos.
3. Stack tecnológico y estudios.
4. Propuesta de valor.
5. Chat de conversación y formulario de contacto.

La implementación incluye componentes reutilizables, navegación mediante rutas, consumo asíncrono de archivos JSON, filtros, paginación, validación de formularios, gestión de estado compartido y comunicación real con un modelo de inteligencia artificial mediante un servidor local.

---

## Tecnologías

| Tecnología | Aplicación en el proyecto |
|---|---|
| React | Componentes funcionales, props, useState, useEffect y useContext. |
| Vite | Servidor de desarrollo, proxy y compilación del frontend. |
| JavaScript | Funciones flecha, arreglos, objetos, eventos y promesas. |
| JSX | Construcción de interfaces mediante componentes. |
| React Router | Navegación entre las diferentes vistas de la aplicación. |
| CSS | Diseño neobrutalista, Flexbox, Grid y adaptación a diferentes dispositivos. |
| JSON | Almacenamiento de información de proyectos, tecnologías, experiencias y estudios. |
| Fetch API | Consumo asíncrono de datos y comunicación con el backend. |
| Node.js | Servidor HTTP para la conexión con la inteligencia artificial. |
| Google Gemini API | Generación de respuestas del asistente virtual. |
| sessionStorage | Persistencia temporal del historial de conversación. |
| ESLint | Análisis estático del código. |
| Git y GitHub | Control de versiones y desarrollo colaborativo. |
| npm | Gestión de dependencias y ejecución de scripts. |

### Versiones

Las versiones resueltas en el archivo `package-lock.json` son:

- React: 19.3.1.
- Vite: 6.4.6.
- React Router: 8.5.3.

Las dependencias y sus respectivos rangos de versiones se encuentran definidos en `package.json`.

---

## Instalación y ejecución

### Requisitos previos

- Git.
- Node.js 22.22.0 o superior.
- npm.
- Conexión a Internet.
- Una API Key de Google Gemini para utilizar el asistente virtual.

### 1. Clonar el repositorio

```bash
git clone https://github.com/Guillermo18-cpu/Proyecto-final-react.git
```

### 2. Ingresar al proyecto

```bash
cd Proyecto-final-react
```

### 3. Instalar las dependencias

```bash
npm install
```

### 4. Configurar la API de inteligencia artificial

Obtener una API Key desde Google AI Studio:

https://aistudio.google.com/app/apikey

Crear un archivo llamado `.env.local` en la raíz del proyecto, al mismo nivel del archivo `package.json`.

Agregar las siguientes variables de entorno:

```env
GEMINI_API_KEY=TU_CLAVE_PRIVADA
GEMINI_MODELO=gemini-3.5-flash-lite
```

Reemplazar `TU_CLAVE_PRIVADA` por la clave generada en Google AI Studio.

El modelo configurado durante el desarrollo del proyecto corresponde a Gemini 3.5 Flash-Lite.

El archivo `.env.example` sirve como referencia para identificar las variables de entorno necesarias, sin exponer las credenciales privadas.

> Importante: la API Key no debe publicarse en GitHub ni incorporarse al código del frontend. El archivo `.env.local` se encuentra excluido mediante `.gitignore`.

### 5. Ejecutar la aplicación

```bash
npm run dev
```

Este comando inicia automáticamente:

- El servidor de desarrollo de React mediante Vite.
- El servidor backend de Node.js encargado de la conexión con Gemini.

No es necesario ejecutar ambos servidores en terminales independientes.

### Direcciones locales

| Servicio | Dirección |
|---|---|
| Frontend | http://localhost:5173/ |
| Backend | http://127.0.0.1:3001 |
| Endpoint del chat | /api/chat |

La dirección del frontend puede variar dependiendo de los puertos disponibles.

Si no se configura el archivo `.env.local`, las vistas de la aplicación permanecen disponibles, pero el asistente virtual no podrá generar respuestas.

Para finalizar la ejecución, presionar:

```text
Ctrl + C
```

### Scripts disponibles

| Comando | Descripción |
|---|---|
| npm run dev | Inicia el frontend y el backend simultáneamente. |
| npm run build | Genera la compilación de producción del frontend. |
| npm run preview | Permite visualizar la compilación local del frontend. |
| npm run lint | Ejecuta el análisis estático mediante ESLint. |

El comando `npm run preview` no inicia automáticamente el backend de inteligencia artificial.

---

## Arquitectura y estructura

El proyecto se encuentra organizado mediante una arquitectura basada en componentes reutilizables, separación de responsabilidades, gestión de estados y comunicación entre el frontend y el backend.

La aplicación utiliza React Router para administrar las rutas y un proveedor de contexto para compartir el estado del asistente virtual.

### Diagrama general de arquitectura

```mermaid
flowchart TD
    A[main.jsx] --> B[BrowserRouter]
    B --> C[ProveedorChat]
    C --> D[App.jsx]
    D --> E[Navbar]
    D --> F[Routes]
    D --> G[Footer]

    F --> H[Presentacion]
    F --> I[Proyectos]
    F --> J[Stack Tecnologico]
    F --> K[Propuesta de Valor]
    F --> L[Contacto]
    F --> M[Pagina 404]

    L --> N[ChatIA]
    L --> O[FormularioContacto]

    I --> P[Archivos JSON]
    J --> P
    K --> P

    N --> Q[Servidor Node.js]
    Q --> R[Google Gemini API]
```

### Estructura de carpetas

```text
Proyecto-final-react/
│
├── docs/
│   ├── maquetacion.md
│   └── maquetacion/
│
├── public/
│   ├── datos/
│   │   ├── estudios.json
│   │   ├── experiencias.json
│   │   ├── herramientasIA.json
│   │   ├── proyectos.json
│   │   ├── razones.json
│   │   └── tecnologias.json
│   │
│   └── imagenes/
│       ├── javascript-original.svg
│       ├── microsoftsqlserver-original.svg
│       └── react-original.svg
│
├── server/
│   ├── iniciar.mjs
│   └── servidor.mjs
│
├── src/
│   ├── assets/
│   │   └── perfil.jpg
│   │
│   ├── components/
│   │   ├── Banner.jsx
│   │   ├── Biografia.jsx
│   │   ├── Carrusel.jsx
│   │   ├── ChatIA.jsx
│   │   ├── DetalleProyecto.jsx
│   │   ├── Estudios.jsx
│   │   ├── FiltrosProyectos.jsx
│   │   ├── Footer.jsx
│   │   ├── FormularioContacto.jsx
│   │   ├── HerramientasIA.jsx
│   │   ├── Navbar.jsx
│   │   ├── Paginacion.jsx
│   │   ├── RedesSociales.jsx
│   │   ├── TarjetaBiografia.jsx
│   │   ├── TarjetaPersonal.jsx
│   │   ├── TarjetaProyecto.jsx
│   │   ├── TarjetaProyecto.css
│   │   ├── TarjetaTecnologia.jsx
│   │   └── Timeline.jsx
│   │
│   ├── context/
│   │   └── ContextoChat.jsx
│   │
│   ├── views/
│   │   ├── Contacto.jsx
│   │   ├── NoEncontrado.jsx
│   │   ├── NoEncontrado.css
│   │   ├── Presentacion.jsx
│   │   ├── PropuestaValor.jsx
│   │   ├── PropuestaValor.css
│   │   ├── Proyectos.jsx
│   │   ├── Proyectos.css
│   │   └── StackTecnologico.jsx
│   │
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .env.example
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

Los archivos generados, las dependencias instaladas y las credenciales privadas no forman parte del árbol de archivos publicado.

---

## Módulos y funcionamiento

### 1. Presentación y biografía

**Ruta:** `/`

La vista de presentación constituye el punto de entrada del portafolio y permite conocer el perfil personal, académico y profesional de Juan Guillermo Sánchez.

#### Funcionalidades

- Banner principal de presentación.
- Fotografía representativa del perfil.
- Descripción profesional.
- Tres elementos de biografía.
- Presentación de habilidades personales.
- Objetivos profesionales.
- Enlaces a GitHub y LinkedIn.
- Botón de acceso a la sección de proyectos.
- Botón de acceso a la sección de contacto.
- Navbar y footer compartidos.

#### Componentes

| Componente | Responsabilidad |
|---|---|
| Presentacion.jsx | Agrupa los componentes de la vista principal. |
| Banner.jsx | Presenta la fotografía, descripción y llamadas a la acción. |
| Biografia.jsx | Organiza la información personal y profesional. |
| TarjetaBiografia.jsx | Renderiza los elementos de biografía mediante props. |
| RedesSociales.jsx | Presenta los enlaces a las redes profesionales. |
| Navbar.jsx | Permite navegar entre las vistas. |
| Footer.jsx | Presenta información general y acceso a contacto. |

La implementación utiliza arreglos de objetos, renderizado dinámico mediante `map()` y componentes reutilizables.

---

### 2. Proyectos

**Ruta:** `/proyectos`

La vista permite consultar un catálogo de 20 registros de proyectos almacenados en el archivo:

```text
public/datos/proyectos.json
```

La información se obtiene mediante Fetch API y se administra utilizando los hooks `useState` y `useEffect`.

#### Funcionalidades

- Visualización de 20 proyectos.
- Paginación de 10 proyectos por página.
- Filtro mediante categoría.
- Búsqueda mediante título.
- Búsqueda sin distinción de mayúsculas o tildes.
- Botón para aplicar filtros.
- Botón para limpiar filtros.
- Visualización del detalle de cada proyecto.
- Panel lateral para información ampliada.
- Manejo de estados de carga, errores y resultados vacíos.

#### Información de las tarjetas

Cada tarjeta de proyecto muestra cinco atributos:

1. Título.
2. Descripción.
3. Categoría.
4. Año.
5. Tecnologías.

El panel lateral presenta estos cinco atributos y tres adicionales:

6. Estado.
7. Cliente.
8. Duración.

El panel lateral puede cerrarse mediante:

- Botón de cierre.
- Clic fuera del panel.
- Tecla Escape.

#### Componentes

| Componente | Responsabilidad |
|---|---|
| Proyectos.jsx | Administra la información, filtros, paginación y selección. |
| FiltrosProyectos.jsx | Permite establecer los criterios de búsqueda. |
| TarjetaProyecto.jsx | Presenta los atributos principales de cada proyecto. |
| Paginacion.jsx | Administra la navegación entre páginas. |
| DetalleProyecto.jsx | Muestra la información completa del proyecto seleccionado. |

#### Flujo de funcionamiento

```mermaid
flowchart LR
    A[proyectos.json] --> B[Cargar datos]
    B --> C[Aplicar filtros]
    C --> D[Paginar resultados]
    D --> E[Mostrar tarjetas]
    E --> F[Seleccionar proyecto]
    F --> G[Mostrar detalle lateral]
```

Las funcionalidades de búsqueda, filtrado y paginación utilizan métodos de arreglos como `filter()`, `map()` y `slice()`.

---

### 3. Stack tecnológico y estudios

**Ruta:** `/stack`

La vista presenta los conocimientos tecnológicos, herramientas de inteligencia artificial, experiencias laborales y formación académica del perfil profesional.

#### Tecnologías principales

- React.
- JavaScript.
- SQL.

Cada tecnología cuenta con una imagen representativa, categoría y descripción.

#### Conocimientos complementarios

- Java.
- PHP.
- C#.
- HTML.
- CSS.
- Git.

#### Herramientas de inteligencia artificial

- ChatGPT.
- Claude.
- Gemini.

#### Experiencia laboral

La aplicación presenta tres experiencias laborales mediante una línea de tiempo:

| Empresa | Cargo |
|---|---|
| Positivo S+ | Aprendiz de Desarrollo de Software. |
| Postres María José | Vendedor. |
| Payless ShoeSource | Auxiliar de Ventas Decembrina. |

#### Formación académica

- Tecnología en Sistemas de Información.
- Técnico en Instalaciones Eléctricas Residenciales.

#### Consumo de información

La vista realiza cuatro solicitudes asíncronas:

```text
public/datos/tecnologias.json
public/datos/herramientasIA.json
public/datos/experiencias.json
public/datos/estudios.json
```

Las solicitudes se ejecutan mediante `fetch()` dentro del hook `useEffect`.

Se utiliza `Promise.all()` para administrar las peticiones de manera conjunta y actualizar los estados correspondientes cuando la información se encuentra disponible.

También se implementa manejo de errores y estados de carga.

#### Componentes

| Componente | Responsabilidad |
|---|---|
| StackTecnologico.jsx | Carga y administra los datos de la vista. |
| TarjetaTecnologia.jsx | Presenta las tecnologías mediante tarjetas reutilizables. |
| HerramientasIA.jsx | Muestra las herramientas de inteligencia artificial utilizadas. |
| Timeline.jsx | Presenta las experiencias laborales cronológicamente. |
| Estudios.jsx | Muestra la información de formación académica. |

---

### 4. Chat de conversación y formulario de contacto

**Ruta:** `/contacto`

La vista permite interactuar con un asistente virtual conectado a Google Gemini y diligenciar un formulario de contacto.

Está compuesta principalmente por:

- ChatIA.jsx.
- FormularioContacto.jsx.
- ContextoChat.jsx.
- servidor.mjs.

#### Asistente virtual

El asistente permite realizar consultas relacionadas con el portafolio y recibir respuestas generadas mediante inteligencia artificial.

#### Funcionalidades del chat

- Envío de mensajes.
- Recepción de respuestas reales mediante Gemini API.
- Visualización diferenciada de mensajes del usuario y asistente.
- Historial de conversación.
- Conservación del historial al cambiar de vista.
- Persistencia temporal mediante sessionStorage.
- Indicador de generación de respuesta.
- Manejo de errores de conexión.
- Validación de mensajes vacíos.
- Botón para limpiar la conversación.
- Desplazamiento automático al recibir mensajes.
- Optimización de tokens.

#### Formulario de contacto

El formulario solicita la siguiente información:

- Nombre.
- Apellidos.
- Correo electrónico.
- Teléfono.
- Descripción del proyecto.

#### Validaciones

| Campo | Condición |
|---|---|
| Nombre | Obligatorio, letras y espacios, máximo 20 caracteres. |
| Apellidos | Obligatorio, letras y espacios, máximo 20 caracteres. |
| Correo electrónico | Obligatorio y con formato válido. |
| Teléfono | Obligatorio y compuesto únicamente por números. |
| Descripción | Obligatoria y no permite únicamente espacios. |

Las validaciones se realizan mediante expresiones regulares, manejo de eventos y estados de React.

Los caracteres incorrectos se rechazan durante la validación del envío.

Cuando todos los campos cumplen las condiciones, se presenta un mensaje de confirmación y se restablece el formulario.

La confirmación es local. El proyecto no realiza envíos de correo electrónico ni almacena los contactos en una base de datos.

---

### 5. Propuesta de valor

**Ruta:** `/propuesta`

Esta vista presenta elementos que permiten conocer las características personales y profesionales que aportan valor al perfil.

#### Funcionalidades

- Carrusel con cuatro razones.
- Cambio automático de diapositivas cada cinco segundos.
- Navegación mediante controles.
- Indicadores de posición.
- Pausa automática al colocar el cursor sobre el carrusel.
- Sección personal denominada "Fuera de la pantalla".
- Footer con llamada a la acción "¿Trabajamos juntos?".

#### Componentes

| Componente | Responsabilidad |
|---|---|
| PropuestaValor.jsx | Organiza las secciones de la propuesta de valor. |
| Carrusel.jsx | Administra las diapositivas, temporizador y navegación. |
| TarjetaPersonal.jsx | Presenta información sobre intereses personales. |
| Footer.jsx | Facilita el acceso a la sección de contacto. |

La información del carrusel se obtiene desde:

```text
public/datos/razones.json
```

El avance automático se administra mediante `useState`, `useEffect` y temporizadores de JavaScript.

La limpieza del temporizador evita que continúe ejecutándose cuando el componente deja de estar activo.

---

## Diseño y navegación

### Identidad visual

La aplicación utiliza una línea de diseño neobrutalista, caracterizada por:

- Colores planos y contrastantes.
- Bordes negros gruesos.
- Sombras sólidas.
- Tarjetas visualmente diferenciadas.
- Tipografía de alto impacto.
- Botones destacados.
- Distribuciones mediante Flexbox y CSS Grid.

### Paleta de colores

| Color | Código hexadecimal |
|---|---|
| Crema | #FFF7E6 |
| Amarillo | #FFD43B |
| Rosa | #FF659B |
| Celeste | #48C4E5 |
| Azul | #2563EB |
| Negro | #111111 |
| Verde | #B5F5CE |

Los valores corresponden a los estilos implementados en el proyecto.

### Tipografías

- Archivo Black: títulos y elementos destacados.
- Inter: textos generales.
- Space Mono: etiquetas y elementos complementarios.

### Diseño adaptable

La aplicación incorpora media queries y distribuciones flexibles para adaptar su contenido a diferentes tamaños de pantalla.

La maquetación inicial de las cinco vistas se encuentra disponible en:

[Consultar maquetación del proyecto](docs/maquetacion.md)

### Navegación mediante React Router

La aplicación utiliza React Router para administrar las rutas sin realizar una recarga completa del documento.

| Ruta | Vista |
|---|---|
| / | Presentación y biografía. |
| /proyectos | Listado de proyectos. |
| /stack | Stack tecnológico y estudios. |
| /propuesta | Propuesta de valor. |
| /contacto | Chat y formulario de contacto. |
| * | Página de error 404. |

Se utilizan elementos como:

- BrowserRouter.
- Routes.
- Route.
- Link.
- NavLink.

La navegación activa se identifica mediante `NavLink`.

La página 404 permite controlar el acceso a rutas inexistentes y ofrece opciones para regresar a las vistas disponibles.

---

## Inteligencia artificial

### Integración con Gemini API

El proyecto implementa una conexión real con Google Gemini mediante un servidor desarrollado con Node.js.

La arquitectura separa el frontend de la lógica de conexión con la API, evitando exponer la clave privada dentro del navegador.

### Flujo de comunicación

```mermaid
sequenceDiagram
    participant U as Usuario
    participant R as React
    participant C as ContextoChat
    participant S as Servidor Node.js
    participant G as Google Gemini

    U->>R: Escribe una pregunta
    R->>C: Actualiza historial y estado
    R->>S: POST /api/chat
    S->>G: Solicitud con prompt e historial
    G-->>S: Respuesta generada
    S-->>R: Respuesta JSON
    R->>C: Actualiza la conversacion
    C-->>U: Visualiza la respuesta
```

### Servidor backend

El archivo `server/servidor.mjs` administra:

- Recepción de solicitudes HTTP.
- Validación de los mensajes.
- Lectura de las variables de entorno.
- Configuración del prompt.
- Preparación del historial.
- Comunicación con Gemini API.
- Procesamiento de las respuestas.
- Manejo de errores.
- Registro de consumo de tokens.

El servidor utiliza el módulo nativo `node:http`, por lo que no requiere instalar Express.

### Endpoint

```http
POST /api/chat
```

Ejemplo de estructura de solicitud:

```json
{
  "mensajes": [
    {
      "rol": "usuario",
      "contenido": "¿Qué tecnologías maneja Juan Guillermo?"
    }
  ]
}
```

Ejemplo de estructura de respuesta:

```json
{
  "respuesta": "Texto generado por el asistente virtual."
}
```

Cuando ocurre un error, el servidor devuelve una estructura JSON con la propiedad `error`.

### Gestión de estado mediante useContext

El archivo `src/context/ContextoChat.jsx` permite compartir los estados relacionados con la conversación.

Se utilizan los siguientes conceptos:

- createContext.
- Provider.
- useContext.
- useState.

El contexto administra:

| Estado | Función |
|---|---|
| mensajes | Almacena el historial de conversación. |
| cargando | Indica si se está generando una respuesta. |
| error | Almacena los errores de comunicación. |

El proveedor permanece disponible durante la navegación entre las diferentes rutas.

Esto evita perder el historial cuando el usuario cambia de vista.

### Persistencia mediante sessionStorage

El historial de conversación se almacena temporalmente en el navegador mediante `sessionStorage`.

La información se serializa utilizando `JSON.stringify()` y se recupera mediante `JSON.parse()`.

Esto permite conservar los mensajes al recargar la misma pestaña del navegador.

La persistencia corresponde únicamente a la sesión y no requiere una base de datos externa.

### Prompt engineering

La configuración del asistente utiliza un prompt definido en el backend y enviado al modelo mediante `systemInstruction`.

El propósito del prompt es:

- Definir el rol del asistente virtual.
- Contextualizar las secciones del portafolio.
- Orientar las respuestas hacia el perfil profesional.
- Establecer un lenguaje amable y profesional.
- Limitar respuestas innecesariamente extensas.
- Evitar la generación de información no confirmada.
- Orientar al usuario hacia el formulario de contacto cuando no se dispone de una respuesta.

El prompt debe mantenerse actualizado conforme a la información publicada en el portafolio.

### Optimización de tokens

Para reducir el consumo de recursos y mejorar la eficiencia de las solicitudes, se implementan las siguientes medidas:

| Estrategia | Implementación |
|---|---|
| Historial limitado | Se envían únicamente hasta los últimos seis mensajes. |
| Longitud de entrada | El campo de chat admite máximo 500 caracteres. |
| Validación del backend | Cada mensaje enviado al modelo se limita a 1500 caracteres. |
| Tokens de salida | Máximo 512 tokens por generación. |
| Temperatura | 0.5. |
| Nivel de razonamiento | thinkingLevel: minimal. |
| Tiempo máximo de solicitud | 30 segundos. |
| Registro de tokens | usageMetadata. |

La configuración del nivel de razonamiento corresponde a un modelo compatible de Gemini. Si se modifica el modelo, debe revisarse la compatibilidad de sus parámetros.

El historial completo permanece disponible en la interfaz, aunque solamente se envía una parte al modelo.

### Manejo de errores y promesas

El frontend administra las solicitudes mediante:

```javascript
.then()
.catch()
.finally()
```

El backend utiliza operaciones asíncronas y estructuras `try...catch`.

Se contemplan errores relacionados con:

- Solicitudes inválidas.
- Mensajes vacíos.
- Problemas de conexión.
- Tiempo de espera agotado.
- Límites de solicitudes de Gemini.
- Respuestas inválidas del proveedor.
- Fallos de procesamiento.

### Seguridad

La clave de Gemini se administra mediante variables de entorno.

```env
GEMINI_API_KEY
GEMINI_MODELO
```

El frontend no tiene acceso directo a la clave.

La comunicación se realiza mediante el servidor backend y el proxy configurado en Vite.

El archivo `.env.local` se encuentra excluido mediante `.gitignore`, evitando publicar accidentalmente las credenciales en el repositorio.

No se utiliza el prefijo `VITE_` para almacenar secretos.

Los mensajes enviados al asistente son procesados por un servicio externo, por lo que no deben incluir información sensible.

### Ejecución conjunta del frontend y backend

El archivo `server/iniciar.mjs` permite iniciar los dos procesos mediante las herramientas nativas de Node.js.

Se utiliza `spawn` para ejecutar:

- El servidor backend.
- El servidor de desarrollo Vite.

De esta manera, toda la aplicación se ejecuta mediante un único comando:

```bash
npm run dev
```

---

## Pruebas funcionales

La siguiente matriz establece los casos de comprobación manual de la aplicación.

| Caso de prueba | Resultado esperado |
|---|---|
| Ejecutar npm run dev | Iniciar frontend y backend conjuntamente. |
| Ejecutar sin .env.local | Visualizar el frontend sin respuestas del asistente. |
| Navegar entre vistas | Mostrar correctamente la ruta seleccionada. |
| Acceder a una ruta inexistente | Mostrar la página 404. |
| Botón Ver proyectos | Navegar a la vista de proyectos. |
| Botón de contacto | Navegar a la vista de contacto. |
| Redes sociales | Abrir los perfiles profesionales configurados. |
| Cargar proyectos | Mostrar los 20 registros disponibles. |
| Paginación | Mostrar máximo 10 proyectos por página. |
| Filtrar por categoría | Mostrar los resultados correspondientes. |
| Buscar por título | Mostrar los proyectos coincidentes. |
| Limpiar filtros | Restablecer los resultados iniciales. |
| Abrir detalle | Mostrar los ocho atributos del proyecto. |
| Cerrar panel lateral | Cerrar mediante botón, clic externo o Escape. |
| Cargar stack tecnológico | Mostrar tecnologías, herramientas, experiencias y estudios. |
| Formulario vacío | Mostrar errores de campos obligatorios. |
| Nombre con números | Rechazar la información ingresada. |
| Correo incorrecto | Mostrar error de validación. |
| Teléfono con letras | Rechazar la información ingresada. |
| Formulario válido | Mostrar confirmación y limpiar los campos. |
| Enviar mensaje vacío | Impedir el envío. |
| Consultar Gemini | Recibir una respuesta real cuando la API esté disponible. |
| Cambiar de vista | Conservar el historial del chat. |
| Recargar la pestaña | Recuperar el historial desde sessionStorage. |
| Limpiar conversación | Restablecer el saludo inicial. |
| Error de conexión IA | Mostrar un mensaje de error. |
| Carrusel automático | Cambiar de diapositiva cada cinco segundos. |
| Cursor sobre carrusel | Pausar el avance automático. |
| Pantallas pequeñas | Adaptar la distribución del contenido. |
| Compilación | Generar la versión de producción del frontend. |

La matriz representa los resultados esperados de las pruebas manuales, no un reporte de pruebas automatizadas.

---

## Conceptos académicos aplicados

### JavaScript

- Funciones flecha.
- Arreglos y objetos.
- Métodos map, filter y slice.
- Desestructuración.
- Manejo de eventos.
- Expresiones regulares.
- Promesas.
- Procesos asíncronos.
- Manejo de errores.

### React

- Componentes funcionales.
- Componentes reutilizables.
- Props.
- Renderizado condicional.
- Renderizado de listas.
- Formularios controlados.
- Ciclo de vida de componentes.
- Hook useState.
- Hook useEffect.
- Hook useContext.
- Gestión de estado compartido.
- Navegación mediante React Router.

### Inteligencia artificial

- Integración de modelos mediante API.
- Prompt engineering.
- Contextualización de respuestas.
- Optimización de tokens.
- Gestión del historial.
- Protección de credenciales.
- Comunicación entre frontend y backend.

---

## Organización del desarrollo

El proyecto fue desarrollado mediante una metodología colaborativa utilizando Git y GitHub.

### Distribución de responsabilidades

| Integrante | Responsabilidades |
|---|---|
| Juan Guillermo Sánchez — Estudiante 1 | Presentación y biografía, stack tecnológico y estudios, chat con inteligencia artificial, formulario de contacto y documentación README. |
| Samuel Beltrán Dávila — Estudiante 2 | Vista de proyectos, filtros, paginación, detalle de proyectos y propuesta de valor. |
| Ambos integrantes | Maquetación, integración, revisión, pruebas y sustentación del proyecto. |

### Ramas de trabajo

| Rama | Propósito |
|---|---|
| main | Versión principal e integrada del proyecto. |
| guillermo | Desarrollo de las funcionalidades asignadas al estudiante 1. |
| samuel | Desarrollo de las funcionalidades asignadas al estudiante 2. |

La integración de funcionalidades se realiza mediante commits y pull requests, permitiendo conservar el historial de desarrollo y facilitar la revisión de cambios.

### Estado final del proyecto

- [x] Estructura base de React y Vite.
- [x] Vista de presentación y biografía.
- [x] Vista de proyectos.
- [x] Filtros y paginación.
- [x] Panel lateral de detalle.
- [x] Stack tecnológico y estudios.
- [x] Línea de tiempo de experiencias laborales.
- [x] Formulario de contacto y validaciones.
- [x] Conexión con Google Gemini.
- [x] Gestión de estado mediante useContext.
- [x] Persistencia temporal mediante sessionStorage.
- [x] Optimización de tokens.
- [x] Vista de propuesta de valor.
- [x] Carrusel automático.
- [x] Navegación mediante React Router.
- [x] Página de error 404.
- [x] Identidad visual neobrutalista.
- [x] Ejecución conjunta del frontend y backend.
- [x] Documentación técnica del proyecto.

---

## Alcance y limitaciones

El proyecto corresponde a una aplicación académica funcional desarrollada con React, Vite y Node.js.

La implementación contempla las cinco vistas solicitadas y una conexión real con un modelo de inteligencia artificial.

Actualmente no incluye:

- Sistema de autenticación.
- Administración de usuarios.
- Base de datos remota.
- Envío de correos electrónicos desde el formulario.
- Almacenamiento permanente de conversaciones.

El funcionamiento del asistente depende de la disponibilidad del servicio de Gemini, una API Key válida y las cuotas asignadas al modelo seleccionado.

Para publicar la aplicación en un entorno de producción, sería necesario alojar el backend, configurar las rutas de la aplicación y establecer mecanismos adicionales de seguridad.

---

## Conclusiones

El desarrollo del portafolio permitió aplicar de manera práctica los conceptos estudiados durante la asignatura de Desarrollo de Apps asistido con Inteligencia Artificial.

La implementación de componentes reutilizables, gestión de estados, consumo asíncrono de información, navegación mediante rutas y validación de formularios permitió construir una aplicación organizada y funcional.

Asimismo, la integración con Google Gemini permitió comprender el proceso de comunicación entre una aplicación web y un modelo de inteligencia artificial, considerando aspectos como la ingeniería de prompts, optimización de tokens, manejo de errores y protección de credenciales.

El uso de Git y GitHub facilitó el desarrollo colaborativo, la distribución de responsabilidades y la integración de las funcionalidades implementadas por ambos estudiantes.

Como resultado, se obtuvo un portafolio personal interactivo que integra los conocimientos de JavaScript, React e inteligencia artificial abordados durante el proceso académico.

---

## Referencias

- Enunciado del Proyecto Final — Desarrollo de Apps asistido con IA, grupo 711.
- [Maquetación del proyecto](docs/maquetacion.md).
- [Documentación oficial de React](https://react.dev/).
- [Documentación de React Router](https://reactrouter.com/).
- [Documentación de Vite](https://vite.dev/).
- [Documentación de Node.js](https://nodejs.org/docs/latest/api/).
- [Documentación de Google Gemini API](https://ai.google.dev/gemini-api/docs).
- [Google AI Studio](https://aistudio.google.com/).
- [MDN Web Docs](https://developer.mozilla.org/es/).
- [GitHub](https://github.com/).

---

## Autores

**Juan Guillermo Sánchez**  
Estudiante de Tecnología en Sistemas de Información.

**Samuel Beltrán Dávila**  
Estudiante de Tecnología en Sistemas de Información.

**Institución Universitaria Antonio José Camacho**

Desarrollo de Apps asistido con IA — Grupo 711.

**Proyecto final académico — 2026.**
