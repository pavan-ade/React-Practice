import axios from "axios";
import React, { useState } from "react";
import { useEffect, useId } from "react";
import "../style/card.css";

const Card = () => {
  const api = "https://fakestoreapi.com/products";
  const [apiData, setApiData] = useState([]);
  useEffect(() => {
    axios
      .get(api)
      .then((res) => {
        console.log(res.data, "responded data");
        setApiData(res.data);
      })
      .catch((errror) => {
        console.log("Error :", errror);
      });
  }, []);
  return (
    <>
      <h2>Task 7</h2>
      {apiData.map(
        ({
          id,
          title,
          price,
          description,
          category,
          image,
          rating: { rate, count },
        }) => (
          <div className="cloth-card" key={useId + id}>
            <div className="cardImg">
              <img src={image} alt={title} />
            </div>
            <div>
              <h3>{title}</h3>
              <span>{description}</span>
              <p>Category : {category}</p>
              <span>Price : {price}</span>
              <p>Rating : {rate}</p>
              <p>Count : {count}</p>
            </div>
          </div>
        )
      )}
    </>
  );
};

export default Card;
