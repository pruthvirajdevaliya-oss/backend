import mongoose from "mongoose";
import {DB_NAME} from "../constants.js";
const connectDB = async()=>{
    try{
        const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
        console.log("MongoDB connected successfully")
    }
    catch (error) {
        console.log("database connection error",error)
        throw error;
    }
}
export default connectDB;