const { object } = require("joi");
const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js")

const listingSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  description: String,

  // use `default` so a missing/empty value gets a sensible image URL
 image: {
  filename: String,
  url: {
    type: String,
    default:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=60",

    set: (v) =>
      v === ""
        ? "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=60"
        : v,
  },
},

  price: Number,
  location: String,
  country: String,
  reviews: [{
      type: Schema.Types.ObjectId,
      ref: "Review", 
  }]
});

listingSchema.post("findOneAndDelete",async(listing)=>{

  console.log("POST MIDDLEWARE RUNNING");
    console.log(listing.reviews);

  if(listing){
      await Review.deleteMany({_id: {$in:listing.reviews}});
  }
    
})

const Listing = mongoose.model("Listing", listingSchema);

module.exports = Listing;
