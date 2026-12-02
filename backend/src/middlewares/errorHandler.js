//Este middleware se encarga de los errores centralizados (validacion 400, no encontrado 404 e inesperado 500)

class AppError extends Error {
  constructor(message, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  } 
}

function notFoundHandler (req, res, next) {
    next(new AppError(`Ruta no encontrada: ${req.method} ${req.originalUrl}`, 404));
}

// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  const statusCode = err.statuscode || 500
  const response = {
    error: err.message || 'Error interno en el servidor',
  };

  if (process.env.NODE_ENV !== 'production' && !err.isOperational) {
    response.stack = err.stack;
  }

  res.status(statusCode).json(response);
}

module.exports = {
    AppError,
    notFoundHandler,
    errorHandler,
};
