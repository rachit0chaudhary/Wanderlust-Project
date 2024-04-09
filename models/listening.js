const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const review = require("./review");

const listingShema = new Schema({
  title: {
    type: String,
  },
  description: {
    type: String,
  },
  image: {
    url: String,
    filename: String,
  },
  price: {
    type: Number,
  },
  location: {
    type: String,
  },
  country: {
    type: String,
  },
  reviews: [
    {
      type: Schema.Types.ObjectId,
      ref: "review",
    },
  ],
  owner: {
    type: Schema.Types.ObjectId,
    ref: "user",
  },
  category: {
    type: String,
    enum: ["mountain", "farm", "beach", "camping", "historical", "room"],
  },
});

listingShema.post("findOneAndDelete", async (listing) => {
  if (listing) {
    await review.deleteMany({ _id: { $in: listing.reviews } });
  }
});

const Listing = mongoose.model("listening", listingShema);
module.exports = Listing;
