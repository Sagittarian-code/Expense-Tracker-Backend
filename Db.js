import mongoose from "mongoose"
// const Mongo_URI="mongodb://localhost:27017/curd"
const Mongo_URI="mongodb+srv://Sagittarian:Unchallian@cluster0.kcnyzx6.mongodb.net/ExpensesCurd"
const Connect_Db=async()=>{
    try {
        await mongoose.connect(Mongo_URI)
        console.log("MongoDb Connected")
    } catch (error) {
      console.log(error)  
    }
}
export default Connect_Db;