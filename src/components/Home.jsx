import { useState } from "react";

const API_BASE = "http://192.168.0.149:8080/api/items"; // change when deployed

const Home = () => {
    const [searchId, setSearchId] = useState("");
    const [item, setItem] = useState(null);

    const [form, setForm] = useState({
        name: "",
        description: "",
        price: "",
        quantity: ""
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // 🔍 Search by ID
    const handleSearch = async () => {
        if (!searchId) {
            alert("Please enter ID");
            return;
        }

        try {
            setLoading(true);
            setError("");
            setSuccess("");

            const res = await fetch(`${API_BASE}/${searchId}`);

            const data = await res.json(); // 👈 Always parse JSON

            if (!res.ok) {
                throw new Error(data.message || "Item not found");
            }

            setItem(data);
        } catch (err) {
            setItem(null);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };


    // ✏ Handle Input Change
    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    // ✅ Validation
    const validate = () => {
        if (!form.name.trim()) return "Name is required";
        if (!form.description.trim()) return "Description is required";
        if (!form.price || form.price <= 0) return "Valid price required";
        if (!form.quantity || form.quantity < 1) return "Valid quantity required";
        return null;
    };

    // ➕ Create Item (POST)
    const handleSubmit = async (e) => {
        e.preventDefault();

        const validationError = validate();
        if (validationError) {
            setError(validationError);
            return;
        }

        try {
            setLoading(true);
            setError("");
            setSuccess("");

            const res = await fetch(API_BASE, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...form,
                    price: Number(form.price),
                    quantity: Number(form.quantity)
                })
            });

            if (!res.ok) throw new Error("Failed to create item");

            const data = await res.json();
            setSuccess("Item created successfully!");
            setForm({ name: "", description: "", price: "", quantity: "" });
            setItem(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ maxWidth: "700px", margin: "40px auto", fontFamily: "Arial" }}>
            <h2>Fetch & Create Item</h2>

            {/* 🔍 Search Section */}
            <div style={{ marginBottom: "25px" }}>
                <h3>Search Item by ID</h3>
                <input
                    type="number"
                    placeholder="Enter ID"
                    value={searchId}
                    onChange={(e) => setSearchId(e.target.value)}
                    style={{ padding: "8px", width: "60%" }}
                />
                <button onClick={handleSearch} style={btnStyle}>
                    Search
                </button>
            </div>

            {/* ➕ Create Section */}
            <div style={{ border: "1px solid #ddd", padding: "20px", borderRadius: "8px" }}>
                <h3>Create New Item</h3>

                <form onSubmit={handleSubmit}>
                    <input name="name" placeholder="Name" value={form.name} onChange={handleChange} style={inputStyle} />
                    <input name="description" placeholder="Description" value={form.description} onChange={handleChange} style={inputStyle} />
                    <input name="price" type="number" placeholder="Price" value={form.price} onChange={handleChange} style={inputStyle} />
                    <input name="quantity" type="number" placeholder="Quantity" value={form.quantity} onChange={handleChange} style={inputStyle} />

                    <button type="submit" style={btnStyle}>
                        Create Item
                    </button>
                </form>
            </div>

            {loading && <p>Loading...</p>}
            {error && <p style={{ color: "red" }}>{error}</p>}
            {success && <p style={{ color: "green" }}>{success}</p>}

            {/* 📊 Result */}
            {item && (
                <div style={resultBox}>
                    <h3>Result:</h3>
                    <pre>{JSON.stringify(item, null, 2)}</pre>
                </div>
            )}
        </div>
    );
};

const inputStyle = {
    display: "block",
    width: "97%",
    margin: "8px 0",
    padding: "8px"
};

const btnStyle = {
    padding: "8px 16px",
    marginLeft: "10px",
    cursor: "pointer"
};

const resultBox = {
    marginTop: "20px",
    padding: "15px",
    border: "1px solid #ddd",
    borderRadius: "8px"
};

export default Home;
