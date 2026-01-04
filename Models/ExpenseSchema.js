import mongoose from "mongoose";
const { Schema } = mongoose
const ExpenseSchema = new Schema({
    title: {
        type: String,

    },
    amount: {
        type: Number,
    },
    catg: {
        type: String,
    }
},{timestamps:true}
);
export default mongoose.model("expense",ExpenseSchema);