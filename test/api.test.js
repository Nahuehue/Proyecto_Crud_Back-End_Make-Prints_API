// test/api.test.js
import test from 'node:test';
import assert from 'node:assert';

const BASE_URL = 'http://localhost:3000';

test('Pruebas de endpoints de Make Prints', async (t) => {

    //  testea el get publico del catalogo
    await t.test('GET /api/products deberia devolver 200', async () => {
        const res = await fetch(`${BASE_URL}/api/products`);
        assert.strictEqual(res.status, 200);
        
        const datos = await res.json();
        assert.strictEqual(Array.isArray(datos), true); // controla que sea un array
    });

    //  testea el bloqueo 401 si falta el token
    await t.test('POST /api/products/create sin token deberia rebotar con 401', async () => {
        const res = await fetch(`${BASE_URL}/api/products/create`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title: 'Figura Test 3D', price: 100 })
        });
        assert.strictEqual(res.status, 401);
    });

    //  testea un token invalido para que tire 403
    await t.test('POST /api/products/create con token invalido deberia tirar 403', async () => {
        const res = await fetch(`${BASE_URL}/api/products/create`, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': 'Bearer token_cualquiera_falso'
            },
            body: JSON.stringify({ title: 'Figura Test 3D', price: 100 })
        });
        assert.strictEqual(res.status, 403);
    });

    //  testea el login con credenciales incorrectas (401)
    await t.test('POST /auth/login con clave mal deberia tirar 401', async () => {
        const res = await fetch(`${BASE_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: 'admin@makeprints.com', password: 'clave_incorrecta' })
        });
        assert.strictEqual(res.status, 401);
    });

    //  testea el error 404 de rutas que no existen
    await t.test('Ruta cualquiera deberia devolver 404', async () => {
        const res = await fetch(`${BASE_URL}/rutainventada`);
        assert.strictEqual(res.status, 404);
    });
});