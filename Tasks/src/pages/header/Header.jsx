import React from "react";
import { Link } from "react-router-dom";
const Header = () => {
  return (
    <div>
      <ul>
        <li>
          <Link to={"/task1"}>Task-1</Link>
        </li>
        <li>
          <Link to={"/task2"}>Task-2 </Link>
        </li>
        <li>
          <Link to={"/task3"}>Task-3</Link>
        </li>
        <li>
          <Link to={"/task4"}>Task-4</Link>
        </li>
        <li>
          <Link to={"/task5"}>Task-5</Link>
        </li>
        <li>
          <Link to={"/task6"}>Task-6</Link>
        </li>
        <li>
          <Link to={"/task7"}>Task-7</Link>
        </li>
      </ul>
    </div>
  );
};

export default Header;
