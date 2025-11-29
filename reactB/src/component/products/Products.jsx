import React, { useEffect, useState } from "react";
import axios from "axios";
import Top2 from "../top2/Top2";

function Products() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/products")
      .then(res => setItems(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="products-list">
      {items.map((el) => (
        <Top2 key={el.id} el={el} />
      ))}
    </div>
  );
}

export default Products;
