import { useContext, useEffect, useState } from "react"
import { API_BASE_URL } from "../api.js"
import "./style.css"
import { Context } from "./context"
import { useNavigate } from "react-router-dom"
import Swal from "sweetalert2"

export const Checkout = () => {

    const [check, setcheck] = useState([])
    const { userid, setCartRevision } = useContext(Context)

    const navigate = useNavigate()



    const detail = async () => {
        if (!userid) return

        const result = await fetch(`https://shoesstore-d9f9.onrender.com/api/checkout/${userid}`, {
            method: "get"
        })
        if (result) {
            const res = await result.json()
            if (res.statuscode === 1) {
                setcheck(res.data)

            }
            else {
                Swal.fire({ title: res.msg, icon: "error" })
            }
        }
    }

    useEffect(() => {
        detail()
    }
        , [userid])


    const updatequantity = async (index, change) => {
        const value = check[index]

        if (!value) return

        const newqty = Number(value.quantity) + Number(change)

        if (newqty < 1) return

        const success = await newupdate(value._id, newqty)

        if (success) {
            await detail()
        }
    }
    const newupdate = async (id, qty) => {
        const result = await fetch(`https://shoesstore-d9f9.onrender.com/api/updqty/${id}`, {
            method: "put",
            body: JSON.stringify({ new: qty }),
            headers: { "Content-type": "application/json" }
        })
        const res = await result.json()
        if (res.statuscode === 1) {
            return true

        }
        Swal.fire({ title: res.msg, icon: "error" })
        return false
    }






    const remove = async (id) => {
        const result = await fetch(`https://shoesstore-d9f9.onrender.com/api/delete/${id}`, {
            method: "delete"
        })
        if (result) {
            const res = await result.json()
            if (res.statuscode === 1) {
                setCartRevision((revision) => revision + 1)
                detail()
            }
            else {
                Swal.fire({ title: res.msg, icon: "error" })
            }
        }
    }

    const totalamount = check.reduce((num, a) => num + (a.Price * a.quantity), 0)
    const tax = totalamount * 0.05
    const grandtotal = totalamount + tax



    return (
        <>

            <main className="checkout-page">
                <div className="checkout-content">
                    <nav className="checkout-breadcrumb" aria-label="Breadcrumb">
                        <span>Home</span>
                        <span aria-hidden="true">/</span>
                        <span className="checkout-breadcrumb-current">Shopping cart</span>
                    </nav>

                    <header className="checkout-heading">
                        <div>
                            <p className="checkout-eyebrow">YOUR BAG</p>
                            <h1>Shopping cart</h1>
                            <p className="checkout-intro">Review your picks before you place your order.</p>
                        </div>
                        <div className="checkout-progress" aria-label="Checkout progress">
                            <span className="checkout-progress-active">01 <span>Cart</span></span>
                            <span className="checkout-progress-line" aria-hidden="true" />
                            <span>02 <span>Checkout</span></span>
                            <span className="checkout-progress-line" aria-hidden="true" />
                            <span>03 <span>Done</span></span>
                        </div>
                    </header>

                    <div className="checkout-layout">
                        <section className="checkout-items-card" aria-labelledby="checkout-items-title">
                            <div className="checkout-card-heading">
                                <div>
                                    <h2 id="checkout-items-title">Your items</h2>
                                    <p>Check sizes and quantities before continuing.</p>
                                </div>
                                <span className="checkout-secure-label">
                                    <span aria-hidden="true">✓</span> Secure checkout
                                </span>
                            </div>
                            <div className="item-section">
                                {
                                    check.map((a, index) =>
                                        <div className="purchase-item" key={a._id}>
                                            <img
                                                className="checkout-item-image"
                                                alt={a.Productname}
                                                src={`${API_BASE_URL}/uploads/${encodeURIComponent(a.Productimage)}`}
                                            />
                                            <div className="purchase-item-details">
                                                <span className="purchase-item-label">Item</span>
                                                <h3>{a.Productname}</h3>
                                                <div className="purchase-item-meta">
                                                    <p><span>Price</span><strong>{a.Price}</strong></p>

                                                    <button onClick={() => updatequantity(index, -1)}>-</button>
                                                    <p><span>Quantity</span><strong>{a.quantity}</strong></p>
                                                    <button onClick={() => updatequantity(index, 1)}>+</button>

                                                    <button onClick={() => remove(a._id)}>❌</button>
                                                </div>
                                            </div>
                                        </div>

                                    )
                                }
                            </div>
                            <div className="checkout-delivery-note">
                                <span className="checkout-delivery-icon" aria-hidden="true">↗</span>
                                <span><strong>Free delivery</strong><br />Complimentary shipping on your order.</span>
                            </div>
                        </section>

                        <aside className="checkout-summary-card" aria-labelledby="checkout-summary-title">
                            <h2 id="checkout-summary-title">Order summary</h2>
                            <div className="checkout-summary-row">
                                <span>Subtotal</span>
                                <span id="subtotal">₹ {totalamount}</span>
                            </div>
                            <div className="checkout-summary-row">
                                <span>Tax <span className="checkout-tax-note">(5%)</span></span>
                                <span id="tax">₹ {tax}</span>
                            </div>
                            <div className="checkout-summary-row checkout-shipping-row">
                                <span>Shipping</span>
                                <span className="checkout-free-shipping">Free</span>
                            </div>
                            <div className="checkout-summary-total">
                                <span>Total</span>
                                <strong id="total">₹ {grandtotal}</strong>
                            </div>
                            <button onClick={() => { navigate("/address", { state: { total: totalamount, tax: tax, grandtotal: grandtotal } }) }} className="checkout-button" type="button">
                                Continue to checkout <span aria-hidden="true">→</span>
                            </button>
                            <p className="checkout-payment-note">
                                <span aria-hidden="true">⌑</span> Secure payment · Easy returns
                            </p>
                        </aside>
                    </div>
                </div>
            </main>


        </>
    )
}
