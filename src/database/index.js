import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        await mongoose.connect("mongodb://localhost:27017/urbanStay");
        console.log("Database connected successfully");
    } catch (error) {
        console.error("Database connection error:", error);
    }
};

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
});

export default User = mongoose.model("user", userSchema);