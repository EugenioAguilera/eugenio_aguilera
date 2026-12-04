// =====================================================
//  Configuración de Hortensín (ejemplo)
//  Copia este archivo como config.js y pon tu contraseña de MySQL.
//  El config.js real (con la contraseña) no se sube a GitHub.
// =====================================================

module.exports = {
  // Puerto donde corre la página y la API (http://localhost:3000)
  puerto: 3000,

  // Conexión a MySQL
  db: {
    host: 'localhost',
    port: 3306,
    user: 'root',
    password: 'TU_CONTRASEÑA_DE_MYSQL',
    database: 'hortensin',
  },

  // La maceta que se está monitoreando (tabla maceta)
  macetaId: 1,

  // Niveles de sequedad (índice de humedad del suelo, 0 a 100).
  // Son valores de ejemplo: hay que calibrarlos con la tierra real.
  umbralAviso: 35,    // debajo de esto, Girasolín escribe una carta pidiendo agua
  umbralCritico: 20,  // debajo de esto, el ESP32 riega solo

  // Lecturas seguidas debajo del umbral de aviso para mandar la carta
  lecturasParaAviso: 3,

  // "Recordarme después": minutos para volver a escribir si sigue con sed
  minutosRecordatorio: 60,

  // Si no llega ninguna lectura en estos minutos, el ESP32 se marca como desconectado
  minutosSinSenal: 3,

  // Si el ESP32 no termina un riego pedido en estos minutos, se cancela
  minutosMaxRiego: 5,
};
