const express = require("express");
let user = require("../models/user.js");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const { saveredirectUrl } = require("../middleware.js");

module.exports.signupForm = async (req, res) => {
  res.render("listings/signup.ejs");
};

module.exports.registerUser = async (req, res) => {
  try {
    let { username, email, password } = req.body;
    const newUser = new user({ username, email });
    await user.register(newUser, password);
    console.log(newUser, password);
    req.login(newUser, (err) => {
      if (err) {
        return next(err);
      }
      req.flash("success", "Sign-up successgully!");
      res.redirect("/listings");
    });
  } catch (e) {
    req.flash("error", e.message);
    res.redirect("/user/signup");
  }
};

module.exports.loginPage = async (req, res) => {
  res.render("listings/login.ejs");
};

module.exports.postLogin = (req, res) => {
  let redirectUrl = res.locals.redirectUrl || "/listings";
  res.redirect(redirectUrl);
};

module.exports.logout = (req, res, next) => {
  req.logout((err) => {
    if (err) {
      next(err);
    }
    req.flash("success", "Your are logged Out!");
    res.redirect("/listings");
  });
};
