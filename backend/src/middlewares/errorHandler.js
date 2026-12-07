/**
 * Error operacional controlado para devolver códigos y mensajes HTTP claros.
 */
class AppError extends Error {
  /**
   * @param {string} message - Mensaje descriptivo del error.
   * @param {number} [statusCode=500] - Código de estado HTTP.
   */
  constructor(message, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  }
}

/**
 * Middleware para rutas no encontradas (404).
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} next
 */
function notFoundHandler(req, res, next) {
  next(new AppError(`Ruta no encontrada: ${req.method} ${req.originalUrl}`, 404));
}

/**
 * Middleware centralizado de manejo de errores; oculta el stack en producción para errores controlados.
 * @param {Error & { statusCode?: number, isOperational?: boolean }} err
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} _next
 */
// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, _next) {
  const statusCode = err.statusCode || 500;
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