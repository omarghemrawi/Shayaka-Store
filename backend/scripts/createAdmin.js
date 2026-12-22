import connectDB from "../config/db.js";
import Admin from "../models/adminModel.js";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const createAdmin = async () => {
  try {
    await connectDB();
    const password = process.env.ADMIN_PASSWORD || "admin123";
    const email = process.env.ADMIN_EMAIL || "shayaka@gmail.com";

    if (!email || !password) {
      throw new Error("Admin email and password must be provided.");
    }
    const existingAdmin = await Admin.findOne({ email });
    if (existingAdmin) {
      console.log("Admin already exists with this email.");
      return;
    }
    const hashedPassword = await bcrypt.hash(password, 10);

    const admin = await Admin.create({
      email,
      password: hashedPassword,
      role: "admin",
    });

    console.log("Admin created successfully!");
    console.log("Admin Email:", admin.email);
  } catch (err) {
    console.error("Error creating admin:", err);
  } finally {
    await mongoose.disconnect();
    console.log("Database connection closed.");
  }
};

createAdmin();
