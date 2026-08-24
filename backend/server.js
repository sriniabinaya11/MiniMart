const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("MiniMart Backend is running 🚀");
});

app.get("/api/products", (req, res) => {

  const products = [
    {
      id: 1,
      name: "Fresh Apples",
      price: 120,
      unit: "/ kg",
      shipping: "Free delivery"
    },
    {
      id: 2,
      name: "Fresh Milk",
      price: 60,
      unit: "/ litre",
      shipping: "Delivery in 1 day"
    },
    {
      id: 3,
      name: "Chocolate Cookies",
      price: 80,
      unit: "/ pack",
      shipping: "Free delivery"
    },
    {
      id: 4,
      name: "Body Lotion",
      price: 199,
      unit: "",
      shipping: "Delivery in 2 days"
    },
    {
      id: 5,
      name: "Basmati Rice",
      price: 180,
      unit: "/ kg",
      shipping: "Free delivery"
    },
    {
      id: 6,
      name: "Fresh Eggs",
      price: 90,
      unit: "/ dozen",
      shipping: "Delivery in 1 day"
    },
    {
      id: 7,
      name: "Orange Juice",
      price: 120,
      unit: "/ litre",
      shipping: "Free delivery"
    },
    {
      id: 8,
      name: "Sunscreen",
      price: 299,
      unit: "",
      shipping: "Delivery in 2 days"
    }
  ];

  res.json(products);
});

app.listen(5000, () => {
  console.log(
    "MiniMart Backend running on http://localhost:5000"
  );
});