import React, { useEffect, useState } from "react";
import "./HomePage.css";
import axios from "axios";
import Header from "../../Components/Header";
import ProductsGrid from "./ProductsGrid";
function HomePage({ cart }) {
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
          <ProductsGrid products={products} />
        </div>
      </div>
    </>
  );
}

export default HomePage;
