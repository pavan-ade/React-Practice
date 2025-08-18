import { createBrowserRouter } from "react-router-dom";
import LayOut from "../pages/LayOut/LayOut";
import UserDetails from "../components/UserDetails";
import Counter from "../pages/classbasedcomponent/Counter";
import ContactUs from "../pages/contactUs";
import UserData from "../components/UserData";
import Card from "../components/Card";

const router = createBrowserRouter([
    {
        path: "/",
        Component: LayOut,
        children: [
            {
                path: "/task1",
                Component: UserDetails
            },
            {
                path: "/task2",
                Component: Counter
            },
            {
                path: "/task3",
                Component: ContactUs
            },
            {
                path: "/task4",
                Component: ContactUs
            },
            {
                path: "/task5",
                Component: LayOut,
            },{
                path: "/task6",
                Component: UserData
            },
            {
                path: "/task7",
                Component: Card
            }
        ]
    },

]);

export default router;