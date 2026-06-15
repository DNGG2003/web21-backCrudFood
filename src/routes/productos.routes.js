import { Router } from "express";
import {
  borrarProductoPorID,
  crearProducto,
  editarProductoPorID,
  listarProductos,
  obtenerProducto,
  prueba,
} from "../controllers/productos.controllers.js";
import validacionProducto from "../middlewares/validacionProductos.js";

const router = Router();

router.route("/test").get(prueba);

router
  .route("/")
  .post([validacionProducto], crearProducto) //Primero lo valida al producto y despues lo crea
  .get(listarProductos);

router
  .route("/:id")
  .get(obtenerProducto)
  .delete(borrarProductoPorID)
  .put(editarProductoPorID);

export default router;
