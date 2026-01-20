const mongoose = require("mongoose");
const Listing = require("../models/listing.js");
const initData = require("./data.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/StayHub";

async function main() {
    try {
        await mongoose.connect(MONGO_URL);
        console.log("successfully connected to Db");
        
        // Connection confirm hone ke baad hi data function chalana hai
        await initDb(); 
        
    } catch (err) {
        console.log("Connection Error:", err);
    }
}

let initDb = async () => {
    // Purana data delete karein
    await Listing.deleteMany({});
    console.log("Purana data delete ho gaya");

    // Naya data insert karein
    await Listing.insertMany(initData.data);
    console.log("Data was initialized successfully!"); // Yeh message aana zaroori hai
};

main();