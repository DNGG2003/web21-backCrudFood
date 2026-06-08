import Producto from "../models/producto.js";

export const prueba = (req, res) => {
  console.log("Prueba desde el controlador log");
  res.send("Prueba desde el controlador");
};

export const crearProducto = async (req, res) => {
  try {
    console.log(res);
    const productoNuevo = new Producto(req.body);

    await productoNuevo.save();

    res.status(201).json({ mensaje: "El producto fue creado exitosamente" });
  } catch (error) {
    console.error(error);
    //error interno del server
    res.status(500).json({ mensaje: "Ocurrio un error al crear el producto" });
  }
};
