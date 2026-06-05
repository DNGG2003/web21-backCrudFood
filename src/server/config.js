import express from "express";

export default class Server {
  constructor() {
    this.app = express(); //Invocamos a express
    this.port = process.env.PORT || 3001; //Por si no funciona el puerto definido en el archivo .env
  }
}
