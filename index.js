//Archivo principal - Aqui es donde va a ir el codigo que hace arrancar el proyecto
import Server from "./src/server/config.js";

const server = new Server();

server.listen(); //Escuche el puerto en cuestion
