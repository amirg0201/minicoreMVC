import db from '../config/database.js';

class Repartidor {
  /**
   * Obtiene todos los repartidores de la base de datos.
   */
  static getAll() {
    return db.prepare('SELECT * FROM Repartidor ORDER BY nombre ASC').all();
  }

  /**
   * Busca un repartidor por su ID.
   */
  static getById(id) {
    return db.prepare('SELECT * FROM Repartidor WHERE id_repartidor = ?').get(id);
  }
}

export default Repartidor;
