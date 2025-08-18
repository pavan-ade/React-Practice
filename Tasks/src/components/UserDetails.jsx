import React, { useContext } from "react";
import { UserDetailsContext } from "../contextAPi/Provider";

const UserDetails = () => {
  const data = useContext(UserDetailsContext);
  console.log(data, "Date ");

  return (
    <div>
      <h2>Task-1</h2>
      <ul>
        {data.map(({ id, name, email, phone }) => (
          <li key={id}>
            <div>
              <h2>{name}</h2>
              <p>Email: {email}</p>
              <p>Phone: {phone}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserDetails;
