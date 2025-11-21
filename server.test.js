// ============================================
// IMPORTS Y CONFIGURACIÓN
// ============================================

// Supertest: permite hacer requests HTTP a nuestra app Express sin necesidad de levantar el servidor
const request = require('supertest');

// Importamos la app de Express (ahora exportada desde server.js)
const app = require('./server');

// ============================================
// CONFIGURACIÓN DE TESTS
// ============================================

describe('Tests Unitarios - API REST de Usuarios', () => {
    
    // Datos de prueba para usar en los tests
    const usuarioEjemplo = {
        nombre: 'Test Usuario',
        email: 'test@email.com',
        telefono: '123456789'
    };

    const usuarioEjemplo2 = {
        nombre: 'Test Usuario 2',
        email: 'test2@email.com',
        telefono: '987654321'
    };

    // ============================================
    // TESTS PARA GET /api/usuarios
    // ============================================
    
    describe('GET /api/usuarios', () => {
        test('debe retornar todos los usuarios con formato correcto', async () => {
            // PASO 1: Hacemos una petición GET al endpoint
            const response = await request(app)
                .get('/api/usuarios')
                .expect(200);

            // PASO 2: Verificamos la estructura de la respuesta
            expect(response.body).toHaveProperty('success');
            expect(response.body).toHaveProperty('data');
            expect(response.body).toHaveProperty('message');
            
            // PASO 3: Verificamos los valores específicos
            expect(response.body.success).toBe(true);
            expect(Array.isArray(response.body.data)).toBe(true);
            expect(response.body.message).toBe('Usuarios obtenidos correctamente');
        });

        test('debe retornar un array de usuarios', async () => {
            const response = await request(app)
                .get('/api/usuarios')
                .expect(200);

            // Verificamos que data sea un array y tenga al menos los usuarios iniciales
            expect(Array.isArray(response.body.data)).toBe(true);
            expect(response.body.data.length).toBeGreaterThanOrEqual(2); // Al menos los 2 usuarios iniciales
        });
    });

    // ============================================
    // TESTS PARA POST /api/usuarios
    // ============================================
    
    describe('POST /api/usuarios', () => {
        test('debe crear un nuevo usuario correctamente', async () => {
            // PASO 1: Hacemos una petición POST con los datos del usuario
            const response = await request(app)
                .post('/api/usuarios')
                .send(usuarioEjemplo)
                .expect(201);

            // PASO 2: Verificamos la estructura de la respuesta
            expect(response.body).toHaveProperty('success');
            expect(response.body).toHaveProperty('data');
            expect(response.body).toHaveProperty('message');
            
            // PASO 3: Verificamos los valores específicos
            expect(response.body.success).toBe(true);
            expect(response.body.data).toHaveProperty('id');
            expect(response.body.data.nombre).toBe(usuarioEjemplo.nombre);
            expect(response.body.data.email).toBe(usuarioEjemplo.email);
            expect(response.body.data.telefono).toBe(usuarioEjemplo.telefono);
            expect(response.body.message).toBe('Usuario creado correctamente');
        });

        test('debe retornar error 400 cuando faltan nombre o email', async () => {
            // Test sin nombre
            const response1 = await request(app)
                .post('/api/usuarios')
                .send({ email: 'test@email.com' })
                .expect(400);

            expect(response1.body.success).toBe(false);
            expect(response1.body.message).toContain('requeridos');

            // Test sin email
            const response2 = await request(app)
                .post('/api/usuarios')
                .send({ nombre: 'Test' })
                .expect(400);

            expect(response2.body.success).toBe(false);
            expect(response2.body.message).toContain('requeridos');
        });

        test('debe retornar error 400 cuando el email ya existe', async () => {
            // Primero creamos un usuario
            await request(app)
                .post('/api/usuarios')
                .send(usuarioEjemplo2);

            // Intentamos crear otro con el mismo email
            const response = await request(app)
                .post('/api/usuarios')
                .send({ ...usuarioEjemplo2, nombre: 'Otro Nombre' })
                .expect(400);

            expect(response.body.success).toBe(false);
            expect(response.body.message).toBe('El email ya está registrado');
        });

        test('debe asignar un ID único al nuevo usuario', async () => {
            const response = await request(app)
                .post('/api/usuarios')
                .send({
                    nombre: 'Usuario Único',
                    email: 'unico@email.com'
                })
                .expect(201);

            expect(response.body.data.id).toBeDefined();
            expect(typeof response.body.data.id).toBe('number');
        });
    });

    // ============================================
    // TESTS PARA PUT /api/usuarios/:id
    // ============================================
    
    describe('PUT /api/usuarios/:id', () => {
        let usuarioId;

        // Antes de cada test, creamos un usuario para actualizar
        beforeEach(async () => {
            // Usamos un email único con timestamp para evitar conflictos
            const uniqueEmail = `original${Date.now()}@email.com`;
            const response = await request(app)
                .post('/api/usuarios')
                .send({
                    nombre: 'Usuario Original',
                    email: uniqueEmail,
                    telefono: '111111111'
                })
                .expect(201);
            usuarioId = response.body.data.id;
        });

        test('debe actualizar un usuario existente correctamente', async () => {
            // PASO 1: Hacemos una petición PUT con los nuevos datos
            const datosActualizados = {
                nombre: 'Usuario Actualizado',
                email: 'actualizado@email.com',
                telefono: '999999999'
            };

            const response = await request(app)
                .put(`/api/usuarios/${usuarioId}`)
                .send(datosActualizados)
                .expect(200);

            // PASO 2: Verificamos la estructura de la respuesta
            expect(response.body).toHaveProperty('success');
            expect(response.body).toHaveProperty('data');
            expect(response.body).toHaveProperty('message');
            
            // PASO 3: Verificamos que los datos se actualizaron correctamente
            expect(response.body.success).toBe(true);
            expect(response.body.data.id).toBe(usuarioId);
            expect(response.body.data.nombre).toBe(datosActualizados.nombre);
            expect(response.body.data.email).toBe(datosActualizados.email);
            expect(response.body.data.telefono).toBe(datosActualizados.telefono);
            expect(response.body.message).toBe('Usuario actualizado correctamente');
        });

        test('debe retornar error 404 cuando el usuario no existe', async () => {
            const response = await request(app)
                .put('/api/usuarios/99999')
                .send({
                    nombre: 'Test',
                    email: 'test@email.com'
                })
                .expect(404);

            expect(response.body.success).toBe(false);
            expect(response.body.message).toBe('Usuario no encontrado');
        });

        test('debe retornar error 400 cuando faltan nombre o email', async () => {
            const response = await request(app)
                .put(`/api/usuarios/${usuarioId}`)
                .send({ nombre: 'Solo Nombre' })
                .expect(400);

            expect(response.body.success).toBe(false);
            expect(response.body.message).toContain('requeridos');
        });

        test('debe retornar error 400 cuando el email ya existe en otro usuario', async () => {
            // Creamos otro usuario con email único
            const otroEmail = `otro${Date.now()}@email.com`;
            const otroUsuario = await request(app)
                .post('/api/usuarios')
                .send({
                    nombre: 'Otro Usuario',
                    email: otroEmail
                })
                .expect(201);

            // Intentamos actualizar el primer usuario con el email del segundo
            const response = await request(app)
                .put(`/api/usuarios/${usuarioId}`)
                .send({
                    nombre: 'Usuario Original',
                    email: otroEmail // Email que ya existe
                })
                .expect(400);

            expect(response.body.success).toBe(false);
            expect(response.body.message).toBe('El email ya está registrado por otro usuario');
        });
    });

    // ============================================
    // TESTS PARA DELETE /api/usuarios/:id
    // ============================================
    
    describe('DELETE /api/usuarios/:id', () => {
        let usuarioId;

        // Antes de cada test, creamos un usuario para eliminar
        beforeEach(async () => {
            const response = await request(app)
                .post('/api/usuarios')
                .send({
                    nombre: 'Usuario a Eliminar',
                    email: `eliminar${Date.now()}@email.com`, // Email único usando timestamp
                    telefono: '123456789'
                });
            usuarioId = response.body.data.id;
        });

        test('debe eliminar un usuario existente correctamente', async () => {
            // PASO 1: Hacemos una petición DELETE
            const response = await request(app)
                .delete(`/api/usuarios/${usuarioId}`)
                .expect(200);

            // PASO 2: Verificamos la estructura de la respuesta
            expect(response.body).toHaveProperty('success');
            expect(response.body).toHaveProperty('data');
            expect(response.body).toHaveProperty('message');
            
            // PASO 3: Verificamos los valores específicos
            expect(response.body.success).toBe(true);
            expect(response.body.data.id).toBe(usuarioId);
            expect(response.body.message).toBe('Usuario eliminado correctamente');

            // PASO 4: Verificamos que el usuario ya no existe en la lista
            const getResponse = await request(app)
                .get('/api/usuarios')
                .expect(200);
            
            const usuarioEliminado = getResponse.body.data.find(u => u.id === usuarioId);
            expect(usuarioEliminado).toBeUndefined();
        });

        test('debe retornar error 404 cuando el usuario no existe', async () => {
            const response = await request(app)
                .delete('/api/usuarios/99999')
                .expect(404);

            expect(response.body.success).toBe(false);
            expect(response.body.message).toBe('Usuario no encontrado');
        });
    });
});

