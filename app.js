const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/datos', (req, res) => {
  res.json({
    datosPersonales: {
      name: "Daniel",
      apellido: "Mogollon",
      listaTelefonos: ["3001234567"]
    },
    datosPrograma: {
      name: "Análisis y Desarrollo de Software",
      tipoPrograma: "Tecnólogo",
      ficha: "1234567"
    }
  });
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});