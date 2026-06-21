import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

// Obtener la ruta del directorio actual en ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Ubicación del archivo de la base de datos en la raíz del proyecto
const dbPath = path.resolve(__dirname, '../../logistic.db');

// Inicializar la conexión
const db = new Database(dbPath, { verbose: console.log });

// Habilitar claves foráneas
db.pragma('foreign_keys = ON');

/**
 * Inicializa las tablas de la base de datos si no existen.
 */
export function initDatabase() {
  // Crear tabla Zonas
  db.prepare(`
    CREATE TABLE IF NOT EXISTS Zonas (
      id_zona INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre_zona TEXT NOT NULL,
      tarifa_por_kg REAL NOT NULL
    )
  `).run();

  // Crear tabla Repartidor
  db.prepare(`
    CREATE TABLE IF NOT EXISTS Repartidor (
      id_repartidor INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      email TEXT
    )
  `).run();

  // Crear tabla Envios
  db.prepare(`
    CREATE TABLE IF NOT EXISTS Envios (
      id_envio INTEGER PRIMARY KEY AUTOINCREMENT,
      id_repartidor INTEGER NOT NULL,
      id_zona INTEGER NOT NULL,
      peso_kg REAL NOT NULL,
      fecha_envio TEXT NOT NULL, -- Guardado como YYYY-MM-DD
      FOREIGN KEY (id_repartidor) REFERENCES Repartidor(id_repartidor) ON DELETE CASCADE,
      FOREIGN KEY (id_zona) REFERENCES Zonas(id_zona) ON DELETE CASCADE
    )
  `).run();
  
  console.log('Tablas inicializadas correctamente.');
}

export default db;
