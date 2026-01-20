const express = require("express");
const router = express.Router();


// Index route:
router.get("/", (req,res) =>{
    res.send("Get for user");
})

// show route: 
router.get("/:id", (req,res) =>{
    res.send("Get for show users");
})

// New route: 
router.post("/", (req,res) =>{
    res.send("POST for user");
})

// delete user: 
router.delete("/:id", (req,res) =>{
    res.send("Delete for user id");
})

module.exports = router;