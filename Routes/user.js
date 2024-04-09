const express = require("express");
const router = express.Router();

const listing = require("../models/listening.js");
const Review = require("../models/review.js");
let user = require("../models/user.js");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const { saveredirectUrl } = require("../middleware.js");

const userController = require("../controller/ctrluser.js");

const wrapAsync = require("../utility/wrapAsync.js");

const {
  listingSchema,
  reviewSchema,
  userSchema,
} = require("../joivalidation.js");

const validationuser = (res, req, next) => {
  let { error } = userSchema.validate(req.body);
  if (error) {
    throw new ExpressError(404, error);
  }
  next();
};

router
  .route("/signup")
  .get(wrapAsync(userController.signupForm))
  .post(wrapAsync(userController.registerUser));

router
  .route("/login")
  .get(wrapAsync(userController.loginPage))
  .post(
    saveredirectUrl,
    passport.authenticate("local", {
      failureRedirect: "/user/login",
      failureFlash: true,
    }),
    userController.postLogin
  );

router.get("/logout", userController.logout);

module.exports = router;
