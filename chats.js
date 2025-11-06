const mongoose = require("mongoose");

const chatsSchema = new mongoose.Schema({
  from: {
    type: String,
    required: true,   // ✅ should be 'required', not 'require'
  },
  to: {
    type: String,
    required: true,   // ✅ same here
  },
  msg: {
    type: String,
    maxLength: 50,
  },
  created_at: {
    type: Date,
    required: true,   // ✅ corrected spelling
  },
  updated_at: {
    type: Date,
    required: true,   // ✅ corrected spelling
  },
});

const Chat = mongoose.model("Chat", chatsSchema);

module.exports = Chat;
