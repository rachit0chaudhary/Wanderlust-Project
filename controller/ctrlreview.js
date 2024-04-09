const express = require("express");

const Review = require("../models/review.js");
const listing = require("../models/listening.js");

module.exports.add = async (req, res) => {
  const { id } = req.params;
  // id nikali
  let review = new Review(req.body.review);
  // user ke review ko dDB me sve kiya
  const property = await listing.findById(`${id}`);
  // listing nikali
  review.author = req.user._id;
  console.log(review);
  property.reviews.push(review);
  //listing ke ander review push kiya
  await review.save();
  // review save karaya listing ke ander
  await property.save();
  // ab humne listing me changes kiye hai toh usse bhi firse save kerna padega
  req.flash("success", "Review added!");
  res.redirect(`/listings/${id}`);
};

module.exports.deleteReview = async (req, res) => {
  const { id, reviewId } = req.params;
  await listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
  await Review.findByIdAndDelete(reviewId);
  req.flash("success", "Review Deleted!");
  res.redirect(`/listings/${id}`);
};
