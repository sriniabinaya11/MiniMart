import { useNavigate } from "react-router-dom";

import apple from "../assets/products/Apple.jpg";
import milk from "../assets/products/Milk.jpg";
import cookies from "../assets/products/Cookies.jpg";
import lotion from "../assets/products/Lotion.jpg";
import rice from "../assets/products/Basmati rice.jpg";
import eggs from "../assets/products/Eggs.jpg";
import orangeJuice from "../assets/products/Orange juice.jpg";
import sunscreen from "../assets/products/Sunscreen.jpg";

import "./Products.css";

function Products() {

  const navigate = useNavigate();

  const products = [
    {
      id: 1,
      name: "Fresh Apples",
      price: 120,
      unit: "/ kg",
      image: apple,
      shipping: "Free delivery"
    },
    {
      id: 2,
      name: "Fresh Milk",
      price: 60,
      unit: "/ litre",
      image: milk,
      shipping: "Delivery in 1 day"
    },
    {
      id: 3,
      name: "Chocolate Cookies",
      price: 80,
      unit: "/ pack",
      image: cookies,
      shipping: "Free delivery"
    },
    {
      id: 4,
      name: "Body Lotion",
      price: 199,
      unit: "",
      image: lotion,
      shipping: "Delivery in 2 days"
    },
    {
      id: 5,
      name: "Basmati Rice",
      price: 180,
      unit: "/ kg",
      image: rice,
      shipping: "Free delivery"
    },
    {
      id: 6,
      name: "Fresh Eggs",
      price: 90,
      unit: "/ dozen",
      image: eggs,
      shipping: "Delivery in 1 day"
    },
    {
      id: 7,
      name: "Orange Juice",
      price: 120,
      unit: "/ litre",
      image: orangeJuice,
      shipping: "Free delivery"
    },
    {
      id: 8,
      name: "Sunscreen",
      price: 299,
      unit: "",
      image: sunscreen,
      shipping: "Delivery in 2 days"
    }
  ];

  const addToCart = (product) => {

    const existingCart =
      JSON.parse(localStorage.getItem("cart")) || [];

    const existingProduct = existingCart.find(
      (item) => item.id === product.id
    );

    let updatedCart;

    if (existingProduct) {

      updatedCart = existingCart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );

    } else {

      updatedCart = [
        ...existingCart,
        {
          ...product,
          quantity: 1
        }
      ];

    }

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );

    // Go to Cart page
    navigate("/cart");
  };

  return (
    <div className="products-page">

      <div className="products-header">
        <h1>Products</h1>
        <p>Explore our everyday essentials</p>
      </div>

      <div className="product-container">

        {products.map((product) => (

          <div className="product-card" key={product.id}>

            <img
              src={product.image}
              alt={product.name}
            />

            <h3>{product.name}</h3>

            <p>
              ₹{product.price} {product.unit}
            </p>

            <button
              onClick={() => addToCart(product)}
            >
              Add to Cart
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Products;
