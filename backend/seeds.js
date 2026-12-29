
const mongoose = require("mongoose");
require("dotenv").config();

const User = require("./src/models/User.model");

const users = [
  {
    clerkId: "user_demo_001",
    email: "john@example.com",
    fullName: "John Smith",
    profilePic: "https://i.pravatar.cc/150?img=11",
  },
  {
    clerkId: "user_demo_002",
    email: "sarah@example.com",
    fullName: "Sarah Johnson",
    profilePic: "https://i.pravatar.cc/150?img=47",
  },
  {
    clerkId: "user_demo_003",
    email: "alex@example.com",
    fullName: "Alex Williams",
    profilePic: "https://i.pravatar.cc/150?img=12",
  },
  {
    clerkId: "user_demo_004",
    email: "emma@example.com",
    fullName: "Emma Brown",
    profilePic: "https://i.pravatar.cc/150?img=44",
  },
  {
    clerkId: "user_demo_005",
    email: "david@example.com",
    fullName: "David Wilson",
    profilePic: "https://i.pravatar.cc/150?img=13",
  },
];

const seedUsers = async () => {
  try {
    console.log("Connected Database:", mongoose.connection.name);
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected successfully!");

    await User.deleteMany({ clerkId: /^user_demo_/ });

    await User.insertMany(users);

    console.log("5 fake users inserted successfully!");

  } catch (error) {
    console.error("Seeding failed:", error, error.message);
  } finally {
    await mongoose.disconnect();
    console.log("MongoDB disconnected!");
  }
};

seedUsers();
