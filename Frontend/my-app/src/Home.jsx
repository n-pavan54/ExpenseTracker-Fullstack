
import { useState } from "react";
import { createExpense } from "./services";
import { useNavigate } from "react-router-dom";

function Home() {

    const navigate = useNavigate();

    const [expense, setExpense] = useState({
        amount: "",
        description: "",
        title: "",
        category: "",
        paymentMode: "",
        expenseDate: "",
        merchantName: "",
        location: ""
    });

    // Handle input and dropdown changes
    const handleChange = (e) => {
        setExpense({
            ...expense,
            [e.target.name]: e.target.value
        });
    };

    // Save expense
    const save = async () => {
        try {

            const response = await createExpense(expense);

            console.log("Saved Expense:", response.data);

            alert("Expense saved successfully!");

            setExpense({
                amount: "",
                description: "",
                title: "",
                category: "",
                paymentMode: "",
                expenseDate: "",
                merchantName: "",
                location: ""
            });

            navigate("/get");

        } catch (error) {

            console.log("FULL ERROR:", error);
            console.log("STATUS:", error.response?.status);
            console.log("RESPONSE DATA:", error.response?.data);

            alert("Error: " + error.message);
        }
    };

    return (
        <div className="container mt-5">

            <div className="row justify-content-center">

                <div className="col-md-8 col-lg-6">

                    <div className="card shadow p-4">

                        <h2 className="text-center mb-4">
                            Expense Tracking - Insert
                        </h2>

                        {/* Amount */}
                        <div className="mb-3">
                            <input
                                type="number"
                                name="amount"
                                value={expense.amount}
                                className="form-control"
                                onChange={handleChange}
                                placeholder="Amount"
                                step="0.01"
                                min="0"
                            />
                        </div>

                        {/* Description */}
                        <div className="mb-3">
                            <input
                                type="text"
                                name="description"
                                value={expense.description}
                                className="form-control"
                                onChange={handleChange}
                                placeholder="Description"
                            />
                        </div>

                        {/* Title */}
                        <div className="mb-3">
                            <input
                                type="text"
                                name="title"
                                value={expense.title}
                                className="form-control"
                                onChange={handleChange}
                                placeholder="Title"
                            />
                        </div>

                        {/* Category */}
                        <div className="mb-3">
                            <select
                                name="category"
                                value={expense.category}
                                className="form-select"
                                onChange={handleChange}
                            >
                                <option value="">Select Category</option>
                                <option value="Electronics">Electronics</option>
                                <option value="Food">Food</option>
                                <option value="Travel">Travel</option>
                                <option value="Shopping">Shopping</option>
                                <option value="Education">Education</option>
                            </select>
                        </div>

                        {/* Payment Mode */}
                        <div className="mb-3">
                            <select
                                name="paymentMode"
                                value={expense.paymentMode}
                                className="form-select"
                                onChange={handleChange}
                            >
                                <option value="">Select Payment Mode</option>
                                <option value="Cash">Cash</option>
                                <option value="UPI">UPI</option>
                                <option value="Credit Card">Credit Card</option>
                                <option value="Debit Card">Debit Card</option>
                                <option value="Net Banking">Net Banking</option>
                            </select>
                        </div>

                        {/* Expense Date with Calendar Icon */}
                        <div className="mb-3">
                            <label className="form-label">
                                Expense Date
                            </label>

                            <input
                                type="date"
                                name="expenseDate"
                                value={expense.expenseDate}
                                className="form-control"
                                onChange={handleChange}
                                style={{
                                    cursor: "pointer",
                                    colorScheme: "light"
                                }}
                            />
                        </div>

                        {/* Merchant Name */}
                        <div className="mb-3">
                            <input
                                type="text"
                                name="merchantName"
                                value={expense.merchantName}
                                className="form-control"
                                onChange={handleChange}
                                placeholder="Enter merchant name"
                            />
                        </div>

                        {/* Location */}
                        <div className="mb-3">
                            <input
                                type="text"
                                name="location"
                                value={expense.location}
                                className="form-control"
                                onChange={handleChange}
                                placeholder="Enter location"
                            />
                        </div>

                        {/* Submit Button */}
                        <div className="d-grid">
                            <button
                                type="button"
                                className="btn btn-primary"
                                onClick={save}
                            >
                                Submit Expense
                            </button>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}

export default Home;
