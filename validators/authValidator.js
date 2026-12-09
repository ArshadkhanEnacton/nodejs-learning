const Joi = require("joi");

const loginSchema = Joi.object({
  name: Joi.string()
    .trim()
    .required(),

  password: Joi.string()
    .required()
});

module.exports = loginSchema;