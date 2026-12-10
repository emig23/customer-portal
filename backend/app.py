import os
from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS
import sqlite3
from werkzeug.security import generate_password_hash, check_password_hash

DB_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "products.db")

app = Flask(__name__)
CORS(app)

@app.route("/products",methods=['GET'])
def get_products():
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute("SELECT id, name, price, stock, image_url FROM products")
    rows = cursor.fetchall()
    conn.close()

    products = [
        {"id": row[0], "name": row[1], "price": row[2], "stock": row[3], "image_url": row[4]}
        for row in rows
    ]
    return jsonify(products)


@app.route("/signup", methods=["POST"])
def signup():
    data = request.get_json()
    username = data.get("username")
    password = data.get("password")
    if not username or not password:
        return jsonify({"error": "Username and password required"}), 400

    hashed_password = generate_password_hash(password)
    try:
        conn = sqlite3.connect(DB_PATH)
        cursor = conn.cursor()
        cursor.execute("INSERT INTO users (username, password) VALUES (?, ?)", (username, hashed_password))
        conn.commit()
        conn.close()
        return jsonify({"message": "User created successfully"}), 201
    except sqlite3.IntegrityError:
        return jsonify({"error": "Username already exists"}), 409

@app.route("/login", methods=["POST"])
def login():
    data = request.get_json()
    username = data.get("username")
    password = data.get("password")
    if not username or not password:
        return jsonify({"error": "Username and password required"}), 400

    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute("SELECT password FROM users WHERE username = ?", (username,))
    row = cursor.fetchone()
    conn.close()

    if row and check_password_hash(row[0], password):
        return jsonify({"message": "Login successful"}), 200
    else:
        return jsonify({"error": "Invalid username or password"}), 401

@app.route("/add_address", methods=["POST"])
def add_address():
    data = request.get_json()
    user_id = data.get("user_id")
    address_line1 = data.get("address_line1")
    address_line2 = data.get("address_line2", "")
    city = data.get("city")
    state = data.get("state")
    zip_code = data.get("zip")
    if not all([user_id, address_line1, city, state, zip_code]):
        return jsonify({"error": "All address fields required"}), 400
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute("INSERT INTO addresses (user_id, address_line1, address_line2, city, state, zip) VALUES (?, ?, ?, ?, ?, ?)",
                   (user_id, address_line1, address_line2, city, state, zip_code))
    conn.commit()
    conn.close()
    return jsonify({"message": "Address added"}), 201

@app.route("/get_addresses", methods=["POST"])
def get_addresses():
    data = request.get_json()
    user_id = data.get("user_id")
    if not user_id:
        return jsonify({"error": "user_id required"}), 400
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute("SELECT id, address_line1, address_line2, city, state, zip FROM addresses WHERE user_id = ?", (user_id,))
    rows = cursor.fetchall()
    conn.close()
    addresses = [
        {"id": row[0], "address_line1": row[1], "address_line2": row[2], "city": row[3], "state": row[4], "zip": row[5]}
        for row in rows
    ]
    return jsonify(addresses)

@app.route('/delete_address', methods=['POST'])
def delete_address():
    data = request.get_json()
    address_id = data.get('address_id')

    if not address_id:
        return jsonify({'error': 'Address ID is required'}), 400

    try:
        conn = sqlite3.connect(DB_PATH)
        cursor = conn.cursor()
        cursor.execute("DELETE FROM addresses WHERE id = ?", (address_id,))
        conn.commit()
        conn.close()
        return jsonify({'message': 'Address deleted successfully'}), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@app.route("/get_user_id", methods=["POST"])
def get_user_id():
    data = request.get_json()
    username = data.get("username")
    if not username:
        return jsonify({"error": "username required"}), 400
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute("SELECT id FROM users WHERE username = ?", (username,))
    row = cursor.fetchone()
    conn.close()
    if row:
        return jsonify({"user_id": row[0]})
    else:
        return jsonify({"error": "User not found"}), 404

