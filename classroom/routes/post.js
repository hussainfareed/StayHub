const express = require("express");
const router = express.Router();


// Index:
router.get("/", (req,res) =>{
    res.send("get for posts");
})

// show: 
router.get("/:id", (req,res) =>{
    res.send("Get for show posts");
})

// POST: 
router.post("/", (req,res) =>{
    res.send("POST for user");
})

// Delete: 
router.delete("/:id", (req,res) =>{
    res.send("Delete for post id");
})

module.exports = router;