import mongoose from "mongoose";


const connectDB = async ()=>{
    try {
        await mongoose.connect(process.env.MONGO_URL);
         console.log("mongo db connect successfully!!");
    } catch (error) {
        console.log(`Error: ${error.message}`);
    }
}

export default connectDB;