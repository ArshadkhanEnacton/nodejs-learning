const Joi = require("joi");

const passwordSchema = Joi.object({
  currentPassword: Joi.string()
    .required(),

  newPassword: Joi.string()
    .min(6)
    .max(100)
    .required()
});

module.exports = passwordSchema;