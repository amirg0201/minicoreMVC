import db from '../config/database.js';

class Zona {
  /**
   * Obtiene todas las zonas registradas.
   */
  static getAll() {
    return db.prepare('SELECT * FROM Zonas ORDER BY nombre_zona ASC').all();
  }

  /**
   * Obtiene una zona por su ID.
   */
  static getById(id) {
    return db.prepare('SELECT * FROM Zonas WHERE id_zona = ?').get(id);
  }
}

export default Zona;
