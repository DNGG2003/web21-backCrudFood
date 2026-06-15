import { validationResult } from "express-validator";

const resultadoValidacion = (req, res, next) => {
  const errores = validationResult(req);
  //Ocurrieron errores en la validacion
  if (!errores.isEmpty()) {
    //Enviamos un mensaje de error 400(bad request(mala peticion)) porque falto una parte del body(producto incompleto)
    //Array de errores
    return res.status(400).json(errores.array());
  }
  next();
};

export default resultadoValidacion;
