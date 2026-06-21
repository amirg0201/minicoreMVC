import Envio from '../models/Envio.js';

class ReporteController {
  /**
   * Muestra la vista principal. Si se proporcionan fechas, filtra y calcula los costos.
   */
  static mostrarReporte(req, res) {
    const { fecha_inicio, fecha_fin } = req.query;
    let reporte = null;
    let error = null;

    // Si al menos una fecha fue ingresada, validamos
    if (fecha_inicio || fecha_fin) {
      if (!fecha_inicio || !fecha_fin) {
        error = 'Debe seleccionar tanto la fecha de inicio como la fecha de fin.';
      } else if (new Date(fecha_inicio) > new Date(fecha_fin)) {
        error = 'La fecha de inicio no puede ser posterior a la fecha de fin.';
      } else {
        try {
          // Obtener los datos usando el Modelo Envio
          reporte = Envio.obtenerCostosPorRepartidor(fecha_inicio, fecha_fin);
        } catch (err) {
          console.error('Error al generar el reporte:', err);
          error = 'Ocurrió un error al procesar el reporte en la base de datos.';
        }
      }
    }

    // Renderizar la vista pasando los datos necesarios
    res.render('index', {
      reporte,
      fechaInicio: fecha_inicio || '',
      fechaFin: fecha_fin || '',
      error
    });
  }
}

export default ReporteController;
