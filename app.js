require("dotenv").config();
// this means we only use this file in the development phase and never use or upload this file in the production phas

const express = require("express");
const app = express();

const mongoose = require("mongoose");

const cookieParser = require("cookie-parser");
// app.use(cookieParser());

const path = require("path");
// here we exported a in-build function of node named path which provides us the  methods for working with file system paths, such as joining path segments, resolving relative paths, and extracting path components.

const listingRoutes = require("./Routes/listing.js");
const reviewRoutes = require("./Routes/review.js");
const userRoutes = require("./Routes/user.js");

const multer = require("multer");
const upload = multer({ dest: "uploads/" });

const ExpressErros = require("./utility/expressError.js");

const session = require("express-session");
const MongoStore = require("connect-mongo");
const flash = require("connect-flash");

const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");
const passportlocalmongoose = require("passport-local-mongoose");

const methodOverride = require("method-override");
// method-ovverride help us to include methods like patch ,delete,put in our ejs files as it only supports 2 methods get and post

const dburl = process.env.ATLAS_URL;

main()
  .then(() => {
    console.log("connected");
  })
  .catch((error) => {
    console.log("Eroor encountered");
  });

async function main() {
  await mongoose.connect(dburl);
}

const store = MongoStore.create({
  mongoUrl: dburl,
  crypto: {
    secret: process.env.SECRET,
  },
  touchAfter: 24 * 3600,
  // ager session me koi change nhi hua hai toh session kitne time badd refresh hoga
});

store.on("error", () => {
  console.log("error in mongo store", error);
});

const sessionOptions = {
  store,
  secret: process.env.SECRET,
  resave: false,
  saveUninitialized: true,
  cookie: {
    expires: Date.now() + 2 * 24 * 60 * 60 * 1000,
    maxAge: 2 * 24 * 60 * 60 * 1000,
    httpOnly: true,
  },
};

app.use(methodOverride("_method"));
// is used to enable the method override functionality in an Express application

app.use(express.urlencoded({ extended: true }));
// used to extract data from the url and converting it to usable form

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
// here we set the value of view engine to ejs and difined a path to look for the files it needs as ejs looks for a views directory in your code gor the dynamic files as its default setting

const ejsmate = require("ejs-mate");

app.engine("ejs", ejsmate);

app.use(express.static(path.join(__dirname, "public")));
// as we know css is a static file hence this line in an Express application is used to serve static files from a directory named "public"

app.use(session(sessionOptions));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req, res, next) => {
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  res.locals.userinfo = req.user;
  next();
});

app.use("/listings", listingRoutes);
app.use("/listings/:id/review", reviewRoutes);
app.use("/listing/:id/review", reviewRoutes);
app.use("/user", userRoutes);

app.all("*", (req, res, next) => {
  next(new ExpressErros(404, "Page not Found!"));
});

app.use((err, req, res, next) => {
  let { statusCode = 500, message = "something went wrong" } = err;
  // res.status(statusCode).send(message);
  res.render("error.ejs", { statusCode, message });
});

app.listen(8080, () => {
  console.log("server is listening on port 8080");
});
