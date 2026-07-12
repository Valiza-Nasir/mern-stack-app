import mongoose from "mongoose"

const userSchema = new mongoose.Schema({
    title:{
        type :String,
        required : [true, "Name is required"]
    },
    description:{
        type :String,
        required : [true, "Name is required"]
    },
})

export default userSchema;