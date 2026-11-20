"use client";

import {
    ArrowDownRight,
    ArrowUpRight,
    ArrowUp,
    ArrowDown,
    Plus,
    MoreHorizontal,
    MessageCircle,
    ShoppingBag,
    Wallet,
    Users,
    Clock3,
    CheckCircle2,
    CircleAlert,
    ArrowRight,
} from "lucide-react";

import {
    ResponsiveContainer,
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
} from "recharts";

const revenueData = [
    { day: "Mon", revenue: 1200 },
    { day: "Tue", revenue: 1800 },
    { day: "Wed", revenue: 1500 },
    { day: "Thu", revenue: 2600 },
    { day: "Fri", revenue: 2200 },
    { day: "Sat", revenue: 3400 },
    { day: "Sun", revenue: 3100 },
];

const orders = [
    {
        initials: "TM",
        name: "Thandi Mokoena",
        product: "Glow Renewal Cream",
        amount: "R450.00",
        status: "Paid",
        color: "peach",
    },
    {
        initials: "SN",
        name: "Sarah Nkosi",
        product: "Vitamin C Serum",
        amount: "R320.00",
        status: "Awaiting payment",
        color: "purple",
    },
    {
        initials: "LP",
        name: "Lerato Phiri",
        product: "Beauty Combo",
        amount: "R650.00",
        status: "Paid",
        color: "yellow",
    },
    {
        initials: "AM",
        name: "Amanda Mthembu",
        product: "Night Repair Cream",
        amount: "R280.00",
        status: "Under review",
        color: "green",
    },
];

const activities = [
    {
        icon: MessageCircle,
        color: "activity-purple",
        title: "New conversation",
        description: "Thandi enquired about skincare products.",
        time: "5 min ago",
    },
    {
        icon: ShoppingBag,
        color: "activity-orange",
        title: "New sale",
        description: "Order #LD-1042 was created.",
        time: "18 min ago",
    },
    {
        icon: CheckCircle2,
        color: "activity-green",
        title: "Payment verified",
        description: "R450 payment from Thandi Mokoena.",
        time: "32 min ago",
    },
];

function MetricCard({
    label,
    value,
    change,
    icon: Icon,
    tone,
}: {
    label: string;
    value: string;
    change: string;
    icon: React.ElementType;
    tone: string;
}) {
    return (
        <div className="metric-card">
            <div className="metric-card-top">
                <span>{label}</span>
                <div className={`metric-icon ${tone}`}>
                    <Icon size={19} />
                </div>
            </div>

            <div className="metric-value">{value}</div>

            <div className="metric-footer">
                <span className="metric-positive">
                    <ArrowUpRight size={15} />
                    {change}
                </span>
                <span>vs. last week</span>
            </div>
        </div>
    );
}

