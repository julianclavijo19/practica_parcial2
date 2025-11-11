/**
 * SERVICIO DE CLIENTES (ClientService)
 * 
 * Este servicio maneja todas las operaciones relacionadas con clientes.
 * Por ahora usa datos mock (simulados) almacenados en memoria, pero está
 * preparado para conectarse a una API real o base de datos.
 * 
 * PATRÓN: Singleton - Se exporta una única instancia del servicio
 * 
 * FUNCIONALIDADES:
 * - Obtener todos los clientes
 * - Obtener cliente por ID
 * - Buscar clientes
 * - Obtener clientes activos
 * - Obtener clientes VIP
 * - Obtener estadísticas de clientes
 * - Crear nuevos clientes
 * - Actualizar clientes existentes
 * - Eliminar clientes
 * 
 * NOTA: Los datos son mock (simulados) y se pierden al recargar la página.
 * En producción, estos datos deberían almacenarse en una base de datos.
 */

/**
 * CLASE ClientService
 * 
 * Clase que maneja toda la lógica relacionada con clientes.
 * Implementa métodos para operaciones CRUD sobre datos mock.
 */
class ClientService {
  /**
   * CONSTRUCTOR
   * 
   * Inicializa el servicio con datos mock de clientes.
   * Estos datos se almacenan en memoria y se pierden al recargar la página.
   * 
   * ESTRUCTURA DE CLIENTE:
   * - id: Identificador único
   * - name: Nombre completo del cliente
   * - username: Nombre de usuario
   * - email: Correo electrónico
   * - phone: Teléfono
   * - address: Dirección (ciudad, calle, código postal)
   * - registrationDate: Fecha de registro
   * - status: Estado del cliente (active, inactive)
   * - isVip: Si el cliente es VIP
   */
  constructor() {
    /**
     * DATOS MOCK DE CLIENTES
     * 
     * Array de clientes simulados para desarrollo y demostración.
     * En producción, estos datos deberían obtenerse de una API o base de datos.
     */
    this.clients = [
      {
        id: 1,
        name: 'Carlos Rodríguez',
        username: 'crodriguez',
        email: 'carlos@example.com',
        phone: '+57 300 123 4567',
        address: { city: 'Bogotá', street: 'Calle 123', zipcode: '110111' },
        registrationDate: '2024-01-15',
        status: 'active',
        isVip: true
      },
      {
        id: 2,
        name: 'María García',
        username: 'mgarcia',
        email: 'maria@example.com',
        phone: '+57 310 234 5678',
        address: { city: 'Medellín', street: 'Carrera 45', zipcode: '050001' },
        registrationDate: '2024-02-20',
        status: 'active',
        isVip: false
      },
      {
        id: 3,
        name: 'Juan Pérez',
        username: 'jperez',
        email: 'juan@example.com',
        phone: '+57 320 345 6789',
        address: { city: 'Cali', street: 'Avenida 6N', zipcode: '760001' },
        registrationDate: '2024-03-10',
        status: 'active',
        isVip: true
      },
      {
        id: 4,
        name: 'Ana Martínez',
        username: 'amartinez',
        email: 'ana@example.com',
        phone: '+57 315 456 7890',
        address: { city: 'Barranquilla', street: 'Calle 72', zipcode: '080001' },
        registrationDate: '2024-04-05',
        status: 'active',
        isVip: false
      },
      {
        id: 5,
        name: 'Luis Hernández',
        username: 'lhernandez',
        email: 'luis@example.com',
        phone: '+57 305 567 8901',
        address: { city: 'Cartagena', street: 'Calle del Arsenal', zipcode: '130001' },
        registrationDate: '2024-05-12',
        status: 'active',
        isVip: false
      }
    ];
  }

  /**
   * MÉTODO: getAllClients
   * 
   * Obtiene todos los clientes almacenados.
   * 
   * @returns {Promise<Array>} Promise que se resuelve con un array de clientes
   */
  async getAllClients() {
    return Promise.resolve(this.clients);
  }

  /**
   * MÉTODO: getClientById
   * 
   * Obtiene un cliente específico por su ID.
   * 
   * @param {number} id - ID único del cliente
   * @returns {Promise<Object|null>} Promise que se resuelve con el cliente o null si no existe
   */
  async getClientById(id) {
    const client = this.clients.find(c => c.id === id);
    return Promise.resolve(client || null);
  }

