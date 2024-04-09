const joi = require("joi");

module.exports.listingSchema = joi.object({
  listing: joi
    .object({
      title: joi.string().required(),
      description: joi.string().required(),
      image: joi.string(),
      price: joi.number().required().min(0),
      location: joi.string().required(),
      country: joi.string().required(),
    })
    .required(),
});

module.exports.reviewSchema = joi.object({
  review: joi
    .object({
      comment: joi.string().required(),
      rating: joi.number().min(0).max(5),
    })
    .required(),
});

module.exports.userSchema = joi.object({
  User: joi.object({
    username: joi.string().required(),
    email: joi.string().required(),
    password: joi.string().required(),
  }).required,
});
