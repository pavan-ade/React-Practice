import React from "react";
import { useId } from "react";
import { UserDetailsContext } from "../contextAPi/Provider";
import { useContext } from "react";

const UserData = ({ users }) => {
  const data = useContext(UserDetailsContext);
  return (
    <>
      <h2>Task-6</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
          </tr>
        </thead>
        <tbody>
          {data.map(({ name, id, email, phone }) => (
            <tr key={useId + id}>
              <td>{id}</td>
              <td>{name}</td>
              <td>{email}</td>
              <td>{phone}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
};

export default UserData;
