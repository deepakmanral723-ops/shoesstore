import { useContext, useEffect, useState } from "react"
import { API_BASE_URL } from "../api.js"
import "./style.css"
import { Context } from "./context"
import Swal from "sweetalert2"

export const Order = () => {
    const { userid } = useContext(Context)
    const [store, setstore] = useState([])

    const removeOrder = async (id) => {
        const result = await fetch(`https://shoesstore-d9f9.onrender.com/api/orderdelete/${id}`, {
            method: "delete"
        })
        if (result) {
            const res = await result.json()
            if (res.statuscode === 1) {
                Myorder()
            }
            else {
                Swal.fire({ title: res.msg, icon: "error" })
            }
        }

    }

    const Myorder = async () => {
        const result = await fetch(`https://shoesstore-d9f9.onrender.com/api/orderlist/${userid}`, {
            method: "get"
        })
        if (result) {
            const res = await result.json()
            if (res.statuscode === 1) {

                setstore(res.data)
            }
            else {
                Swal.fire({ title: res.msg, icon: "error" })
            }
        }

    }
    useEffect(() => { Myorder() }, [userid])

    return (
        <main className="orders-page">
            <div className="orders-content">
                <nav className="orders-breadcrumb" aria-label="Breadcrumb">
                    <span>Home</span>
                    <span aria-hidden="true">/</span>
                    <span className="orders-breadcrumb-current">My orders</span>
                </nav>

                <header className="orders-heading">
                    <div>
                        <p className="orders-eyebrow">PURCHASE HISTORY</p>
                        <h1>My orders</h1>
                        <p className="orders-intro">Track, review and manage your recent purchases.</p>
                    </div>
                    <span className="orders-count">{store.length} {store.length === 1 ? "order" : "orders"}</span>
                </header>

                <div className="orders-toolbar" aria-label="Order filters">
                    <span className="orders-filter orders-filter-active">All orders</span>
                    <span className="orders-filter">Processing</span>
                    <span className="orders-filter">Shipped</span>
                    <span className="orders-filter">Delivered</span>
                </div>

                <section className="orders-list" aria-label="Order history">


                    {store.length === 0 ? (
                        <p className="orders-empty">No orders to show.</p>
                    ) : store.map((x) => (
                        <article className="orders-card" key={x._id}>
                            <header className="orders-card-header">
                                <div className="orders-card-meta">
                                    <div>
                                        <span>Order</span>
                                        <strong>#SH-2026-1032</strong>
                                    </div>
                                    <div>
                                        <span>Placed</span>
                                        <strong>12 Nov 2026</strong>
                                    </div>
                                    <div>
                                        <span>Total</span>
                                        <strong>₹4,299</strong>
                                    </div>
                                </div>
                                <div className="orders-card-tools">
                                    <span className="orders-status orders-status-shipped">
                                        <span aria-hidden="true" /> Shipped
                                    </span>
                                    <button
                                        type="button"
                                        className="orders-remove"
                                        aria-label="Remove order from this list"
                                        title="Remove order"
                                        onClick={() => removeOrder(x._id)}
                                    >
                                        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                                            <path d="M4 7h16M10 11v6m4-6v6M5 7l1 14h12l1-14M9 7V4h6v3" />
                                        </svg>
                                    </button>
                                </div>
                            </header>

                            {
                                x.Order.map((a, index) =>
                                    <div className="orders-product" key={index}>
                                        <div className="orders-product-image-wrap">
                                            <img
                                                className="orders-product-image"

                                                src={`${API_BASE_URL}/uploads/${encodeURIComponent(a.Pimg)}`}
                                                alt="Adidas running sneakers"
                                            />
                                        </div>
                                        <div className="orders-product-details">
                                            <p className="orders-product-brand">ADIDAS</p>
                                            <h2> {a.Pname}</h2>
                                            <p>UK 7 · Black · Qty  {a.Quantity} </p>
                                        </div>
                                        <div className="orders-product-actions">
                                            <strong>₹ {a.Price}</strong>
                                            <button type="button" className="orders-action-secondary">Track package</button>
                                        </div>
                                    </div>
                                )}

                            <footer className="orders-card-footer">
                                <p><span aria-hidden="true">●</span> Arriving 23 Nov 2026</p>
                                <button type="button" className="orders-action-primary">Track order</button>
                            </footer>
                        </article>
                    ))}




                </section>
            </div>
        </main>
    )
}