  /**
   * MÉTODO: searchClients
   * 
   * Busca clientes que coincidan con un término de búsqueda.
   * Busca en: nombre, email, teléfono, ciudad, username.
   * 
   * @param {string} query - Término de búsqueda
   * @returns {Promise<Array>} Promise que se resuelve con un array de clientes que coinciden
   */
  async searchClients(query) {
    const lowerQuery = query.toLowerCase();
    const filtered = this.clients.filter(client =>
      client.name.toLowerCase().includes(lowerQuery) ||
      client.email.toLowerCase().includes(lowerQuery) ||
      client.phone.includes(query) ||
      client.address.city.toLowerCase().includes(lowerQuery) ||
      client.username.toLowerCase().includes(lowerQuery)
    );
    return Promise.resolve(filtered);
  }

  /**
   * MÉTODO: getActiveClients
   * 
   * Obtiene solo los clientes con estado 'active'.
   * 
   * @returns {Promise<Array>} Promise que se resuelve con un array de clientes activos
   */
  async getActiveClients() {
    const active = this.clients.filter(c => c.status === 'active');
    return Promise.resolve(active);
  }

  /**
   * MÉTODO: getVipClients
   * 
   * Obtiene solo los clientes VIP (isVip === true).
   * 
   * @returns {Promise<Array>} Promise que se resuelve con un array de clientes VIP
   */
  async getVipClients() {
    const vip = this.clients.filter(c => c.isVip === true);
    return Promise.resolve(vip);
  }

  /**
   * MÉTODO: getClientStats
   * 
   * Obtiene estadísticas de clientes:
   * - Total de clientes
   * - Clientes activos
   * - Clientes VIP
   * - Clientes nuevos este mes
   * 
   * @returns {Promise<Object>} Promise que se resuelve con un objeto de estadísticas
   */
  async getClientStats() {
    const stats = {
      total: this.clients.length,
      active: this.clients.filter(c => c.status === 'active').length,
      vip: this.clients.filter(c => c.isVip === true).length,
      newThisMonth: this.clients.filter(c => {
        const regDate = new Date(c.registrationDate);
        const now = new Date();
        return regDate.getMonth() === now.getMonth() && regDate.getFullYear() === now.getFullYear();
      }).length
    };
    return Promise.resolve(stats);
  }

  /**
   * MÉTODO: createClient
   * 
   * Crea un nuevo cliente.
   * Asigna automáticamente un ID único y fecha de registro.
   * 
   * @param {Object} client - Datos del cliente a crear
   * @returns {Promise<Object>} Promise que se resuelve con el cliente creado
   */
  async createClient(client) {
    const newClient = {
      ...client,
      id: Math.max(...this.clients.map(c => c.id)) + 1,
      registrationDate: new Date().toISOString().split('T')[0],
      status: client.status || 'active',
      isVip: client.isVip || false
    };
    this.clients.push(newClient);
    return Promise.resolve(newClient);
  }

  /**
   * MÉTODO: updateClient
   * 
   * Actualiza un cliente existente.
   * 
   * @param {number} id - ID del cliente a actualizar
   * @param {Object} clientData - Datos actualizados del cliente
   * @returns {Promise<Object>} Promise que se resuelve con el cliente actualizado
   * @throws {Error} Si el cliente no existe
   */
  async updateClient(id, clientData) {
    const index = this.clients.findIndex(c => c.id === id);
    if (index !== -1) {
      this.clients[index] = { ...this.clients[index], ...clientData };
      return Promise.resolve(this.clients[index]);
    }
    return Promise.reject(new Error('Cliente no encontrado'));
  }

  /**
   * MÉTODO: deleteClient
   * 
   * Elimina un cliente.
   * 
   * @param {number} id - ID del cliente a eliminar
   * @returns {Promise<Object>} Promise que se resuelve con el cliente eliminado
   * @throws {Error} Si el cliente no existe
   */
  async deleteClient(id) {
    const index = this.clients.findIndex(c => c.id === id);
    if (index !== -1) {
      const deleted = this.clients.splice(index, 1)[0];
      return Promise.resolve(deleted);
    }
    return Promise.reject(new Error('Cliente no encontrado'));
  }
}

/**
 * EXPORTAR INSTANCIA ÚNICA (SINGLETON)
 * 
 * Se exporta una única instancia del servicio para ser usada en toda la aplicación.
 */
export default new ClientService();

