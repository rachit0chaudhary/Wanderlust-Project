const cloudinary = require("cloudinary").v2;
const { CloudinaryStorage } = require("multer-storage-cloudinary");

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.API_KEY,
  api_secret: process.env.API_SECRET,
  // ye jo hume key-value pair bana hai enhme key ki values by default yehe rehnge value ka naam env file me kuch bhi rekh sekete hai hum
});

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "wanderlust_dev",
    allowedFormats: ["png", "jpg", "jpeg"],
    // public_id: (req, file) => "computed-filename-using-request",
  },
});

module.exports = {
  cloudinary,
  storage,
};
