const express = require("express");
const router = express.Router({mergeParams: true});
const wrapAsync = require("../utils/wrapAsync");
const ExpressError = require("../utils/ExpressError");
const {reviewSchema} = require("../schema.js");
const Review = require("../models/review.js");
const Listing = require("../models/listing");
const {isLoggedIn} = require("../utils/middleware.js");


const validateReview = (req,res,next)=>{
    let {error} = reviewSchema.validate(req.body);
    if(error){
        let errMsg = error.details.map((el) => el.message).join(",")
        throw new ExpressError(400, errMsg);
    }else{
        next();
    }
}

// Reviews route: 
router.post("/", isLoggedIn, validateReview, wrapAsync(async(req,res) =>{
  let listing =  await Listing.findById(req.params.id);
  let newReview = new Review(req.body.review);
  newReview.author = req.user._id;

  listing.reviews.push(newReview);

  await newReview.save();
  await listing.save();

console.log("new review save");
req.flash("success", "New Review Created")
res.redirect(`/listings/${req.params.id}`);
}));

// REVIEW DELETE ROUTE:
router.delete("/:reviewId", isLoggedIn, wrapAsync(async(req,res) =>{
    let {id, reviewId} = req.params;
    const review = await Review.findById(reviewId);
    
    if (!review.author.equals(req.user._id)) {
        req.flash("error", "You don't have permission to delete this review!");
        return res.redirect(`/listings/${id}`);
    }

    await Listing.findByIdAndUpdate(id, {$pull: {reviews: reviewId}});
    await Review.findByIdAndDelete(reviewId);
    req.flash("success", "Review Deleted")
    res.redirect(`/listings/${id}`)
}))

module.exports = router;