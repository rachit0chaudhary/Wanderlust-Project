const listing = require("./models/listening");
const review = require("./models/review.js");
const user = require("./models/user.js");

const passport = require("passport");
const LocalStrategy = require("passport-local");

const ExpressError = require("./utility/expressError.js");
const { listingSchema, reviewSchema } = require("./joivalidation.js");

const passportlocalmongoose = require("passport-local-mongoose");

module.exports.isLoggedin = (req, res, next) => {
  if (!req.isAuthenticated()) {
    req.session.redirectUrl = req.originalUrl;
    req.flash("error", "Your must be Logged In!");
    res.redirect("/user/login");
  }
  next();
};

module.exports.saveredirectUrl = (req, res, next) => {
  if (req.session.redirectUrl) {
    res.locals.redirectUrl = req.session.redirectUrl;
  }
  next();
};

module.exports.validationlisting = (res, req, next) => {
  let { error } = listingSchema.validate(req.body);
  if (error) {
    throw new ExpressError(404, error);
  }
  next();
};

module.exports.isOwner = async (req, res, next) => {
  let { id } = req.params;
  let list = await listing.findById(id);
  if (!list.owner.equals(res.locals.userinfo._id)) {
    req.flash("error", "You don't have the Authorization");

    return res.redirect(`/listings/${id}`);
  }
  next();
};

module.exports.isAuthor = async (req, res, next) => {
  let { id, reviewId } = req.params;

  let newreview = await review.findById(reviewId);

  if (!newreview.author.equals(res.locals.userinfo._id)) {
    req.flash("error", "You don't have the Authorization");

    return res.redirect(`/listings/${id}`);
  }
  next();
};
