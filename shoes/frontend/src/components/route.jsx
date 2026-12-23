import { Link, Navigate, Route, Routes } from "react-router-dom"
import { Register } from "./register"
import { Login } from "./login"
import { Aboutus } from "./aboutus"
import { Contactus } from "./contactus"
import { Home } from "./homepage"
import { Login2 } from "./login2"
import { Catagory } from "./category"
import { Related } from "./related"

import { Productlist } from "./productslist"
import { Brandproducts } from "./brandproducts"
import { Buynow } from "./buynow"
import { Checkout } from "./checkout"
import { Wishlists } from "./wishlist"
import { Address } from "./address"
import { Order } from "./order"
import { Dashboard } from "./dashboard"


export const Rout = () => {
    return (
        <Routes>
            <Route path="/register" element={<Register />}></Route>
            <Route path="/login" element={<Login2></Login2>}></Route>
            <Route path="/about" element={<Aboutus />}></Route>
            <Route path="/contact" element={<Contactus />}></Route>
            <Route path="/home" element={<Home />}></Route>
            <Route path="/shop" element={<Home />}></Route>
            <Route path="/" element={<Home></Home>}></Route>
            <Route path="/category" element={<Catagory />}></Route>
            <Route path="/catagory" element={<Navigate to="/category" replace />}></Route>
            <Route path="/related" element={<Related></Related>}></Route>
            <Route path="/brandproduct" element={<Brandproducts></Brandproducts>}></Route>
            <Route path="/buynow" element={<Buynow></Buynow>}> </Route>
            <Route path="/checkout" element={<Checkout></Checkout>}></Route>
            <Route path="/wishlist" element={<Wishlists></Wishlists>}></Route>
            <Route path="/admin" element={<Navigate to="/dashboard" replace />}></Route>
            <Route path="/address" element={<Address></Address>}></Route>
            <Route path="/orderlist" element={<Order></Order>}></Route>
            <Route path="/dashboard" element={<Dashboard></Dashboard>}></Route>


            <Route path="/product" element={<Productlist></Productlist>}></Route>
            <Route path="*" element={<main className="not-found-page"><h1>Page not found</h1><Link to="/home">Go home</Link></main>}></Route>
        </Routes>
    )
}