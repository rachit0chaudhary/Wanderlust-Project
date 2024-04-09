const { default: mongoose } = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listening.js");

const dburll = process.env.ATLAS_URL;

main()
  .then(() => {
    console.log("connected");
  })
  .catch((error) => {
    console.log(error);
  });

async function main() {
  await mongoose.connect(dburll);
}

const initDB = async () => {
  await Listing.deleteMany({});
  initData.data = initData.data.map((obj) => ({
    ...obj,
    owner: "66128e11fcc604549ba3f38c",
  }));
  await Listing.insertMany(initData.data);
  console.log("data was initialized");
};

initDB();
