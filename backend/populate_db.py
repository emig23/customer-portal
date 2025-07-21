import sqlite3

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
