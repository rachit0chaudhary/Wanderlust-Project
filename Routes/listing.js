const express = require("express");
const router = express.Router({ mergeParams: true });

const multer = require("multer");
const { storage } = require("../cloudconfig.js");
const upload = multer({ storage });

const listing = require("../models/listening.js");
const Review = require("../models/review.js");

const wrapAsync = require("../utility/wrapAsync.js");

const ExpressErros = require("../utility/expressError.js");
const { listingSchema, reviewSchema } = require("../joivalidation.js");

const { isLoggedin, isOwner, validationlisting } = require("../middleware.js");
const listingController = require("../controller/ctrlListing.js");

const cookieParser = require("cookie-parser");

const passport = require("passport");

router.route("/filters/:category").get(wrapAsync(listingController.filters));

router
  .route("/")
  .get(validationlisting, wrapAsync(listingController.index))
  .post(
    isLoggedin,
    validationlisting,
    upload.single("listing[image]"),
    wrapAsync(listingController.postNewlisting)
  );

router.get("/new", isLoggedin, wrapAsync(listingController.new));

router
  .route("/:id")
  .get(isLoggedin, validationlisting, wrapAsync(listingController.show))
  .put(
    isLoggedin,
    isOwner,
    upload.single("listing[image]"),
    validationlisting,
    wrapAsync(listingController.addedit)
  )
  .delete(isLoggedin, isOwner, wrapAsync(listingController.delete));

router.get("/:id/edit", isLoggedin, isOwner, wrapAsync(listingController.edit));

module.exports = router;
