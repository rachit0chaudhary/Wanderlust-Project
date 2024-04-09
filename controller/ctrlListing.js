const express = require("express");

const listing = require("../models/listening.js");

const passport = require("passport");

module.exports.index = async (req, res) => {
  const alllisting = await listing.find({});
  res.render("listings/index.ejs", { alllisting });
};

module.exports.new = async (req, res) => {
  res.render("listings/new.ejs");
};

module.exports.postNewlisting = async (req, res, next) => {
  let url = req.file.path;
  let filename = req.file.filename;
  const newListing = new listing(req.body.listing);
  newListing.owner = req.user._id;
  newListing.image = { url, filename };
  await newListing.save();
  req.flash("success", "New Listing Created!");
  res.redirect("/listings");
};

module.exports.show = async (req, res) => {
  const { id } = req.params;
  const property = await listing
    .findById(`${id}`)
    .populate({ path: "reviews", populate: { path: "author" } })
    .populate("owner");
  if (!property) {
    req.flash("error", "The listing your are looking for does not exist!");

    res.redirect("/listings");
  }

  res.render("listings/show.ejs", { property });
};

module.exports.edit = async (req, res) => {
  const { id } = req.params;
  const property = await listing.findById(`${id}`);
  if (!property) {
    req.flash("error", "The listing your are looking for does not exist!");
    res.redirect("/listings");
  }

  let originalUrl = property.image.url;
  originalUrl.replace("/upload", "/upload/h_300,w_250");
  req.flash("success", " Listing Edited sucessfully!");
  res.render("listings/edit.ejs", { property, originalUrl });
};

module.exports.addedit = async (req, res) => {
  let { id } = req.params;
  let newListing = await listing.findByIdAndUpdate(id, {
    ...req.body.property,
  });
  // here we are updating the general info of our listing that we obtained from the req body
  if (typeof req.file !== "undefined") {
    // here we are checking the type of the file we have recieved in our request as if its undefined file doesn't esist
    let url = req.file.path;
    let filename = req.file.filename;
    newListing.image = { url, filename };
    await newListing.save();
    // here we are updating the image object in the listing and saving it if it esist in req.body
  }
  res.redirect(`/listings/${id}`);
};

module.exports.delete = async (req, res) => {
  let { id } = req.params;
  await listing.findByIdAndDelete(id);
  req.flash("success", " Listing deleted successfully!");
  res.redirect("/listings");
};

module.exports.filters = async (req, res) => {
  let { category } = req.params;
  let property = await listing.find({ category: `${category}` });

  res.render("listings/filter.ejs", { property });
};
