import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../api";
import SiteHeader from "../components/SiteHeader";
import '../styling/OrderHistory.css';

function OrderHistory() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [deleteError, setDeleteError] = useState("");
    const username = localStorage.getItem("user");
    const navigate = useNavigate();

    useEffect(() => {
        const fetchOrders = async () => {
            if (!username) {
                setLoading(false);
                return;
            }
            try {
                const userRes = await fetch(`${API_BASE_URL}/get_user_id`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ username })
                });

                
                const userData = await userRes.json();
                const user_id = userData.user_id;
                if(!user_id) throw new Error("Invalid user ID returned from backend");

                const ordersRes = await fetch(`${API_BASE_URL}/orders`, {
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

                setOrders(ordersData);
                setLoading(false);

            } catch (err) {
                console.error(err);
                setError("Could not load your orders. Check that the server is running.");
                setLoading(false);
            }
        };

        fetchOrders();
    }, [username]);

    const handleDeleteOrder = async (orderId) => {
        setDeleteError("");
        try {
            const res = await fetch(`${API_BASE_URL}/delete_order`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ order_id: orderId })
        });

        if (!res.ok) {
            const errorData = await res.json();
            throw new Error(errorData.error || "Failed to delete order");
        }

        // Update local state to remove this order
        setOrders(prevOrders => prevOrders.filter(order => order.id !== orderId));
        } catch (err) {
            console.error("Delete error:", err);
            setDeleteError("Could not delete this order. Please try again.");
        }
    };


    const formatMoney = (amount) => `$${amount.toFixed(2)}`;

    const formatDate = (timestamp) => {
        if (!timestamp) return "";
        const date = new Date(timestamp.replace(" ", "T") + "Z");
        return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
    };

    const renderPage = (content) => (
        <div>
            <SiteHeader />
            <main className="page page-narrow">
                <div className="page-header">
                    <h1 className="page-title">Orders</h1>
                    {orders.length > 0 && <span className="meta">{orders.length} {orders.length === 1 ? "order" : "orders"}</span>}
                </div>
                {content}
            </main>
        </div>
    );

    if (!username) {
        return renderPage(
            <p className="notice">
                <Link to="/login">Log in</Link> or <Link to="/register">create an account</Link> to see your orders.
            </p>
        );
    }

    if (loading) return renderPage(<p className="meta">Loading orders</p>);
    if (error) return renderPage(<p className="notice">{error}</p>);
    if (!Array.isArray(orders) || orders.length === 0) {
        return renderPage(
            <div className="card empty-state">
                <p>You have not placed any orders yet</p>
                <button type="button" className="btn btn-primary" onClick={() => navigate('/dashboard')}>
                    Browse products
                </button>
            </div>
        );
    }

    return renderPage(
        <div className="order-list">
            {deleteError && <p className="form-error" role="alert">{deleteError}</p>}
            {orders.map(order => (
                <article key={order.id} className="order-card card">
                    <header className="order-card-header">
                        <h2 className="section-title">Order {order.id}</h2>
                        <span className="meta">{formatDate(order.created_at)}</span>
                    </header>

                    <div className="receipt-lines">
                        {(order.items || []).map((item, index) => (
                            <div key={index} className="receipt-line">
                                <span>{item.name} × {item.quantity}</span>
                                <span>{formatMoney(item.price * item.quantity)}</span>
                            </div>
                        ))}
                        <div className="receipt-rule" />
                        <div className="receipt-line receipt-muted"><span>Subtotal</span><span>{formatMoney(order.subtotal)}</span></div>
                        <div className="receipt-line receipt-muted"><span>Tax</span><span>{formatMoney(order.tax)}</span></div>
                        <div className="receipt-line receipt-muted">
                            <span>{order.delivery_type === "express" ? "Express delivery" : "Standard delivery"}</span>
                            <span>{formatMoney(order.delivery_cost)}</span>
                        </div>
                        {order.discount_amount > 0 && (
                            <div className="receipt-line receipt-discount">
                                <span>Discount {order.discount_code ? order.discount_code.toUpperCase() : ""}</span>
                                <span>-{formatMoney(order.discount_amount)}</span>
                            </div>
                        )}
                        <div className="receipt-rule" />
                        <div className="receipt-line receipt-total"><span>Total</span><span>{formatMoney(order.total)}</span></div>
                    </div>

                    <div className="order-card-actions">
                        <button type="button" onClick={() => handleDeleteOrder(order.id)} className="btn btn-danger">
                            Delete order
                        </button>
                    </div>
                </article>
            ))}
        </div>
    );
}

export default OrderHistory;
