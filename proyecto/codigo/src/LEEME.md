# Hortensín · código del proyecto

La maceta que te escribe cuando tiene sed.
Proyecto final de TC1004B Implementación de Internet de las Cosas (Tec de Monterrey).

Equipo: Gabriela Estrada Guerrero, Erick Muñoz García, Armando Villicaña Gallardo y Eugenio Aguilera Nieto.

## Qué hay aquí

| Archivo | Para qué sirve |
|---|---|
| `server.js` | API REST (Node.js + Express) y servidor de la página web |
| `config.example.js` | Configuración de ejemplo: puerto, conexión a MySQL y umbrales de riego |
| `datos-curiosos.js` | Los 50 datos curiosos que acompañan a las cartas |
| `simulador-esp32.js` | Simulador del ESP32: manda lecturas y responde a los pedidos de riego |
| `sql/hortensin.sql` | Base de datos MySQL: maceta, lectura, dato_curioso, carta y riego |
| `public/` | Las 5 pantallas de la interfaz: Inicio, Monitoreo, Riego, Historial y Cartas |

## Cómo correrlo

1. Instala Node.js y MySQL.
2. Copia `config.example.js` como `config.js` y escribe tu contraseña de MySQL.
3. En esta carpeta corre `npm install` y luego `npm start`.
4. Abre http://localhost:3000.
5. Sin el ESP32 a la mano, en otra terminal corre `npm run simulador`
   (o `npm run simulador:sin-agua` para probar el aviso de depósito vacío).

La API crea la base de datos y las tablas si no existen.
El archivo `config.js` con la contraseña real no se sube a GitHub (ver `.gitignore`).
