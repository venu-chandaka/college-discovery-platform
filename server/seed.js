import dotenv from "dotenv";
import connectDB from "./config/db.js";
import College from "./models/College.js";
import colleges from "./data/colleges.js";

dotenv.config();

connectDB();

const importData = async () => {

  try {

    await College.deleteMany();

    await College.insertMany(colleges);

    console.log("Data Imported");

    process.exit();

  } catch (error) {

    console.log(error);

    process.exit(1);
  }
};

importData();