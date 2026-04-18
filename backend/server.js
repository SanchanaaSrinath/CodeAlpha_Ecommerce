const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let users = [];
let products = [
  { id: 1, name: "Smartphone", price: 10000, image: "https://picsum.photos/200?1" },
  { id: 2, name: "Laptop", price: 50000, image: "https://picsum.photos/200?2" },
  { id: 3, name: "Headphones", price: 2000, image: "https://picsum.photos/200?3" }
];
let orders = [];

// REGISTER
app.post("/register", (req, res) => {
  users.push(req.body);
  res.json({ message: "User registered" });
});

// LOGIN
app.post("/login", (req, res) => {
  let user = users.find(u => u.username === req.body.username);
  if (user) res.json({ message: "Login successful" });
  else res.json({ message: "User not found" });
});

// PRODUCTS
app.get("/products", (req, res) => {
  res.json(products);
});

// ORDER
app.post("/order", (req, res) => {
  orders.push(req.body);
  res.json({ message: "Order placed" });
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));