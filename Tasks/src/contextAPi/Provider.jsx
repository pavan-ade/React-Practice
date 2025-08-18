import { createContext } from "react";
import { useEffect, useState } from "react";
import axios from "axios";

export const UserDetailsContext = createContext();
const Provider = ({ children }) => {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => setData(response.data))
      .catch((error) => console.log(error));
  }, []);

  return (
    <UserDetailsContext.Provider value={data}>
      {children}
    </UserDetailsContext.Provider>
  );
};

export default Provider;
