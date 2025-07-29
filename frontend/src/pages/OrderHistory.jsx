import React, { useEffect, useState } from "react";
import '../styling/OrderHistory.css';

function OrderHistory() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const username = localStorage.getItem("user");

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                console.log("sending username to backend:", username);
                const userRes = await fetch("http://localhost:8000/get_user_id", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ username })
                });

                
                const userData = await userRes.json();
                const user_id = userData.user_id;
                console.log("User ID received:", user_id);
                if(!user_id) throw new Error("Invalid user ID returned from backend");

                const ordersRes = await fetch("http://localhost:8000/orders", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ user_id })
                });

                if(!ordersRes.ok) {
                    const errorData = await ordersRes.json();
                    throw new Error(errorData.error || "Failed to catch orders");
                }

                const ordersData = await ordersRes.json();
                if(!Array.isArray(ordersData)) {
                    throw new Error("Backend did not return an array");
                }

                console.log("Orders received:", ordersData);
                setOrders(ordersData);
                setLoading(false);

            } catch (err) {
                console.error(err);
                setError("Error fetching orders");
                setLoading(false);
            }
        };

        fetchOrders();
    }, [username]);

    const handleDeleteOrder = async (orderId) => {
        try {
            const res = await fetch("http://localhost:8000/delete_order", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ order_id: orderId })
        });

        if (!res.ok) {
            const errorData = await res.json();
            console.log("Error data: ", errorData); // DELETE
            throw new Error(errorData.error || "Failed to delete order");
        }

        // Update local state to remove this order
        setOrders(prevOrders => prevOrders.filter(order => order.id !== orderId));
        } catch (err) {
            console.error("Delete error:", err);
            setError("Error deleting this order");
        }
    };


    if (loading) return <p>Loading orders...</p>;
    if (error) return <p>{error}</p>;
    if (!Array.isArray(orders) || orders.length === 0) {
        return(
            <div className="orders-container">
                <h2 className="cart-title">Your Orders</h2>
                <div className="cart-empty">
                    <p>You haven't placed any orders yet.</p>
                    <button className="cart-button" onClick={() => window.location.href = '/dashboard'}>
                        Return to Shopping
                    </button>
                </div>
            </div>

        )

    }

    return (
        <div className="order-history">

            <button className="back-btn-orderHistory" onClick={() => window.location.href = '/dashboard'}>
                ← Back to Dashboard
            </button>

            <h2>Your Order History</h2>
            {orders.map(order => (
                <div key={order.id} className="order-summary">
                    <h3>Order Summary</h3>
                    <ul>
                        <li>Delivery Type: {order.delivery_type}</li>
                        <li>Subtotal: ${order.subtotal.toFixed(2)}</li>
                        <li>Tax: ${order.tax.toFixed(2)}</li>
                        <li>Delivery: ${order.delivery_cost.toFixed(2)}</li>
                        {order.discount_amount > 0 && <li>Discount: -${order.discount_amount.toFixed(2)}</li>}
                        <li><strong>Total: ${order.total.toFixed(2)}</strong></li>
                    </ul>

                    <button onClick={() => handleDeleteOrder(order.id)} className="delete-btn">
                        Delete Order
                    </button>


                </div>
            ))}
        </div>
    );
}

export default OrderHistory;