export default function Dashboard() {
    return (
        <div className="dashboard">
            <div className="dashboard-heading">
                <div>
                    <div className="eyebrow">MONDAY, 16 NOVEMBER 2026</div>
                    <h1>Good evening, Daniel <span>✦</span></h1>
                    <p>Here's what's happening with your business today.</p>
                </div>

                <button className="primary-button">
                    <Plus size={18} />
                    Create sale
                </button>
            </div>

            <div className="welcome-banner">
                <div className="welcome-content">
                    <div className="welcome-label">
                        <span className="welcome-sparkle">✦</span>
                        YOUR BUSINESS AT A GLANCE
                    </div>
                    <h2>You're turning conversations into customers.</h2>
                    <p>
                        Keep the momentum going. Every conversation is
                        an opportunity.
                    </p>
                </div>

                <div className="welcome-decoration">
                    <div className="decoration-circle decoration-one" />
                    <div className="decoration-circle decoration-two" />
                    <div className="decoration-plus">+</div>
                </div>
            </div>

            <div className="section-heading">
                <div>
                    <h2>Your performance</h2>
                    <p>A snapshot of your business activity.</p>
                </div>

                <button className="date-filter">
                    This week
                    <ArrowDown size={15} />
                </button>
            </div>

            <div className="metrics-grid">
                <MetricCard
                    label="Total revenue"
                    value="R18,450"
                    change="12.8%"
                    icon={Wallet}
                    tone="metric-orange"
                />
                <MetricCard
                    label="Total orders"
                    value="42"
                    change="8.2%"
                    icon={ShoppingBag}
                    tone="metric-purple"
                />
                <MetricCard
                    label="Conversations"
                    value="126"
                    change="18.4%"
                    icon={MessageCircle}
                    tone="metric-coral"
                />
                <MetricCard
                    label="Customers"
                    value="84"
                    change="6.5%"
                    icon={Users}
                    tone="metric-green"
                />
            </div>

            <div className="dashboard-grid">
                <section className="panel revenue-panel">
                    <div className="panel-heading">
                        <div>
                            <h3>Revenue overview</h3>
                            <p>Your sales performance over time.</p>
                        </div>
                        <button className="icon-button">
                            <MoreHorizontal size={20} />
                        </button>
                    </div>

                    <div className="revenue-summary">
                        <strong>R18,450.00</strong>
                        <span className="metric-positive">
                            <ArrowUpRight size={15} />
                            12.8%
                        </span>
                    </div>

                    <div className="chart-container">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart
                                data={revenueData}
                                margin={{
                                    top: 12,
                                    right: 8,
                                    left: -20,
                                    bottom: 0,
                                }}
                            >
                                <defs>
                                    <linearGradient
                                        id="revenueGradient"
                                        x1="0"
                                        y1="0"
                                        x2="0"
                                        y2="1"
                                    >
                                        <stop
                                            offset="0%"
                                            stopColor="#F04452"
                                            stopOpacity={0.22}
                                        />
                                        <stop
                                            offset="100%"
                                            stopColor="#F04452"
                                            stopOpacity={0}
                                        />
                                    </linearGradient>
                                </defs>

                                <CartesianGrid
                                    stroke="#F0EFED"
                                    vertical={false}
                                    strokeDasharray="4 4"
                                />

                                <XAxis
                                    dataKey="day"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: "#99969A", fontSize: 12 }}
                                    dy={10}
                                />

                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: "#99969A", fontSize: 11 }}
                                    tickFormatter={(value) =>
                                        `R${value / 1000}k`
                                    }
                                />

                                <Tooltip
                                    formatter={(value) => [
                                        `R${Number(value).toLocaleString(
                                            "en-ZA"
                                        )}`,
                                        "Revenue",
                                    ]}
                                    contentStyle={{
                                        borderRadius: 12,
                                        border: "1px solid #eee",
                                        fontSize: 12,
                                    }}
                                />

                                <Area
                                    type="monotone"
                                    dataKey="revenue"
                                    stroke="#F04452"
                                    strokeWidth={3}
                                    fill="url(#revenueGradient)"
                                    activeDot={{
                                        r: 5,
                                        stroke: "#fff",
                                        strokeWidth: 3,
                                    }}
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="chart-footnote">
                        <span>
                            <span className="chart-legend-dot" />
                            Revenue
                        </span>
                        <span>Last 7 days</span>
                    </div>
                </section>

                <section className="panel overview-panel">
                    <div className="panel-heading">
                        <div>
                            <h3>Sales overview</h3>
                            <p>Where things stand right now.</p>
                        </div>
                        <button className="icon-button">
                            <MoreHorizontal size={20} />
                        </button>
                    </div>

                    <div className="overview-item">
                        <div className="overview-icon overview-orange">
                            <Clock3 size={18} />
                        </div>
                        <div className="overview-info">
                            <strong>12</strong>
                            <span>Awaiting payment</span>
                        </div>
                        <span className="overview-indicator warning">
                            <CircleAlert size={15} />
                        </span>
                    </div>

                    <div className="overview-item">
                        <div className="overview-icon overview-purple">
                            <Wallet size={18} />
                        </div>
                        <div className="overview-info">
                            <strong>4</strong>
                            <span>Payment reviews</span>
                        </div>
                        <span className="overview-indicator warning">
                            <CircleAlert size={15} />
                        </span>
                    </div>

                    <div className="overview-item">
                        <div className="overview-icon overview-green">
                            <CheckCircle2 size={18} />
                        </div>
                        <div className="overview-info">
                            <strong>26</strong>
                            <span>Completed orders</span>
                        </div>
                        <span className="overview-indicator success">
                            <ArrowUpRight size={16} />
                        </span>
                    </div>

                    <button className="text-link">
                        View all sales
                        <ArrowRight size={15} />
                    </button>
                </section>
            </div>

            <div className="bottom-grid">
                <section className="panel orders-panel">
                    <div className="panel-heading">
                        <div>
                            <h3>Recent sales</h3>
                            <p>Keep track of your latest transactions.</p>
                        </div>

                        <button className="text-link">
                            View all
                            <ArrowRight size={15} />
                        </button>
                    </div>

                    <div className="orders-table-wrapper">
                        <table className="orders-table">
                            <thead>
                                <tr>
                                    <th>Customer</th>
                                    <th>Product</th>
                                    <th>Amount</th>
                                    <th>Status</th>
                                </tr>
                            </thead>

                            <tbody>
                                {orders.map((order) => (
                                    <tr key={order.initials}>
                                        <td>
                                            <div className="customer-cell">
                                                <div
                                                    className={`customer-avatar ${order.color}`}
                                                >
                                                    {order.initials}
                                                </div>
                                                <strong>{order.name}</strong>
                                            </div>
                                        </td>
                                        <td>{order.product}</td>
                                        <td className="amount-cell">
                                            {order.amount}
                                        </td>
                                        <td>
                                            <span
                                                className={`status-pill ${
                                                    order.status === "Paid"
                                                        ? "status-paid"
                                                        : order.status ===
                                                            "Awaiting payment"
                                                          ? "status-pending"
                                                          : "status-review"
                                                }`}
                                            >
                                                {order.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                <section className="panel activity-panel">
                    <div className="panel-heading">
                        <div>
                            <h3>Recent activity</h3>
                            <p>The latest happenings.</p>
                        </div>
                        <button className="icon-button">
                            <MoreHorizontal size={20} />
                        </button>
                    </div>

                    <div className="activity-list">
                        {activities.map((activity) => {
                            const Icon = activity.icon;

                            return (
                                <div
                                    className="activity-item"
                                    key={activity.title}
                                >
                                    <div
                                        className={`activity-icon ${activity.color}`}
                                    >
                                        <Icon size={17} />
                                    </div>

                                    <div className="activity-content">
                                        <strong>{activity.title}</strong>
                                        <p>{activity.description}</p>
                                        <span>{activity.time}</span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </section>
            </div>

            <footer className="dashboard-footer">
                <span>Made for businesses going places.</span>
                <span>
                    <span className="footer-plus">+</span> leedie
                </span>
            </footer>
        </div>
    );
}
