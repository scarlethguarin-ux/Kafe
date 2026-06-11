const validateBody = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({
      success: false,
      message: 'Error de validación de datos.',
      errors: result.error.errors.map(err => ({
        campo: err.path.join('.'),
        mensaje: err.message
      }))
    });
  }
  // Reemplazar req.body con los datos validados y transformados
  req.body = result.data;
  next();
};

module.exports = {
  validateBody
};
