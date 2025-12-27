// import mongoose from "mongoose"
// import { DB_NAME } from "../constant.js"

// const connectDB = async() =>{
//     console.log("DB_NAME:", DB_NAME);
//     try{
//         const response = await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
//         console.log("Database connected successfully")
//     }
//     catch(err){
//         console.log("Database connection failed", err)
//     }
// }

// export default connectDB


// import mongoose from "mongoose";
// import { DB_NAME } from "../constant.js";

// const connectDB = async () => {
//   try {
//     const uri = `${process.env.MONGODB_URI}/${DB_NAME}`;
//     await mongoose.connect(uri);
//     console.log("Database connected successfully");
//   } catch (err) {
//     console.log("Database connection failed", err);
//     process.exit(1);
//   }
// };

// export default connectDB;


import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Database connected successfully");
  } catch (err) {
    console.error("Database connection failed", err);
    process.exit(1);
  }
};

export default connectDB;

