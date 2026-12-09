const Joi = require("joi");

const userSchema = Joi.object({
  name: Joi.string()
    .trim()
    .min(3)
    .max(50)
    .required(),

  age: Joi.number()
    .integer()
    .min(1)
    .max(120)
    .required(),

     password: Joi.string()
    .min(6)
    .max(100)
    .required()
});

module.exports = userSchema;