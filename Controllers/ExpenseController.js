import ExpenseSchema from "../Models/ExpenseSchema.js";

export const addExpense = async (req, res) => {
    try {
        const { title, amount, catg } = req.body;
        const newExpense = await ExpenseSchema.create(
            {
                title: title,
                amount: amount,
                catg: catg,
            }
        )
        res.json({ success: true, message: "New Entry Added" })
        // Creat({}) -> is used t o take inserts.
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Some Internal Issue" })
    }
}

export const getExpense = async (req, res) => {
    try {
        const allExpenses = await ExpenseSchema.find();
        res.json({ success: true, expenses: allExpenses })
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Some Internal Issue" })
    }
}

export const deleteExpense = async (req, res) => {
    try {
        const expense = await ExpenseSchema.findById(req.params.id)
        if (!expense) {
            res.json({ success: false, message: "Entry not found!" });
        } else {
            await ExpenseSchema.findByIdAndDelete(req.params.id);
            res.json({ success: true, message: "Entry Deleted" });
        }
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Some Internal Issue" })
    }
}

export const updateExpense = async (req, res) => {
    try {
        const expense = await ExpenseSchema.findById(req.params.id)
        if (!expense) {
            res.json({ success: false, message: "Entry not found!" });
        } else {
            const modifiedExpenses = {};
            const { title, amount, catg } = req.body
            if (title) modifiedExpenses.title = title
            if (amount) modifiedExpenses.amount = amount
            if (catg) modifiedExpenses.catg = catg
            await ExpenseSchema.findByIdAndUpdate(req.params.id, modifiedExpenses)
            res.json({ success: true, message: "Entry Updated" })
        }
    }
    catch (error) {
        console.log(error);
        res.json({ success: false, message: "Some Internal Issue" })
    }
}

export const getSingleExpense = async (req, res) => {
    try {
        const expense = await ExpenseSchema.findById(req.params.id)
        res.json({ success: true, expenseDetails: expense })
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Some Internal Issue" })
    }
}