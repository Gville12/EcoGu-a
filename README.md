# EcoGuía - Frontend React (DAD)

## Table of Contents
1. [General Info](#general-info)
2. [Technologies](#technologies)
3. [Installation](#installation)
4. [Collaboration](#collaboration)
5. [FAQs](#faqs)
6. [Usabilidad](#usabilidad)
7. [Accesibilidad](#accesibilidad)
8. [Aspecto](#aspecto)
9. [Prototipado](#prototipado)
10. [Ejecutando las pruebas](#ejecutando-las-pruebas)

---

### General Info
***
EcoGuía es una aplicación web desarrollada en React para la gestión de residuos y el registro del impacto ambiental. Permite a los usuarios buscar en qué contenedor deben depositar cada residuo, consultar puntos limpios cercanos y registrar su progreso de reciclaje (objetos reciclados y CO₂ evitado).

**Estado del proyecto:** Finalizado (entrega final DAD).

### Screenshot
![Captura de Inicio](src/assets/inicio.png)

---

## Technologies
***
Lista de tecnologías utilizadas en el proyecto:
* [React](https://reactjs.org/): Versión 18.2.0
* [Vite](https://vitejs.dev/): Versión 5.0.0
* [CSS3](https://developer.mozilla.org/es/docs/Web/CSS): Hojas de estilo personalizadas
* [LocalStorage](https://developer.mozilla.org/es/docs/Web/API/Window/localStorage): Persistencia de preferencias y sesión
* [PWA](https://web.dev/progressive-web-apps/): Service Worker y Manifest para funcionamiento offline
* [HelpNDoc](https://www.helpndoc.com/): Generación del centro de ayuda HTML5

---

## Backend
***
Este proyecto consume la API REST del backend de EcoGuía, desarrollado con Spring Boot y MariaDB.

* **Repositorio del Backend:** [EcoGuia-backend](https://github.com/Gville12/EcoGuia-backend)
* **Tecnologías:** Java 21, Spring Boot, Hibernate (JPA), MariaDB.
* **Endpoints principales:** `/auth/register`, `/auth/login`, `/api/objetos`, `/api/residuos`, `/api/usuarios`, `/api/puntos`, `/api/categorias`.

---

## Installation
***
A little intro about the installation.

1. Clona el repositorio:

   git clone https://github.com/Gville12/EcoGu-a.git

2. Entra en la carpeta del proyecto:

   cd EcoGu-a

3. Instala las dependencias:

   npm install

4. Arranca el servidor de desarrollo:

   npm run dev

5. Abre el navegador en http://localhost:5173.

---

## Collaboration
***
- **Guillermo Cumbrera Santana** - Desarrollo Frontend, diseño UI/UX y PWA.

---

## FAQs
***
**¿La app funciona sin conexión?**  
Sí, gracias a la configuración PWA con Service Worker, la interfaz carga offline.

**¿Dónde se guardan las preferencias del usuario?**  
En el localStorage del navegador (tamaño de fuente y categoría favorita).

**¿El login es real?**  
Sí, se conecta al backend de Spring Boot (repo: EcoGuia-backend).

---

## Usabilidad
***
La aplicación está diseñada para ser intuitiva y fácil de usar:

- **Navegación clara:** Barra inferior con 4 pestañas (Inicio, Buscar, Mapa, Perfil).
- **Búsqueda con filtros:** El usuario puede buscar por texto o filtrar por categorías. Los filtros activos se muestran como "tags" que se pueden quitar individualmente.
- **Feedback constante:** Mensajes de carga, error de conexión, validación de campos y confirmación de acciones (toasts).
- **Formularios validados:** El login comprueba que el email tenga @ y la contraseña al menos 6 caracteres antes de enviar.

![Captura de Búsqueda](src/assets/busqueda.png)

---

## Accesibilidad
***
Se han implementado las siguientes medidas de accesibilidad:

- **Etiquetas aria-label** en todos los botones que solo tienen iconos (lupa, mapa, perfil, etc.).
- **Roles semánticos:** role="dialog", role="alert", role="switch" en modales y controles.
- **Foco visible:** Estilos :focus-visible para navegación con teclado.
- **Modo oscuro:** Reduce la fatiga visual y mejora el contraste.
- **Tamaño de fuente ajustable:** Opción en el perfil para cambiar el tamaño del texto.
- **Contraste de colores:** Se ha verificado que cumple los ratios mínimos de la WCAG.

![Captura de Perfil con Modo Oscuro](src/assets/perfil_oscuro.png)

---

## Aspecto
***
El diseño sigue una paleta de colores corporativa basada en verdes y tonos crema, transmitiendo sostenibilidad y naturaleza. Se ha utilizado:

- **Tipografías:** DM Sans y Manrope (Google Fonts).
- **Componentes redondeados:** Tarjetas con bordes suaves y sombras sutiles.
- **Iconografía personalizada:** Iconos SVG propios.
- **Responsive:** Adaptado a móvil, tablet y escritorio (Mobile First).

![Captura de Mapa](src/assets/mapa.png)

---

## Prototipado
***
El diseño de la aplicación se ha basado en el prototipo inicial de Figma proporcionado para el proyecto. Se ha seguido la estructura de pantallas y la paleta de colores definida en dicho prototipo.

Durante el desarrollo, se han realizado pruebas funcionales manuales para verificar la navegación entre pestañas, la búsqueda con filtros, el login/registro, el modo oscuro y el cambio de preferencias.

---

- **Prototipo original en Figma:** 

[Ver prototipo](https://www.figma.com/design/M7uRcjlHn5NYWexU0LMk6D/EcoGu%C3%ADa?node-id=0-1&t=9puKY67COhtgAs9M-1)

---

## Ejecutando las pruebas
***
Para probar la aplicación en local:

1. Arranca el backend de Spring Boot (ver repo: EcoGuia-backend).
2. En el frontend, ejecuta npm run dev.
3. Prueba las siguientes funcionalidades:
   - Búsqueda de residuos por texto y filtros.
   - Login y registro de usuarios.
   - Cambio de preferencias (categoría favorita).
   - Activación del modo oscuro.
   - Navegación a la pantalla de ayuda (HelpNDoc).
   - Verificación de PWA (Lighthouse).

**Resultados de Lighthouse:**
- Rendimiento: 97/100
- Accesibilidad: 95/100
- Buenas Prácticas: 100/100
- SEO: 83/100

![Captura de Lighthouse](src/assets/lighthouse.png)