import "./App.css";
import Provider from "./contextAPi/Provider.jsx";
import { RouterProvider } from "react-router-dom";
import router from "./route/route.js";

function App() {
  return (
    <>
      <Provider>
        <RouterProvider router={router} />
      </Provider>
    </>
  );
}

export default App;
