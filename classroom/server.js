const express = require("express");
const app = express();
const users = require("./routes/user");
const posts = require("./routes/post");
const session = require("express-session");
const flash = require("connect-flash");
const path = require("path");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/views"));

const sesseionOptions = {
  secret: "mysecretcide",
  resave: false,
  saveUninitialized: true,
};

app.use(session(sesseionOptions));
app.use(flash());

app.use((req,res,next) =>{
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  next();
})

app.get("/register", (req, res) => {
  let { name = "anonymous" } = req.query;
  req.session.name = name;
  if(name == "anonymous"){
    req.flash("error", "user not registerd");
  }else{
    req.flash("success", "user registerd successfully!");
  }
  res.redirect("/hello");
});

app.get("/hello", (req, res) => {
  res.render("page.ejs", { name: req.session.name,});
});

// app.get("/test", (req,res) =>{
//     if(req.session.count){
//         req.session.count++;
//     }else{
//         req.session.count = 1;
//     }
//     res.send(`your are a ${req.session.count} request times`);
// })

app.listen(3000, () => {
  console.log("server is listening on port 3000");
});
