import db, { initDatabase } from '../config/database.js';

export function seedData() {
  // Asegurar que las tablas existan
  initDatabase();

  // Verificar si ya hay datos en la base de datos para no duplicar
  const repartidoresCount = db.prepare('SELECT COUNT(*) as count FROM Repartidor').get().count;
  
  if (repartidoresCount > 0) {
    console.log('La base de datos ya contiene datos. Omitiendo semillado.');
    return;
  }

  console.log('Iniciando el semillado de datos...');

  // 1. Insertar Zonas
  const insertZona = db.prepare(`
    INSERT INTO Zonas (nombre_zona, tarifa_por_kg) VALUES (?, ?)
  `);

  const zonaNorteId = insertZona.run('Norte', 1.50).lastInsertRowid;
  const zonaSurId = insertZona.run('Sur', 2.00).lastInsertRowid;
  const zonaCentroId = insertZona.run('Centro', 1.80).lastInsertRowid;

  console.log('Zonas insertadas.');

  // 2. Insertar Repartidores
  const insertRepartidor = db.prepare(`
    INSERT INTO Repartidor (nombre, email) VALUES (?, ?)
  `);

  const andresId = insertRepartidor.run('Andrés', 'andres@logistica.com').lastInsertRowid;
  const camilaId = insertRepartidor.run('Camila', 'camila@logistica.com').lastInsertRowid;
  const luisId = insertRepartidor.run('Luis', 'luis@logistica.com').lastInsertRowid;

  console.log('Repartidores insertados.');

  // 3. Insertar Envíos
  const insertEnvio = db.prepare(`
    INSERT INTO Envios (id_repartidor, id_zona, peso_kg, fecha_envio) VALUES (?, ?, ?, ?)
  `);

  // Envíos de Andrés (Mayo 2025) - Total 5 envíos, 32 kg en la zona Norte (Tarifa 1.50)
  // Pesos: 6, 7, 5, 8, 6 = 32 kg. Costo total esperado = 32 * 1.50 = $48.00
  insertEnvio.run(andresId, zonaNorteId, 6.0, '2025-05-02');
  insertEnvio.run(andresId, zonaNorteId, 7.0, '2025-05-10');
  insertEnvio.run(andresId, zonaNorteId, 5.0, '2025-05-15');
  insertEnvio.run(andresId, zonaNorteId, 8.0, '2025-05-20');
  insertEnvio.run(andresId, zonaNorteId, 6.0, '2025-05-25');

  // Envíos de Andrés FUERA del rango de Mayo (para verificar que el filtro de fechas funcione)
  insertEnvio.run(andresId, zonaCentroId, 10.0, '2025-04-28'); // Abril
  insertEnvio.run(andresId, zonaNorteId, 5.0, '2025-06-01');  // Junio

  // Envíos de Camila (Mayo 2025) - Total 3 envíos, 18 kg en la zona Sur (Tarifa 2.00)
  // Pesos: 5, 6, 7 = 18 kg. Costo total esperado = 18 * 2.00 = $36.00
  insertEnvio.run(camilaId, zonaSurId, 5.0, '2025-05-05');
  insertEnvio.run(camilaId, zonaSurId, 6.0, '2025-05-12');
  insertEnvio.run(camilaId, zonaSurId, 7.0, '2025-05-28');

  // Envío de Camila FUERA de rango
  insertEnvio.run(camilaId, zonaCentroId, 8.0, '2025-04-15');

  // Luis no tiene envíos en Mayo (tiene 0 envíos en ese rango).
  // Pero agregamos un envío en Abril para Luis, para que exista en el sistema pero salga con 0 envíos en Mayo.
  insertEnvio.run(luisId, zonaCentroId, 12.0, '2025-04-20');

  console.log('Envíos insertados (incluyendo casos de prueba fuera de rango).');
  console.log('Semillado completado con éxito.');
}

// Permitir ejecutar directamente desde la terminal
if (process.argv[1] && process.argv[1].endsWith('seed.js')) {
  try {
    seedData();
    process.exit(0);
  } catch (error) {
    console.error('Error durante el semillado:', error);
    process.exit(1);
  }
}
