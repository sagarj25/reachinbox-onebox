import imaps from "imap-simple";
import { simpleParser } from "mailparser";
import { imapConfig } from "../config/imapConfig.js";
import Email from "../models/Email.js"; // Import model

export const startImap = async (email, password) => {
  try {
    const connection = await imaps.connect(imapConfig(email, password));

    await connection.openBox("INBOX");

    // Fetch last 30 days emails
    const searchCriteria = ["ALL", ["SINCE", new Date(Date.now() - 30*24*60*60*1000)]];
    const fetchOptions = { bodies: [""], markSeen: false };

    const messages = await connection.search(searchCriteria, fetchOptions);

    for (const item of messages) {
      const all = item.parts.find(part => part.which === "");
      const parsed = await simpleParser(all.body);

      // Save to MongoDB
      const newEmail = new Email({
        account: email,
        folder: "INBOX",
        from: parsed.from.text,
        to: parsed.to ? parsed.to.value.map(v => v.address) : [],
        subject: parsed.subject,
        body: parsed.text,
        date: parsed.date,
      });

      await newEmail.save();
      console.log("Saved email:", parsed.subject);
    }

    // Start IDLE for real-time emails
    connection.on("mail", async () => {
      const newMessages = await connection.search(["UNSEEN"], fetchOptions);
      for (const item of newMessages) {
        const all = item.parts.find(part => part.which === "");
        const parsed = await simpleParser(all.body);

        const newEmail = new Email({
          account: email,
          folder: "INBOX",
          from: parsed.from.text,
          to: parsed.to ? parsed.to.value.map(v => v.address) : [],
          subject: parsed.subject,
          body: parsed.text,
          date: parsed.date,
        });

        await newEmail.save();
        console.log("📨 New email saved:", parsed.subject);
      }
    });

  } catch (error) {
    console.error("IMAP error:", error);
  }
};
