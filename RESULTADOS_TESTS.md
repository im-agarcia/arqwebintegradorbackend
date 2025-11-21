# Resultados de Tests Unitarios - Backend

## Resumen de Ejecución

**Framework utilizado:** Jest + Supertest
**Total de tests:** 12
**Tests exitosos:** 12 ✅
**Tests fallidos:** 0
**Tiempo de ejecución:** ~0.891 segundos

## Detalle de Tests

### Endpoint: GET /api/usuarios

#### Test 1: Debe retornar todos los usuarios con formato correcto
- **Estado:** ✅ PASÓ
- **Descripción:** Verifica que el endpoint retorne un objeto con las propiedades `success`, `data` y `message`
- **Tiempo:** 58 ms

#### Test 2: Debe retornar un array de usuarios
- **Estado:** ✅ PASÓ
- **Descripción:** Verifica que `data` sea un array y tenga al menos los usuarios iniciales
- **Tiempo:** 15 ms

### Endpoint: POST /api/usuarios

#### Test 3: Debe crear un nuevo usuario correctamente
- **Estado:** ✅ PASÓ
- **Descripción:** Verifica que se pueda crear un usuario con nombre, email y teléfono
- **Tiempo:** 23 ms

#### Test 4: Debe retornar error 400 cuando faltan nombre o email
- **Estado:** ✅ PASÓ
- **Descripción:** Verifica la validación de campos requeridos
- **Tiempo:** 20 ms

#### Test 5: Debe retornar error 400 cuando el email ya existe
- **Estado:** ✅ PASÓ
- **Descripción:** Verifica que no se puedan crear usuarios con emails duplicados
- **Tiempo:** 22 ms

#### Test 6: Debe asignar un ID único al nuevo usuario
- **Estado:** ✅ PASÓ
- **Descripción:** Verifica que cada usuario nuevo reciba un ID único
- **Tiempo:** 6 ms

### Endpoint: PUT /api/usuarios/:id

#### Test 7: Debe actualizar un usuario existente correctamente
- **Estado:** ✅ PASÓ
- **Descripción:** Verifica que se puedan actualizar los datos de un usuario existente
- **Tiempo:** 38 ms

#### Test 8: Debe retornar error 404 cuando el usuario no existe
- **Estado:** ✅ PASÓ
- **Descripción:** Verifica el manejo de errores cuando se intenta actualizar un usuario inexistente
- **Tiempo:** 30 ms

#### Test 9: Debe retornar error 400 cuando faltan nombre o email
- **Estado:** ✅ PASÓ
- **Descripción:** Verifica la validación de campos requeridos en la actualización
- **Tiempo:** 16 ms

#### Test 10: Debe retornar error 400 cuando el email ya existe en otro usuario
- **Estado:** ✅ PASÓ
- **Descripción:** Verifica que no se pueda actualizar un usuario con un email que ya pertenece a otro
- **Tiempo:** 56 ms

### Endpoint: DELETE /api/usuarios/:id

#### Test 11: Debe eliminar un usuario existente correctamente
- **Estado:** ✅ PASÓ
- **Descripción:** Verifica que se pueda eliminar un usuario y que ya no aparezca en la lista
- **Tiempo:** 32 ms

#### Test 12: Debe retornar error 404 cuando el usuario no existe
- **Estado:** ✅ PASÓ
- **Descripción:** Verifica el manejo de errores cuando se intenta eliminar un usuario inexistente
- **Tiempo:** 11 ms

## Salida Completa de Jest

```
PASS ./server.test.js
  Tests Unitarios - API REST de Usuarios
    GET /api/usuarios
      √ debe retornar todos los usuarios con formato correcto (58 ms)
      √ debe retornar un array de usuarios (15 ms)
    POST /api/usuarios
      √ debe crear un nuevo usuario correctamente (23 ms)
      √ debe retornar error 400 cuando faltan nombre o email (20 ms)
      √ debe retornar error 400 cuando el email ya existe (22 ms)
      √ debe asignar un ID único al nuevo usuario (6 ms)
    PUT /api/usuarios/:id
      √ debe actualizar un usuario existente correctamente (38 ms)
      √ debe retornar error 404 cuando el usuario no existe (30 ms)
      √ debe retornar error 400 cuando faltan nombre o email (16 ms)
      √ debe retornar error 400 cuando el email ya existe en otro usuario (56 ms)
    DELETE /api/usuarios/:id
      √ debe eliminar un usuario existente correctamente (32 ms)
      √ debe retornar error 404 cuando el usuario no existe (11 ms)

Test Suites: 1 passed, 1 total
Tests:       12 passed, 12 total
Snapshots:   0 total
Time:        0.891 s
Ran all test suites.
```

## Conclusión

Todos los tests unitarios fueron ejecutados exitosamente. La API REST de usuarios funciona correctamente según lo esperado:

- ✅ El endpoint GET retorna todos los usuarios en el formato correcto
- ✅ El endpoint POST crea usuarios con validaciones apropiadas
- ✅ El endpoint PUT actualiza usuarios con validaciones de duplicados
- ✅ El endpoint DELETE elimina usuarios correctamente
- ✅ Todos los endpoints manejan errores apropiadamente (400, 404)

## Cómo ejecutar los tests

Para ejecutar los tests nuevamente, usar el siguiente comando desde la carpeta `backend`:

```bash
npm test
```

