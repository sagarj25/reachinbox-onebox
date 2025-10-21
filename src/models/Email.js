import mongoose from "mongoose";

const emailSchema = new mongoose.Schema(
  {
    account: { type: String, required: true }, // email account
    folder: { type: String, default: "INBOX" },
    from: { type: String, required: true },
    to: [{ type: String }],
    subject: { type: String },
    body: { type: String },
    date: { type: Date },
    aiCategory: {
      type: String,
      enum: ["Interested", "Meeting Booked", "Not Interested", "Spam", "Out of Office", "Uncategorized"],
      default: "Uncategorized",
    },
  },
  { timestamps: true }
);

const Email = mongoose.model("Email", emailSchema);
export default Email;
