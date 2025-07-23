import sqlite3

conn = sqlite3.connect("products.db")
cursor = conn.cursor()

cursor.execute("""
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL
)
""")
cursor.execute("""
CREATE TABLE IF NOT EXISTS addresses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    address_line1 TEXT NOT NULL,
    address_line2 TEXT,
    city TEXT NOT NULL,
    state TEXT NOT NULL,
    zip TEXT NOT NULL,
    FOREIGN KEY(user_id) REFERENCES users(id)
)
""")
cursor.execute("""
CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    address_id INTEGER NOT NULL,
    delivery_type TEXT NOT NULL,
    discount_code TEXT,
    discount_amount REAL,
    subtotal REAL NOT NULL,
    tax REAL NOT NULL,
    delivery_cost REAL NOT NULL,
    total REAL NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(user_id) REFERENCES users(id),
    FOREIGN KEY(address_id) REFERENCES addresses(id)
)
""")
cursor.execute("""
CREATE TABLE IF NOT EXISTS order_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id INTEGER NOT NULL,
    product_id INTEGER NOT NULL,
    quantity INTEGER NOT NULL,
    price REAL NOT NULL,
    FOREIGN KEY(order_id) REFERENCES orders(id),
    FOREIGN KEY(product_id) REFERENCES products(id)
)
""")
cursor.execute("""
CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    price REAL NOT NULL,
    stock INTEGER NOT NULL,
    image_url TEXT
)
""")

# Add image_url column if not exists
try:
    cursor.execute("ALTER TABLE products ADD COLUMN image_url TEXT")
except sqlite3.OperationalError:
    pass  # column already exists

# Preload some products
cursor.execute("DELETE FROM products")
cursor.executemany(
    "INSERT INTO products (name, price, stock, image_url) VALUES (?, ?, ?, ?)",
    [
        ("Apple", 0.99, 100, "/images/apple.jpg"),
        ("Banana", 0.59, 120, "/images/banana.jpg"),
        ("Orange", 1.29, 80, "/images/orange.jpg"),
        ("Milk", 2.99, 50, "/images/milk.jpg"),
        ("Bread", 1.99, 60, "/images/bread.jpg"),
        ("Almonds", 9.99, 40, "/images/almonds.jpg"),
        ("Chocolate", 2.99, 80, "/images/chocolate.jpg"),
        ("Coffee", 7.99, 60, "/images/coffee.jpg"),
        ("Tea", 4.99, 70, "/images/tea.jpg"),
        ("Honey", 6.50, 50, "/images/honey.jpg"),
        ("Blueberries", 3.75, 90, "/images/blueberries.jpg"),
        ("Mushrooms", 2.50, 60, "/images/mushrooms.jpg"),
        ("Lettuce", 1.20, 100, "/images/lettuce.jpg"),
        ("Cucumbers", 0.99, 120, "/images/cucumbers.jpg"),
        ("Salmon", 12.99, 30, "/images/salmon.jpg"),
        ("Shrimp", 14.99, 25, "/images/shrimp.jpg"),
        ("Soda", 1.00, 150, "/images/soda.jpg"),
        ("Water", 0.80, 200, "/images/water.jpg"),
        ("Ice Cream", 5.99, 40, "/images/icecream.jpg"),
        ("Granola Bars", 3.50, 75, "/images/granolabars.jpg"),
        ("Ketchup", 2.00, 85, "/images/ketchup.jpg"),
        ("Mustard", 1.50, 90, "/images/mustard.jpg"),
        ("Mayonnaise", 3.25, 65, "/images/mayo.jpg"),
        ("Salt", 0.99, 100, "/images/salt.jpg"),
    ]
)
conn.commit()
conn.close()

def populate_products():
    conn = sqlite3.connect('products.db')
    c = conn.cursor()

    products = [
        ("Almonds", 9.99, 40),
        ("Chocolate", 2.99, 80),
        ("Coffee", 7.99, 60),
        ("Tea", 4.99, 70),
        ("Honey", 6.50, 50),
        ("Orange", 1.25, 110),
        ("Blueberries", 3.75, 90),
        ("Mushrooms", 2.50, 60),
        ("Lettuce", 1.20, 100),
        ("Cucumbers", 0.99, 120),
        ("Salmon", 12.99, 30),
        ("Shrimp", 14.99, 25),
        ("Soda", 1.00, 150),
        ("Water", 0.80, 200),
        ("Ice Cream", 5.99, 40),
        ("Granola Bars", 3.50, 75),
        ("Ketchup", 2.00, 85),
        ("Mustard", 1.50, 90),
        ("Mayonnaise", 3.25, 65),
        ("Salt", 0.99, 100),
    ]

    for name, price, stock in products:
        # Check if product with this name exists
        c.execute("SELECT 1 FROM products WHERE name = ?", (name,))
        exists = c.fetchone()
        if not exists:
            c.execute("INSERT INTO products (name, price, stock) VALUES (?, ?, ?)", (name, price, stock))

    conn.commit()
    conn.close()


def create_users_table():
    conn = sqlite3.connect('users.db')
    c = conn.cursor()

    c.execute('''
    CREATE TABLE IF NOT EXISTS users (
    id Integer NOT NULL PRIMARY KEY,
    username VARCHAR NOT NULL,
    password VARCHAR NOT NULL,
    )''')

if __name__ == "__main__":
    populate_products()
    print("Added new products (if they weren't already present).")
