//Archivo principal - Aqui es donde va a ir el codigo que hace arrancar el proyecto
import router from "./src/routes/productos.routes.js";
import Server from "./src/server/config.js";

const server = new Server();

server.app.use("/api", router); //Agregamos las rutas por si no funciona

server.listen(); //Escuche el puerto en cuestion
