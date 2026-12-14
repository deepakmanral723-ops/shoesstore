import { useContext, useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Bar, Pie } from "react-chartjs-2"
import {
    ArcElement,
    BarElement,
    CategoryScale,
    Chart as ChartJS,
    Legend,
    LinearScale,
    Tooltip
} from "chart.js"
import "./style.css"
import { Context } from "./context"
import Swal from "sweetalert2"

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Legend, Tooltip)







export const Dashboard = () => {

    const [order, setorder] = useState([])
    const [totalorder, settotalorder] = useState(0)
    const [totaluser, settotaluser] = useState(0)
    const [totalproduct, settotalproduct] = useState(0)
    const [revenue, setrevenue] = useState(0)
    const [cash, setcash] = useState(0)
    const [upi, setupi] = useState(0)
    const {utype}=useContext(Context)
    const [net, setnet] = useState(0)
    const navigate=useNavigate()


    const Orderdata = async () => {
        const result = await fetch(`https://shoesstore-d9f9.onrender.com/api/allorder`, {
            method: "get"
        })
        if (result) {
            const res = await result.json()
            if (res.statuscode === 1) {
                setorder(res.data)
                settotalorder(res.data.length)
                setrevenue(res.data.reduce((sum, item) => sum + Number(item.Total), 0))
                const cas = res.data.filter((a) => a.Payment === "Cash")
                const online = res.data.filter((a) => a.Payment === "Upi")

                const netpay = res.data.filter((a) => a.Payment === "Netbanking")
                setcash(cas.length)

                setupi(online.length)

                setnet(netpay.length)

            }
            else {
                Swal.fire({ title: res.msg, icon: "error" })
            }
        }

    }
    const Usernumber = async () => {
        const result = await fetch(`https://shoesstore-d9f9.onrender.com/api/alluser`, {
            method: "get"
        })
        if (result) {
            const res = await result.json()
            if (res.statuscode === 1) {
                settotaluser(res.data.length)
            }
            else {
                Swal.fire({ title: res.msg, icon: "error" })
            }
        }

    }
    const Products = async () => {
        const result = await fetch(`https://shoesstore-d9f9.onrender.com/api/getproduct`, {
            method: "get"
        })
        if (result) {
            const res = await result.json()
            if (res.statuscode === 1) {
                settotalproduct(res.data.length)
            }
            else {
                Swal.fire({ title: res.msg, icon: "error" })
            }
        }
    }

    useEffect(() => {
        Orderdata()
        Usernumber()
        Products()
    }, [])





    const userdata = {
        labels: ["payments"],

        datasets: [
            {
                label: "Netbanking",
                data: [net],
                backgroundColor: "#6366f1",
                hoverBackgroundColor: "#4f46e5",
                borderRadius: 7,
                borderSkipped: false,
                categoryPercentage: 0.6,
                barPercentage: 0.6
            },
            {
                label: "Cash",
                data: [cash],
                backgroundColor: "#f59e0b",
                hoverBackgroundColor: "#d97706",
                borderRadius: 7,
                borderSkipped: false,
                categoryPercentage: 0.6,
                barPercentage: 0.6
            },
            {
                label: "Upi",
                data: [upi],
                backgroundColor: "#14b8a6",
                hoverBackgroundColor: "#0f9488",
                borderRadius: 7,
                borderSkipped: false,
                categoryPercentage: 0.6,
                barPercentage: 0.6
            }



        ],


    }
    const piedata = {
        labels: ["UPI", "NET BANKING", "CASH"],
        datasets: [
            {
                label: "Payments",
                data: [upi, net, cash],
                backgroundColor: ["#14b8a6", "#6366f1", "#f59e0b"],
                hoverBackgroundColor: ["#0f9488", "#4f46e5", "#d97706"],
                borderColor: "#ffffff",
                borderWidth: 4,
                hoverOffset: 8
            }
        ]
    }

    const barOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: "bottom",
                labels: {
                    color: "#596579",
                    usePointStyle: true,
                    pointStyle: "circle",
                    boxWidth: 8,
                    padding: 18,
                    font: { size: 12, weight: "600" }
                }
            },
            tooltip: {
                backgroundColor: "#20243a",
                titleColor: "#ffffff",
                bodyColor: "#e8eaf0",
                padding: 12,
                cornerRadius: 8,
                displayColors: true
            }
        },
        scales: {
            x: {
                grid: { display: false },
                border: { display: false },
                ticks: { color: "#7b8498", font: { size: 12, weight: "600" } }
            },
            y: {
                beginAtZero: true,
                ticks: {
                    precision: 0,
                    color: "#929bad",
                    font: { size: 11 },
                    padding: 8
                },
                grid: { color: "#edf0f5", drawTicks: false },
                border: { display: false }
            }
        }
    }

    const pieOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: "bottom",
                labels: {
                    color: "#596579",
                    usePointStyle: true,
                    pointStyle: "circle",
                    boxWidth: 8,
                    padding: 18,
                    font: { size: 12, weight: "600" }
                }
            },
            tooltip: {
                backgroundColor: "#20243a",
                titleColor: "#ffffff",
                bodyColor: "#e8eaf0",
                padding: 12,
                cornerRadius: 8,
                displayColors: true
            }
        }
    }







    return (
       <>
{
    utype ==="Admin"? <main className="admin-dashboard">
            <div className="dashboard-heading">
                <div>
                    <p className="dashboard-eyebrow">Store overview</p>
                    <h1>Dashboard</h1>
                    <p className="dashboard-subtitle">Here&apos;s what&apos;s happening with your store today.</p>
                </div>
                <div className="dashboard-date">
                    <span className="dashboard-calendar" aria-hidden="true">▦</span>
                    <span>Nov 1 – 30, 2026</span>
                    <span className="dashboard-chevron" aria-hidden="true">⌄</span>
                </div>
            </div>

            <section className="dashboard-stats" aria-label="Store statistics">
                <article className="dashboard-stat-card">
                    <div className="dashboard-stat-top">
                        <span className="dashboard-stat-icon violet" aria-hidden="true">$</span>
                        <span className="dashboard-stat-menu" aria-hidden="true">•••</span>
                    </div>
                    <p className="dashboard-stat-label">Total revenue</p>
                    <div className="dashboard-stat-bottom">
                        <strong>$ {revenue}</strong>
                        <span className="dashboard-stat-change">+12.8%</span>
                    </div>
                    <p className="dashboard-stat-note">vs. last month </p>
                </article>

                <article className="dashboard-stat-card">
                    <div className="dashboard-stat-top">
                        <span className="dashboard-stat-icon blue" aria-hidden="true">↗</span>
                        <span className="dashboard-stat-menu" aria-hidden="true">•••</span>
                    </div>
                    <p className="dashboard-stat-label">Total orders</p>
                    <div className="dashboard-stat-bottom">
                        <strong>{totalorder}</strong>
                        <span className="dashboard-stat-change">+8.2%</span>
                    </div>
                    <p className="dashboard-stat-note">vs. last month</p>
                </article>

                <article className="dashboard-stat-card">
                    <div className="dashboard-stat-top">
                        <span className="dashboard-stat-icon green" aria-hidden="true">♙</span>
                        <span className="dashboard-stat-menu" aria-hidden="true">•••</span>
                    </div>
                    <p className="dashboard-stat-label">Registered users</p>
                    <div className="dashboard-stat-bottom">
                        <strong>{totaluser}</strong>
                        <span className="dashboard-stat-change">+5.4%</span>
                    </div>
                    <p className="dashboard-stat-note">vs. last month</p>
                </article>
                <article className="dashboard-stat-card">
                    <div className="dashboard-stat-top">
                        <span className="dashboard-stat-icon orange" aria-hidden="true">▣</span>
                        <span className="dashboard-stat-menu" aria-hidden="true">•••</span>
                    </div>
                    <p className="dashboard-stat-label">Products</p>
                    <div className="dashboard-stat-bottom">
                        <strong>{totalproduct}</strong>
                        <span className="dashboard-stat-change">+2.1%</span>
                    </div>
                    <p className="dashboard-stat-note">vs. last month</p>
                </article>
            </section>

            <section className="dashboard-main-grid">
                <article className="dashboard-panel dashboard-revenue">
                    <div className="dashboard-payment-chart">
                        <h1 className="text-dark">Payment methods</h1>
                        <div className="dashboard-bar-canvas">
                            <Bar data={userdata} options={barOptions} />
                        </div>
                    </div>
                    <div className="dashboard-panel-heading">
                        <div>
                            <h2>Sales overview</h2>
                            <p>Revenue performance over the last 6 months</p>
                        </div>
                        <button className="dashboard-select" type="button">Last 6 months <span aria-hidden="true">⌄</span></button>
                    </div>
                    <div className="dashboard-chart-summary">
                        <strong>$ {revenue}</strong>
                        <span className="dashboard-chart-growth">↗ 12.8%</span>
                        <span>vs. previous period</span>
                    </div>

                </article>

                <article className="dashboard-panel dashboard-orders-summary">
                    <div className="dashboard-panel-heading">
                        <div>
                            <h2>Payment breakdown</h2>
                            <p>Orders by payment method</p>
                        </div>
                        <span className="dashboard-order-total">1,284</span>
                    </div>

                    <div className="dashboard-pie-chart">
                        <Pie data={piedata} options={pieOptions} />
                    </div>
                    <Link className="dashboard-text-link" to="/orderlist">View all orders <span aria-hidden="true">→</span></Link>
                </article>
            </section>

            <section className="dashboard-bottom-grid">
                <article className="dashboard-panel dashboard-recent-orders">
                    <div className="dashboard-panel-heading">
                        <div>
                            <h2>Recent orders</h2>
                            <p>You have {order.length} orders in total</p>
                        </div>
                        <Link className="dashboard-text-link" to="/orderlist">See all <span aria-hidden="true">→</span></Link>
                    </div>
                    <div className="dashboard-table-wrap">
                        <table className="dashboard-table">
                            <thead>
                                <tr><th>Order</th><th>Customer</th><th>Date</th><th>Amount</th><th>Status</th></tr>
                            </thead>
                            <tbody>
                                {
                                    order.map((info, index) =>
                                        <tr key={index}>
                                            <td className="dashboard-order-id">#ORD-7841</td>
                                            <td><span className="dashboard-avatar lavender">{index + 1}</span>{info.Firstname}</td>
                                            <td>{info.Date}</td>
                                            <td className="dashboard-order-amount">${info.Total}</td>
                                            <td><span className="dashboard-status delivered">{info.Payment}</span></td>
                                        </tr>
                                    )
                                }

                            </tbody>
                        </table>
                    </div>
                </article>

                <article className="dashboard-panel dashboard-top-products">
                    <div className="dashboard-panel-heading">
                        <div>
                            <h2>Top products</h2>
                            <p>Best sellers this month</p>
                        </div>
                        <Link className="dashboard-text-link" to="/product">View all <span aria-hidden="true">→</span></Link>
                    </div>
                    <div className="dashboard-product-list">
                        <div className="dashboard-product">
                            <div className="dashboard-product-image runner" aria-hidden="true">
                                <svg viewBox="0 0 48 36" focusable="false">
                                    <path d="M5 23c4-.7 7-3.4 9-9l2-5 8 3 3 8c3 2 7 3 12 4 3 .6 5 2.8 5 5.5V32H5c-2.5 0-3.5-2-2-4.5L5 23Z" />
                                    <path d="M15 15l5 2m-2-5 5 2M8 26h31" />
                                </svg>
                            </div>
                            <div className="dashboard-product-info">
                                <strong>Air Runner Pro</strong>
                                <span>Men&apos;s sneakers · 248 sold</span>
                            </div>
                            <strong className="dashboard-product-price">$129.00</strong>
                        </div>
                        <div className="dashboard-product">
                            <div className="dashboard-product-image cloud" aria-hidden="true">
                                <svg viewBox="0 0 48 36" focusable="false">
                                    <path d="M5 23c4-.7 7-3.4 9-9l2-5 8 3 3 8c3 2 7 3 12 4 3 .6 5 2.8 5 5.5V32H5c-2.5 0-3.5-2-2-4.5L5 23Z" />
                                    <path d="M15 15l5 2m-2-5 5 2M8 26h31" />
                                </svg>
                            </div>
                            <div className="dashboard-product-info">
                                <strong>Cloudfoam Flex</strong>
                                <span>Women&apos;s sneakers · 186 sold</span>
                            </div>
                            <strong className="dashboard-product-price">$98.00</strong>
                        </div>
                        <div className="dashboard-product">
                            <div className="dashboard-product-image classic" aria-hidden="true">
                                <svg viewBox="0 0 48 36" focusable="false">
                                    <path d="M5 23c4-.7 7-3.4 9-9l2-5 8 3 3 8c3 2 7 3 12 4 3 .6 5 2.8 5 5.5V32H5c-2.5 0-3.5-2-2-4.5L5 23Z" />
                                    <path d="M15 15l5 2m-2-5 5 2M8 26h31" />
                                </svg>
                            </div>
                            <div className="dashboard-product-info">
                                <strong>Street Classic Low</strong>
                                <span>Unisex · Casual · 142 sold</span>
                            </div>
                            <strong className="dashboard-product-price">$85.00</strong>
                        </div>
                    </div>
                    <div className="dashboard-inventory-note">
                        <span className="dashboard-inventory-icon" aria-hidden="true">!</span>
                        <span><strong>Low stock alert</strong><br />4 products are running low</span>
                        <Link to="/product" aria-label="View low stock products">→</Link>
                    </div>
                </article>
            </section>
        </main>:navigate("/home")
}
       </>
    )
}
