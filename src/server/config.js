//MODULOS DE TERCEROS
import express from "express";
import morgan from "morgan";
import cors from "cors";
//MODULOS NATIVOS DE NODE
import { dirname } from "path";
import { fileURLToPath } from "url";
import "./dbconfig.js";

export default class Server {
  constructor() {
    this.app = express(); //Invocamos a express y lo guardamos en app(con el objeto this)
    this.port = process.env.PORT || 3001; //Por si no funciona el puerto definido en el archivo .env, lo va a ejecutar en el puerto 3001

    //*MIDDLEWARES => Funcionalidades intermedias
    this.middlewares(); //Ejecutamos el moetodo middlewares
  }

  middlewares() { //*Son funcionalidades intermedias entre la peticion y la respuesta
    this.app.use(cors()); //Permite conexiones remotas cuando lo tengamos en produccion
    this.app.use(express.json()); //permite interpretar los datos que lleguen en la solicitud en formato json
    this.app.use(morgan("dev")); //Nos ofrece datos extra en la terminal (parametro string)

    const __dirname = dirname(fileURLToPath(import.meta.url));
    console.log(__dirname);

    this.app.use(express.static(__dirname + "/../../public"));
  }

  //METODO PARA ESCUCHAR EL PUERTO
  listen() {
    this.app.listen(this.port, () =>
      console.info(
        `El servidor se esta ejecutando en http://localhost:${this.port}`,
      ),
    );
  }
}
