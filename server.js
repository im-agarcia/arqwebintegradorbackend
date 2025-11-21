const express = require('express');
const cors = require('cors');
const compression = require('compression');
const cookieParser = require('cookie-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(compression()); // Habilitar compresión GZIP
app.use(cors()); // Habilitar CORS para comunicación con el frontend
app.use(express.json()); // Parsear JSON en requests
app.use(cookieParser()); // Parsear cookies
app.use(express.static(path.join(__dirname, '../frontend/dist'))); // Servir archivos estáticos del frontend

// Middleware para logging de requests
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Simulación de base de datos en memoria
// En un proyecto real, esto se conectaría a MongoDB, PostgreSQL, Firebase, etc.
let usuarios = [
  { id: 1, nombre: 'Juan Pérez', email: 'juan@email.com', telefono: '123456789' },
  { id: 2, nombre: 'María García', email: 'maria@email.com', telefono: '987654321' }
];

let nextId = 3;

// ===== ENDPOINTS REST API =====

// GET /api/usuarios - Listar todos los usuarios
app.get('/api/usuarios', (req, res) => {
  console.log('GET /api/usuarios - Listando usuarios');
  res.json({
    success: true,
    data: usuarios,
    message: 'Usuarios obtenidos correctamente'
  });
});

// POST /api/usuarios - Crear nuevo usuario
app.post('/api/usuarios', (req, res) => {
  console.log('POST /api/usuarios - Creando usuario:', req.body);
  
  const { nombre, email, telefono } = req.body;
  
  // Validación básica
  if (!nombre || !email) {
    return res.status(400).json({
      success: false,
      message: 'Nombre y email son requeridos'
    });
  }
  
  // Verificar si el email ya existe
  const emailExiste = usuarios.find(u => u.email === email);
  if (emailExiste) {
    return res.status(400).json({
      success: false,
      message: 'El email ya está registrado'
    });
  }
  
  const nuevoUsuario = {
    id: nextId++,
    nombre,
    email,
    telefono: telefono || ''
  };
  
  usuarios.push(nuevoUsuario);
  
  res.status(201).json({
    success: true,
    data: nuevoUsuario,
    message: 'Usuario creado correctamente'
  });
});

// PUT /api/usuarios/:id - Actualizar usuario existente
app.put('/api/usuarios/:id', (req, res) => {
  const id = parseInt(req.params.id);
  console.log(`PUT /api/usuarios/${id} - Actualizando usuario:`, req.body);
  
  const { nombre, email, telefono } = req.body;
  
  // Validación básica
  if (!nombre || !email) {
    return res.status(400).json({
      success: false,
      message: 'Nombre y email son requeridos'
    });
  }
  
  const usuarioIndex = usuarios.findIndex(u => u.id === id);
  
  if (usuarioIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'Usuario no encontrado'
    });
  }
  
  // Verificar si el email ya existe en otro usuario
  const emailExiste = usuarios.find(u => u.email === email && u.id !== id);
  if (emailExiste) {
    return res.status(400).json({
      success: false,
      message: 'El email ya está registrado por otro usuario'
    });
  }
  
  // Actualizar usuario
  usuarios[usuarioIndex] = {
    ...usuarios[usuarioIndex],
    nombre,
    email,
    telefono: telefono || ''
  };
  
  res.json({
    success: true,
    data: usuarios[usuarioIndex],
    message: 'Usuario actualizado correctamente'
  });
});

// DELETE /api/usuarios/:id - Eliminar usuario
app.delete('/api/usuarios/:id', (req, res) => {
  const id = parseInt(req.params.id);
  console.log(`DELETE /api/usuarios/${id} - Eliminando usuario`);
  
  const usuarioIndex = usuarios.findIndex(u => u.id === id);
  
  if (usuarioIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'Usuario no encontrado'
    });
  }
  
  const usuarioEliminado = usuarios.splice(usuarioIndex, 1)[0];
  
  res.json({
    success: true,
    data: usuarioEliminado,
    message: 'Usuario eliminado correctamente'
  });
});

// Servir la aplicación React para todas las rutas no-API
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/dist/index.html'));
});

// Exportamos la app para poder testearla
module.exports = app;

// Iniciamos el servidor solo si se ejecuta directamente
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`🚀 Servidor ejecutándose en http://localhost:${PORT}`);
    console.log(`📊 API REST disponible en http://localhost:${PORT}/api/usuarios`);
    console.log(`🌐 Frontend servido desde Express`);
  });
}

/*
INTEGRACIÓN CON FIREBASE:
Para integrar Firebase como persistencia real, se podría:

1. Instalar Firebase Admin SDK:
   npm install firebase-admin

2. Configurar Firebase en server.js:
   const admin = require('firebase-admin');
   const serviceAccount = require('./path/to/serviceAccountKey.json');
   
   admin.initializeApp({
     credential: admin.credential.cert(serviceAccount),
     databaseURL: "https://tu-proyecto.firebaseio.com"
   });
   
   const db = admin.firestore();

3. Reemplazar las operaciones CRUD:
   - GET: db.collection('usuarios').get()
   - POST: db.collection('usuarios').add(nuevoUsuario)
   - PUT: db.collection('usuarios').doc(id).update(datos)
   - DELETE: db.collection('usuarios').doc(id).delete()

4. Manejar promesas y async/await para operaciones asíncronas

INTEGRACIÓN CON MONGODB:
Para integrar MongoDB, se podría:

1. Instalar Mongoose:
   npm install mongoose

2. Conectar a MongoDB:
   const mongoose = require('mongoose');
   mongoose.connect('mongodb://localhost:27017/usuarios_db');

3. Definir esquema:
   const UsuarioSchema = new mongoose.Schema({
     nombre: String,
     email: String,
     telefono: String
   });
   const Usuario = mongoose.model('Usuario', UsuarioSchema);

4. Reemplazar operaciones CRUD con métodos de Mongoose
*/
