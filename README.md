# Mini Core Logística - Cálculo de Costos de Envíos por Repartidor

Este proyecto es una pequeña aplicación funcional que implementa la arquitectura **MVC (Modelo-Vista-Controlador)** para solucionar un problema de logística: calcular el costo total de los envíos realizados por cada repartidor dentro de un rango de fechas, aplicando la tarifa por kilogramo correspondiente según la zona de entrega.

## Proyecto Universitario: ISWZ3101 - Ingeniería Web

---

## 📹 Video Explicativo
- **Enlace al video:** [Loom / YouTube (Enlace Público)] (Duración: 5 - 12 minutos)
*En este video se detalla el diseño de la base de datos, la estructura MVC del proyecto, el código implementado y una demostración funcional.*

---

## 🌐 Proyecto Desplegado
- **URL de Producción:** [Link del proyecto deployado (Render, Railway, Azure, etc.)]

---

## 🚀 Tecnologías y Framework Utilizados
- **Entorno de Ejecución:** Node.js (v18+)
- **Framework Web (MVC):** Express.js
- **Motor de Plantillas (Views):** EJS (Embedded JavaScript)
- **Base de Datos (Models):** SQLite (mediante la librería nativa y eficiente `better-sqlite3`)
- **Estilos (CSS):** CSS Nativo con diseño responsivo premium, modo oscuro y animaciones suaves.

---

## 🏗️ Arquitectura MVC del Proyecto

La estructura del código sigue estrictamente el patrón **Modelo-Vista-Controlador (MVC)**:

*   **Modelo (`src/models/`):** 
    *   [Repartidor.js](src/models/Repartidor.js): Interacciones y consultas para la tabla `Repartidor`.
    *   [Zona.js](src/models/Zona.js): Consultas sobre las tarifas fijas de las zonas de entrega (`Zonas`).
    *   [Envio.js](src/models/Envio.js): Ejecuta la consulta SQL con la lógica de negocio para filtrar por rango de fechas y calcular el costo total por repartidor y zona.
*   **Vista (`src/views/`):**
    *   [index.ejs](src/views/index.ejs): Contiene el formulario del rango de fechas (`Fecha Inicio` y `Fecha Fin`) y renderiza dinámicamente la tabla de resultados.
    *   Partials ([header.ejs](src/views/partials/header.ejs) & [footer.ejs](src/views/partials/footer.ejs)): Reutilización de cabecera y pie de página.
*   **Controlador (`src/controllers/`):**
    *   [ReporteController.js](src/controllers/ReporteController.js): Recibe las fechas del formulario (por parámetros de query de la petición HTTP), valida el rango de fechas, llama a los modelos correspondientes para procesar la información y pasa los resultados formateados a la vista.

---

## 💾 Modelo de Datos (Esquema SQLite)

El sistema crea y gestiona automáticamente 3 tablas en base a la especificación del ejercicio:
1.  **Repartidor:** `id_repartidor` (PK), `nombre`, `email`.
2.  **Zonas:** `id_zona` (PK), `nombre_zona`, `tarifa_por_kg` (DECIMAL).
3.  **Envios:** `id_envio` (PK), `id_repartidor` (FK), `id_zona` (FK), `peso_kg` (DECIMAL), `fecha_envio` (DATE).

*Nota: La base de datos contiene un semillado de datos automático que se ejecuta al arrancar el servidor por primera vez, permitiendo probar el flujo completo con datos predefinidos de ejemplo.*

---

## ⚙️ Instrucciones para Ejecución Local

### Prerrequisitos
- Node.js instalado (Versión 18 o superior recomendada).

### Pasos
1.  **Clonar el repositorio:**
    ```bash
    git clone https://github.com/tu-usuario/tu-repositorio.git
    cd tu-repositorio
    ```
2.  **Instalar dependencias:**
    ```bash
    npm install
    ```
3.  **Ejecutar el Servidor:**
    - Modo Producción (por defecto):
      ```bash
      npm start
      ```
    - Modo Desarrollo (con reinicio automático al cambiar archivos):
      ```bash
      npm run dev
      ```
4.  **Probar en el Navegador:**
    Abre tu navegador y entra en: [http://localhost:3000](http://localhost:3000)

---

## 📈 Ejemplo de Prueba Sugerido
- **Rango a Filtrar:** `01/05/2025` a `31/05/2025`.
- **Resultados esperados (según seed automático):**
  *   **Andrés:** 5 envíos en la zona Norte, totalizando 32 kg a una tarifa de $1.50/kg = **$48.00**.
  *   **Camila:** 3 envíos en la zona Sur, totalizando 18 kg a una tarifa de $2.00/kg = **$36.00**.
  *   **Luis:** 0 envíos en el rango seleccionado = **No aplica**.

---

## 📚 Información de Aprendizaje y Referencias
- **Documentación oficial del framework Express:** [https://expressjs.com/](https://expressjs.com/)
- **Documentación de EJS templates:** [https://ejs.co/](https://ejs.co/)
- **Tutorial recomendado de MVC en Node.js:** [Construyendo un MVC con Express y Node (Video)](https://youtube.com/...)

---

## 📩 Información de Contacto
*   **Nombre Estudiante:** [Tu Nombre Completo]
*   **Correo Institucional UDLA:** [alumno.apellido@udla.edu.ec]
*   **Correo Alternativo:** [ejemplo@gmail.com]
