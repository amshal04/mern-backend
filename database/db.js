import mongoose from "mongoose";
import "dotenv/config";

const connectDb = async () => {
  try {
    const MONGODB_URI = process.env.MONGODB_URI;

    await mongoose
      .connect(MONGODB_URI)
      .then((res) => {
        console.log("Mongodb connected");
      })
      .catch((err) => {
        console.log(err);
      });
  } catch (error) {
    console.log(error);
  }
};

export default connectDb;