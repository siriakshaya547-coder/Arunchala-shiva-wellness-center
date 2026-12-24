
const express = require("express");
const mysql = require("mysql2/promise");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static(__dirname));

// MySQL connection
const db = mysql.createPool({
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME || "wellness_center",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Product prices are checked on the server

const products = {
    1: { name: "ZENAGE", price: 9000 },
    2: { name: "FOR HER", price: 2250 },
    3: { name: "DEFENCE & DETOX KIT", price: 3600 },
    4: { name: "KIDLIGENT LIQUID COMBO", price: 2250 },
    5: { name: "AURA STRESS FREE COFFEE", price: 1620 },
    6: { name: "PLUMUNE", price: 1215 },
    7: { name: "REYONIQUE", price: 1800 },
    8: { name: "VITAIN PLUS", price: 900 },
    9: { name: "WEIZAP", price: 1620 }
};

// Test server and database connection
app.get("/api/health", async (req, res) => {
    try {
        const connection = await db.getConnection();
        await connection.ping();
        connection.release();

        res.json({
            success: true,
            message: "Website backend and MySQL are connected!"
        });
    } catch (error) {
        console.error("Database error:", error.message);
        res.status(500).json({
            success: false,
            message: "Database connection failed."
        });
    }
});

// Place website order
app.post("/api/orders", async (req, res) => {
    const { customer_name, phone, address, items } = req.body;

    if (
        typeof customer_name !== "string" ||
        !customer_name.trim() ||
        typeof phone !== "string" ||
        !phone.trim() ||
        typeof address !== "string" ||
        !address.trim() ||
        !Array.isArray(items) ||
        items.length === 0
    ) {
        return res.status(400).json({
            success: false,
            message: "Please provide customer details and cart items."
        });
    }

    let total = 0;
    const orderItems = [];

    for (const item of items) {
        const product = products[item.id];

        if (
            !product ||
            !Number.isInteger(item.quantity) ||
            item.quantity < 1 ||
            item.quantity > 100
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid product or quantity."
            });
        }

        if (product.price !== null) {
            total += product.price * item.quantity;
        }

        orderItems.push({
            name: product.name,
            quantity: item.quantity,
            price: product.price
        });
    }

    let connection;

    try {
        connection = await db.getConnection();
        await connection.beginTransaction();

        const [orderResult] = await connection.execute(
            `INSERT INTO orders
            (customer_name, phone, address, total_amount)
            VALUES (?, ?, ?, ?)`,
            [
                customer_name.trim(),
                phone.trim(),
                address.trim(),
                total
            ]
        );

        const orderId = orderResult.insertId;

        for (const item of orderItems) {
            await connection.execute(
                `INSERT INTO order_items
                (order_id, product_name, quantity, price)
                VALUES (?, ?, ?, ?)`,
                [
                    orderId,
                    item.name,
                    item.quantity,
                    item.price
                ]
            );
        }

        await connection.commit();

        res.status(201).json({
            success: true,
            message: "Your order has been placed successfully!",
            orderId: orderId
        });

    } catch (error) {
        if (connection) {
            await connection.rollback();
        }

        console.error("Order error:", error.message);

        res.status(500).json({
            success: false,
            message: "Unable to place your order. Please try again."
        });

    } finally {
        if (connection) {
            connection.release();
        }
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Website running at http://localhost:${PORT}`);
});
