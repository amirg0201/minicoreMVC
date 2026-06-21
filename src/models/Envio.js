import db from '../config/database.js';
import Repartidor from './Repartidor.js';

class Envio {
  /**
   * Obtiene todos los envíos registrados.
   */
  static getAll() {
    return db.prepare('SELECT * FROM Envios').all();
  }

  /**
   * Obtiene el reporte agrupado de envíos y costos por repartidor y zona en un rango de fechas.
   * Aplica la "Opción A" del plan de implementación:
   * Si un repartidor tiene envíos en múltiples zonas, se genera una fila para cada combinación activa.
   * Si no tiene envíos en el período, se muestra una fila con costo $0.00 / No aplica.
   * 
   * @param {string} fechaInicio - Fecha de inicio en formato YYYY-MM-DD
   * @param {string} fechaFin - Fecha de fin en formato YYYY-MM-DD
   * @returns {Array<Object>} Lista de filas del reporte
   */
  static obtenerCostosPorRepartidor(fechaInicio, fechaFin) {
    const repartidores = Repartidor.getAll();
    const reporte = [];

    // Consulta para obtener envíos agrupados por zona para un repartidor específico
    const queryEnviosRepartidor = db.prepare(`
      SELECT 
        z.nombre_zona,
        z.tarifa_por_kg,
        COUNT(e.id_envio) as cantidad_envios,
        SUM(e.peso_kg) as total_peso,
        SUM(e.peso_kg * z.tarifa_por_kg) as costo_total
      FROM Envios e
      JOIN Zonas z ON e.id_zona = z.id_zona
      WHERE e.id_repartidor = ? 
        AND e.fecha_envio BETWEEN ? AND ?
      GROUP BY e.id_zona
      ORDER BY z.nombre_zona ASC
    `);

    for (const rep of repartidores) {
      const filas = queryEnviosRepartidor.all(rep.id_repartidor, fechaInicio, fechaFin);

      if (filas.length === 0) {
        // El repartidor no tuvo envíos en este rango de fechas
        reporte.push({
          nombre_repartidor: rep.nombre,
          cantidad_envios: 0,
          total_peso: null,
          nombre_zona: null,
          tarifa_por_kg: null,
          costo_total: null // Se interpretará como "No aplica" en la vista
        });
      } else {
        // Agregar una fila por cada zona en la que entregó
        for (const fila of filas) {
          reporte.push({
            nombre_repartidor: rep.nombre,
            cantidad_envios: fila.cantidad_envios,
            total_peso: fila.total_peso,
            nombre_zona: fila.nombre_zona,
            tarifa_por_kg: fila.tarifa_por_kg,
            costo_total: fila.costo_total
          });
        }
      }
    }

    return reporte;
  }
}

export default Envio;
