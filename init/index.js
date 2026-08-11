const path = require("path");

require("dotenv").config({
    path: path.resolve(__dirname, "../.env"),
});
const mongoose = require('mongoose');
const  initData =require("./data.js");
const Listing = require("../models/listing.js");
const MONGO_URL = process.env.MONGO_URL;
main()
    .then(() => {
        console.log("Connected to MongoDB");
    })
    .catch((err) => {
        console.log(err);
    })

async function main() { 
  await mongoose.connect(MONGO_URL);

}

const initDB = async () => {
    await Listing.deleteMany({}); //Delete Existing Data
     initData.data = initData.data.map((obj) => ({...obj,owner:"6a6b2297fe8dd26caa498f66"}));
    await Listing.insertMany(initData.data);
    console.log(`${initData.data.length} listings inserted successfully`);
    mongoose.connection.close();
};

initDB();