@app.route("/checkout", methods=["POST"])
def checkout():
    data = request.get_json()
    user_id = data.get("user_id")
    address_id = data.get("address_id")
    cart = data.get("cart")
    delivery_type = data.get("delivery_type")
    discount_code = data.get("discount_code")
    discount_amount = data.get("discount_amount")
    subtotal = data.get("subtotal")
    tax = data.get("tax")
    delivery_cost = data.get("delivery_cost")
    total = data.get("total")

    missing_fields = []
    for field_name, value in [
        ("user_id", user_id),
        ("address_id", address_id),
        ("cart", cart),
        ("delivery_type", delivery_type),
        ("subtotal", subtotal),
        ("tax", tax),
        ("delivery_cost", delivery_cost),
        ("total", total)
    ]:
        if value in [None, "", []]:
            missing_fields.append(field_name)

    if missing_fields:
        return jsonify({"error": f"Missing fields: {', '.join(missing_fields)}"}), 400

    try:
        conn = sqlite3.connect(DB_PATH)
        cursor = conn.cursor()

        cursor.execute("""
            INSERT INTO orders (user_id, address_id, delivery_type, discount_code, discount_amount, subtotal, tax, delivery_cost, total)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (user_id, address_id, delivery_type, discount_code, discount_amount or 0, subtotal, tax, delivery_cost, total))
        order_id = cursor.lastrowid

        for item in cart:
            cursor.execute("""
                INSERT INTO order_items (order_id, product_id, quantity, price)
                VALUES (?, ?, ?, ?)
            """, (order_id, item.get("id"), item.get("quantity"), item.get("price")))
            cursor.execute("UPDATE products SET stock = stock - ? WHERE id = ?", (item.get("quantity"), item.get("id")))

        conn.commit()
        conn.close()
        return jsonify({"message": "Order placed", "order_id": order_id}), 201

    except Exception as e:
        print("Checkout error:", e)
        return jsonify({"error": "Server error during checkout"}), 500


@app.route("/orders", methods=["POST"])
def get_orders():
    data = request.get_json()

    user_id = data.get("user_id")
    if not user_id:
        return jsonify({"error": "user_id required"}), 400

    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute("""
        SELECT id, delivery_type, discount_code, discount_amount, subtotal, tax, delivery_cost, total, created_at
        FROM orders WHERE user_id = ?
        ORDER BY id DESC
    """, (user_id,))
    rows = cursor.fetchall()

    orders = []
    for row in rows:
        cursor.execute("""
            SELECT products.name, order_items.quantity, order_items.price
            FROM order_items
            LEFT JOIN products ON products.id = order_items.product_id
            WHERE order_items.order_id = ?
        """, (row[0],))
        items = [
            {"name": item[0] or "Removed product", "quantity": item[1], "price": item[2]}
            for item in cursor.fetchall()
        ]
        orders.append({
            "id": row[0],
            "delivery_type": row[1],
            "discount_code": row[2],
            "discount_amount": row[3],
            "subtotal": row[4],
            "tax": row[5],
            "delivery_cost": row[6],
            "total": row[7],
            "created_at": row[8],
            "items": items
        })

    conn.close()
    return jsonify(orders)

@app.route("/delete_order", methods=["POST"])
def delete_order():
    data = request.get_json()
    order_id = data.get("order_id")

    if not order_id:
        return jsonify({"error": "Missing order_id"}), 400

    try:
        conn = sqlite3.connect(DB_PATH)
        cursor = conn.cursor()
        cursor.execute("DELETE FROM order_items WHERE order_id = ?", (order_id,))
        cursor.execute("DELETE FROM orders WHERE id = ?", (order_id,))
        conn.commit()
        conn.close()
        return jsonify({"message": "Order deleted"}), 200
    except Exception as e:
        print("Delete error:", e)
        return jsonify({"error": "Server error during deletion"}), 500


@app.route('/images/<path:filename>')
def serve_image(filename):
    return send_from_directory('images', filename)

if __name__ == "__main__":
    app.run(debug=True, port=8000, host="0.0.0.0")
