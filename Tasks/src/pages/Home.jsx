import React, { useEffect, useState } from "react";
import axios from "axios";
import UserData from "../components/UserData";
import Card from "../components/Card";
import UserDetails from "../components/UserDetails";
import ContactUs from "./contactUs";
import LayOut from "./LayOut/LayOut";

const Home = () => {
  let [data, setData] = useState([]);
  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setData(response.data);
      })
      .catch((error) => console.log(error));
  }, []);

  let usingSpreadOperator = [...data];
  return (
    <>
      <LayOut />
      <h1>Home Page</h1>
      {/* <UserData users={usingSpreadOperator} /> Fetch unser Date */}
      {/* <Card /> UseEffect Card list  */}
       {/*Spread Operator */}
      {/* <ContactUs /> form validation  and DropDown validation */}
    </>
  );
};

export default Home;
