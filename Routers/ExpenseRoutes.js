import express from "express"
import { addExpense, getExpense, getSingleExpense, updateExpense, deleteExpense }
    from "../Controllers/ExpenseController.js"

const router = express.Router()

router.post("/insert", addExpense)
router.get("/view-all", getExpense)
router.get("/view/:id", getSingleExpense)
router.put("/edit/:id", updateExpense)
router.delete("/delete/:id", deleteExpense)

export default router
