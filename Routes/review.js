const express = require("express");
const router = express.Router({ mergeParams: true });

const Review = require("../models/review.js");
const listing = require("../models/listening.js");

const wrapAsync = require("../utility/wrapAsync.js");

const ExpressErros = require("../utility/expressError.js");
const { listingSchema, reviewSchema } = require("../joivalidation.js");
const { isLoggedin, isAuthor } = require("../middleware.js");
const reviewControler = require("../controller/ctrlreview.js");

const validationreview = (res, req, next) => {
  let { error } = reviewSchema.validate(req.body);
  if (error) {
    throw new ExpressError(404, error);
  }
  next();
};

router.post("/", isLoggedin, validationreview, wrapAsync(reviewControler.add));

router.delete("/:reviewId", isLoggedin, isAuthor, reviewControler.deleteReview);

module.exports = router;
