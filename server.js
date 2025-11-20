const express = require("express");
const cors = require("cors");

const app = express();

// Opciones CORS
var corsOptions = {
origin: "[http://localhost:8081](http://localhost:8081)"
};

app.use(cors(corsOptions));

// Para recibir JSON
app.use(express.json());

// Para recibir datos por formularios
app.use(express.urlencoded({ extended: true }));

// Conexión con Sequelize
const db = require("./app/models");
db.sequelize.sync()
.then(() => {
console.log("Synced database.");
})
.catch((err) => {
console.log("Failed to sync db: " + err.message);
});

// Ruta simple
app.get("/", (req, res) => {
res.json({ message: "Welcome to bezkoder application." });
});

// Rutas de la API
require("./app/routes/tutorial.routes")(app);

// Levantar servidor
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
console.log(`Server is running on port ${PORT}.`);
});
