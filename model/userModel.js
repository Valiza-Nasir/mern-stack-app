import mongoose from "mongoose";
import userSchema from "../schema/userSchema.js";

const userModel= mongoose.model("user_data",userSchema)

export default userModel