
import { useEffect, useState } from "react";
import {
    getExpenses,
    deleteExpense,
    updateExpense
} from "./services";

function GetData() {

    const [expenses, setExpenses] = useState([]);
    const [editExpense, setEditExpense] = useState(null);

    // GET ALL EXPENSES
    const loadData = async () => {
        try {
            const response = await getExpenses();
            setExpenses(response.data);
        }
        catch (error) {
            console.log("Error fetching expenses:", error);
        }
    };

    // DELETE EXPENSE
    const handleDelete = async (expenseId) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this expense?"
        );

        if (!confirmDelete) return;

        try {
            await deleteExpense(expenseId);
            alert("Expense deleted successfully!");
            loadData();
        }
        catch (error) {
            console.log("Delete Error:", error);
            alert("Unable to delete expense!");
        }
    };

    // OPEN EDIT FORM
    const handleEdit = (expense) => {
        setEditExpense({ ...expense });
    };

    // HANDLE EDIT INPUT CHANGES
    const handleChange = (e) => {
        setEditExpense({
            ...editExpense,
            [e.target.name]: e.target.value
        });
    };

    // UPDATE EXPENSE
    const handleUpdate = async () => {

        try {
            await updateExpense(
                editExpense.expenseId,
                editExpense
            );

            alert("Expense updated successfully!");

            setEditExpense(null);

            loadData();
        }
        catch (error) {
            console.log("Update Error:", error);
            alert("Unable to update expense!");
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    return (
        <div className="container mt-4">

            <h2>GET DATA COMPONENT</h2>

            {/* EDIT FORM */}
            {editExpense && (

                <div className="card shadow p-4 mb-4">

                    <h3>Update Expense</h3>

                    <input
                        type="text"
                        name="title"
                        value={editExpense.title || ""}
                        className="form-control mb-3"
                        placeholder="Title"
                        onChange={handleChange}
                    />

                    <input
                        type="text"
                        name="description"
                        value={editExpense.description || ""}
                        className="form-control mb-3"
                        placeholder="Description"
                        onChange={handleChange}
                    />

                    <input
                        type="number"
                        name="amount"
                        value={editExpense.amount || ""}
                        className="form-control mb-3"
                        placeholder="Amount"
                        onChange={handleChange}
                    />

                    <select
                        name="category"
                        value={editExpense.category || ""}
                        className="form-select mb-3"
                        onChange={handleChange}
                    >
                        <option value="">Select Category</option>
                        <option value="Electronics">Electronics</option>
                        <option value="Food">Food</option>
                        <option value="Travel">Travel</option>
                        <option value="Shopping">Shopping</option>
                        <option value="Education">Education</option>
                    </select>

                    <select
                        name="paymentMode"
                        value={editExpense.paymentMode || ""}
                        className="form-select mb-3"
                        onChange={handleChange}
                    >
                        <option value="">Select Payment Mode</option>
                        <option value="Cash">Cash</option>
                        <option value="UPI">UPI</option>
                        <option value="Credit Card">Credit Card</option>
                        <option value="Debit Card">Debit Card</option>
                        <option value="Net Banking">Net Banking</option>
                    </select>

                    <input
                        type="date"
                        name="expenseDate"
                        value={editExpense.expenseDate || ""}
                        className="form-control mb-3"
                        onChange={handleChange}
                    />

                    <input
                        type="text"
                        name="merchantName"
                        value={editExpense.merchantName || ""}
                        className="form-control mb-3"
                        placeholder="Merchant Name"
                        onChange={handleChange}
                    />

                    <input
                        type="text"
                        name="location"
                        value={editExpense.location || ""}
                        className="form-control mb-3"
                        placeholder="Location"
                        onChange={handleChange}
                    />

                    <div className="d-flex gap-2">

                        <button
                            className="btn btn-success"
                            onClick={handleUpdate}
                        >
                            Update Expense
                        </button>

                        <button
                            className="btn btn-secondary"
                            onClick={() => setEditExpense(null)}
                        >
                            Cancel
                        </button>

                    </div>

                </div>
            )}

            {/* EXPENSE TABLE */}
            <table className="table table-striped table-bordered">

                <thead>
                    <tr>
                        <th>EID</th>
                        <th>Title</th>
                        <th>Description</th>
                        <th>Category</th>
                        <th>Amount</th>
                        <th>Payment Mode</th>
                        <th>Expense Date</th>
                        <th>Merchant Name</th>
                        <th>Location</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>

                    {expenses.map(e => (

                        <tr key={e.expenseId}>

                            <td>{e.expenseId}</td>
                            <td>{e.title}</td>
                            <td>{e.description}</td>
                            <td>{e.category}</td>
                            <td>{e.amount}</td>
                            <td>{e.paymentMode}</td>
                            <td>{e.expenseDate}</td>
                            <td>{e.merchantName}</td>
                            <td>{e.location}</td>

                            <td>
                                <div className="d-flex gap-2">

                                    <button
                                        className="btn btn-warning btn-sm"
                                        onClick={() => handleEdit(e)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="btn btn-danger btn-sm"
                                        onClick={() => handleDelete(e.expenseId)}
                                    >
                                        Delete
                                    </button>

                                </div>
                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>
    );
}

export default GetData;
