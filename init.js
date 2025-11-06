const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const Chat = require("./models/chats.js");

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// ✅ Connect to MongoDB
main()
  .then(() => {
    console.log("Connection successful");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
}

// ✅ Insert multiple chat documents
const allchat = [
  {
    from: "div",
    to: "vy",
    msg: "hello jii",
    created_at: Date.now(),
  },
  {
    from: "diya",
    to: "vishal",
    msg: "kaisa hai?",
    created_at: Date.now(),
  },
  {
    from: "divya",
    to: "v",
    msg: "good morning!",
    created_at: Date.now(),
  },
  {
    from: "d",
    to: "vy",
    msg: "what’s up?",
    created_at: Date.now(),
  },
  {
    from: "div",
    to: "vy",
    msg: "take care!",
    created_at: Date.now(),
  },
];

// ✅ Proper way to insert
Chat.insertMany(allchat)
  .then(() => console.log("Chats inserted successfully"))
  .catch((err) => console.log(err));
