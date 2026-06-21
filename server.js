import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { initDatabase } from './src/config/database.js';
import { seedData } from './src/db/seed.js';
import ReporteController from './src/controllers/ReporteController.js';

// Obtener rutas absolutas para ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Inicializar la Base de Datos y Poblarla con Datos Semilla al arrancar
try {
  console.log('Inicializando la base de datos...');
  initDatabase();
  console.log('Semillando la base de datos...');
  seedData();
} catch (error) {
  console.error('Error al inicializar la base de datos:', error);
}

// Configurar Express para usar EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'src/views'));

// Habilitar la carpeta de archivos estáticos
app.use(express.static(path.join(__dirname, 'src/public')));

// Ruta principal (Filtro y cálculo)
app.get('/', ReporteController.mostrarReporte);

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`=================================================`);
  console.log(` Servidor Mini Core Logística corriendo en:`);
  console.log(` http://localhost:${PORT}`);
  console.log(`=================================================`);
});
