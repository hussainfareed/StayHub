const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync");
const ExpressError = require("../utils/ExpressError");
const {listingSchema} = require("../schema.js");
const Listing = require("../models/listing");
const {isLoggedIn, isOwner} = require("../utils/middleware.js");


const validateListing = (req,res,next)=>{
    let {error} = listingSchema.validate(req.body);
    if(error){
        let errMsg = error.details.map((el) => el.message).join(",")
        throw new ExpressError(400, errMsg);
    }else{
        next();
    }
};

// INDEX ROUTE:
router.get("/", async(req,res) =>{
   const  allListings =  await Listing.find({});
   res.render("listings/index.ejs", {allListings});
})

// NEW ROUTE:
router.get("/new", isLoggedIn, (req,res) =>{
    res.render("listings/new.ejs");
})

//SHOW ROUTE:
router.get("/:id", async(req,res) =>{
    let {id} = req.params;
    const listing = await Listing.findById(id).populate({path: "reviews", populate: {path: "author"}}).populate("owner");
    if(!listing){
        req.flash("error", "Listing you requested for does not exist");
        return res.redirect("/listings");
    }
    console.log(listing);
    res.render("listings/show.ejs", {listing});
})

//CREATE ROUTE:
router.post("/new", isLoggedIn, validateListing, wrapAsync(async(req,res) =>{
    let newListing = await new Listing(req.body.listing);
    newListing.owner = req.user._id;
    await newListing.save();
    req.flash("success", "New Listing Created")
    res.redirect("/listings");
}));

// EDIT ROUTE:
router.get("/:id/edit", isLoggedIn, isOwner, wrapAsync(async(req,res) =>{
    let {id} = req.params;
    const listing = await Listing.findById(id);
     if(!listing){
        req.flash("error", "Listing you requested for does not exist");
        return res.redirect("/listings");
    }
    res.render("listings/edit.ejs", {listing});
}))

// UPDATE ROUTE:
router.put("/:id", isLoggedIn, isOwner, validateListing, wrapAsync(async(req,res) =>{
   let {id} = req.params;
   let updateListing = await Listing.findByIdAndUpdate(id, {...req.body.listing});
   console.log(updateListing);
   req.flash("success", "Listing Updated")
   res.redirect(`/listings/${id}`);
}))

// DELETE ROUTE:
router.delete("/:id", isLoggedIn, isOwner, wrapAsync(async(req,res) =>{
    let {id} = req.params;
    let deleteListing = await Listing.findByIdAndDelete(id);
    console.log(deleteListing);
    req.flash("success", "Listing Deleted")
    res.redirect("/listings");
}));

module.exports = router;
