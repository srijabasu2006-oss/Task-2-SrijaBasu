
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// REQUEST LOGGER
app.use((req, res, next) => {
    console.log("REQUEST RECEIVED:", req.method, req.originalUrl);
    next();
});

// STOCK DATA
const stocks = [
    { id: 1, name: "Reliance Industries", symbol: "RELIANCE", exchange: "NSE" },
    { id: 2, name: "Tata Consultancy Services", symbol: "TCS", exchange: "NSE" },
    { id: 3, name: "HDFC Bank", symbol: "HDFCBANK", exchange: "NSE" },
    { id: 4, name: "Infosys", symbol: "INFY", exchange: "NSE" },
    { id: 5, name: "ICICI Bank", symbol: "ICICIBANK", exchange: "NSE" },
    { id: 6, name: "ITC Limited", symbol: "ITC", exchange: "BSE" },
    { id: 7, name: "Larsen & Toubro", symbol: "LT", exchange: "NSE" },
    { id: 8, name: "State Bank of India", symbol: "SBIN", exchange: "BSE" },
    { id: 9, name: "Bharti Airtel", symbol: "BHARTIARTL", exchange: "NSE" },
    { id: 10, name: "Asian Paints", symbol: "ASIANPAINT", exchange: "BSE" }
];

// TEMPORARY WATCHLIST
let watchlist = [];

// HEALTH CHECK
app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "FINORA API is running"
    });
});

// GET ALL STOCKS
app.get("/api/stocks", (req, res) => {
    res.json({
        success: true,
        count: stocks.length,
        data: stocks
    });
});

// GET ONE STOCK
app.get("/api/stocks/:id", (req, res) => {
    const id = Number(req.params.id);
    const stock = stocks.find(item => item.id === id);

    if (!stock) {
        return res.status(404).json({
            success: false,
            message: "Stock not found"
        });
    }

    res.json({
        success: true,
        data: stock
    });
});

// GET WATCHLIST
app.get("/api/watchlist", (req, res) => {
    res.json({
        success: true,
        count: watchlist.length,
        data: watchlist
    });
});

// ADD STOCK
app.post("/api/watchlist", (req, res) => {
    const stockId = Number(req.body.stockId);

    if (!Number.isInteger(stockId)) {
        return res.status(400).json({
            success: false,
            message: "stockId must be a valid number"
        });
    }

    const stock = stocks.find(item => item.id === stockId);

    if (!stock) {
        return res.status(404).json({
            success: false,
            message: "Stock does not exist"
        });
    }

    if (watchlist.some(item => item.id === stockId)) {
        return res.status(409).json({
            success: false,
            message: "Stock is already in your watchlist"
        });
    }

    watchlist.push(stock);

    return res.status(201).json({
        success: true,
        message: "Stock added successfully",
        data: stock
    });
});

// REMOVE STOCK
app.delete("/api/watchlist/:id", (req, res) => {
    console.log("DELETE ROUTE MATCHED:", req.params.id);

    const stockId = Number(req.params.id);

    if (!Number.isInteger(stockId)) {
        return res.status(400).json({
            success: false,
            message: "Invalid stock ID"
        });
    }

    const exists = watchlist.some(item => item.id === stockId);

    if (!exists) {
        return res.status(404).json({
            success: false,
            message: "Stock not found in watchlist"
        });
    }

    watchlist = watchlist.filter(item => item.id !== stockId);

    return res.json({
        success: true,
        message: "Stock removed successfully"
    });
});

// UNKNOWN API ROUTES
app.use("/api", (req, res) => {
    return res.status(404).json({
        success: false,
        message: "API endpoint not found"
    });
});

// ERROR HANDLER
app.use((err, req, res, next) => {
    console.error("SERVER ERROR:", err);

    res.status(500).json({
        success: false,
        message: "Internal server error"
    });
});

// START SERVER
app.listen(PORT, () => {
    console.log(`FINORA API running at http://localhost:${PORT}`);
});
