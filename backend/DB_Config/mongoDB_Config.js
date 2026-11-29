import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL);
    console.log("Database was connected successfully.");
  } catch (error) {
    console.log(`Error in connecting database: ${error.message}`);
    process.exit(1);
  }
};

export { connectDB };
