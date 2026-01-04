import express from "express"
import Connect_Db from "./Db.js"
import cors  from  "cors"
// import ExpenseSchema from "./Models/ExpenseSchema.js"
import expenseRoute from "./Routers/ExpenseRoutes.js"
const app = express()
app.use(express.json())
app.use(cors())
Connect_Db()
app.use('/api/expense',expenseRoute)
//To insert the express details 
// app.post("/api/insert", async (req, res) => {
// });

const PORT = 7000
app.listen(PORT, () => {
    // This is common way not standard way 
    // console.log("Server is running on PORT:"+PORT)
    //The below is standard way #it is not single quote it is the kep beside 1.
    console.log(`Server is running on port${PORT}`)
})