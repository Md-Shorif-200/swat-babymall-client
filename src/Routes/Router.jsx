import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import MainLayout from "../Layout/MainLayout";
import ErrorPage from "../Components/ErrorPage";
import Home from "../Pages/HomePage/Home";
import Contact from "../Pages/Contact/Contact";
import CheckoutForm from "../Pages/Checkout/CheckoutForm";
import About from "../Pages/About/About";
import LogIn from "../Authentication/LogIn";
import Register from "../Authentication/Register";
import Profile from "../Pages/Profile/Profile";
import TopSell from "../Pages/Product/TopSell";
import Cart from "../Pages/ShopingCart.jsx/Cart";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout></MainLayout>,
    errorElement : <ErrorPage></ErrorPage>,
    children : [
         {
            path : '/',
            element : <Home></Home>
         },
          //-------- page
         {
          path : '/contact',
          element : <Contact></Contact>
         },
         {
          path : '/about',
          element : <About></About>
         },
         {
           path :  '/profile',
           element : <Profile></Profile>
         },
         {
          path : '/cart',
          element : <Cart></Cart>
         },
        //  --------- shop
         {
          path : '/checkout',
          element : <CheckoutForm></CheckoutForm>
         },
        //  --------- auth
        {
          path : '/log-in',
          element : <LogIn></LogIn>
        },
        {
          path : '/register',
          element : <Register></Register>
        },
        {
          path : '/top-sell',
          element : <TopSell></TopSell>
        }

    ]
  },
]);