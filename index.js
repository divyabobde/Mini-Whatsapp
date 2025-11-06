const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const Chat = require("./models/chats.js");
const methodOverride = require("method-override");

// setup
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

// connect to MongoDB
main()
  .then(() => console.log("✅ MongoDB connection successful"))
  .catch((err) => console.log("❌ MongoDB error:", err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
}

// Home route
app.get("/", (req, res) => {
  res.send("working is hey");
});

// Show all chats
app.get("/chats", async (req, res) => {
  let chats = await Chat.find();
  console.log(chats);
  res.render("index", { chats });
});

// Form to create a new chat
app.get("/chat/new", (req, res) => {
  res.render("new.ejs");
});

// Handle new chat submission
app.post("/chats", async (req, res) => {
  let { from, msg, to } = req.body;
  let newChat = new Chat({
    from,
    to,
    msg,
    created_at: new Date(),
    updated_at: new Date(),
  });
  await newChat.save();
  console.log("✅ New chat saved:", newChat);
  res.redirect("/chats");
});

// Edit form
app.get("/chats/:id/edit", async (req, res) => {
  let { id } = req.params;
  let chat = await Chat.findById(id);
  res.render("edit.ejs", { chat });
});

// ✅ Update route (with updated_at timestamp)
app.put("/chats/:id", async (req, res) => {
  let { id } = req.params;
  let { msg } = req.body;

  let updatedChat = await Chat.findByIdAndUpdate(
    id,
    { msg, updated_at: new Date() }, // also updates timestamp
    { runValidators: true, new: true }
  );

  console.log("✅ Chat updated:", updatedChat);
  res.redirect("/chats");
});

// destroy
app.delete("/chats/:id",async (req,res)=>{
      let { id } = req.params;
   let DEletedchat=await  Chat.findByIdAndDelete(id);
   console.log(DEletedchat);
   res.redirect("/chats")
})

// Server
app.listen(8080, () => {
  console.log("🚀 Server is listening on port 8080");
});
