import React, { useEffect, useState } from "react";
import "./HomePage.css";
import axios from "axios";
import Header from "../../Components/Header";
import ProductsGrid from "./ProductsGrid";
function HomePage({ cart , loadCart}) {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    const getHomedata = async () => {
      const response = await axios.get("/api/products");
      console.log(response.data);
      setProducts(response.data);
    };
    getHomedata();
  }, []);

  return (
    <>
      <Header cart={cart} />
      <div>
        <div className="home-page">
          <ProductsGrid loadCart={loadCart} products={products} />
        </div>
      </div>
    </>
  );
}

export default HomePage;
