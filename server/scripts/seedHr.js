import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import HRUser from "../src/models/HRUser.js";

const run = async () => {
  const { MONGODB_URI, HR_NAME, HR_EMAIL, HR_PASSWORD } = process.env;
  if (!MONGODB_URI || !HR_EMAIL || !HR_PASSWORD) throw new Error("Set MONGODB_URI, HR_EMAIL and HR_PASSWORD in server/.env");
  if (HR_PASSWORD.length < 12) throw new Error("HR_PASSWORD must be at least 12 characters.");
  await mongoose.connect(MONGODB_URI);
  const passwordHash = await bcrypt.hash(HR_PASSWORD, 12);
  const user = await HRUser.findOneAndUpdate(
    { email: HR_EMAIL.toLowerCase() },
    { $set: { name: HR_NAME || "HR Administrator", email: HR_EMAIL.toLowerCase(), passwordHash, role: "HR", isActive: true } },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );
  console.log(`HR account provisioned: ${user.email}`);
  await mongoose.disconnect();
};
run().catch(async err => { console.error(err.message); await mongoose.disconnect().catch(() => { }); process.exit(1); });
