"use client";

import { useMemo, useState } from "react";
import {
    ArrowDownRight,
    ArrowUpRight,
    BarChart3,
    CalendarDays,
    Download,
    MessageCircle,
    ShoppingBag,
    Users,
    Wallet,
} from "lucide-react";
import {
    Area,
    AreaChart,
    Bar,
    BarChart,
    CartesianGrid,
    Cell,
    Pie,
    PieChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";

type Period = "7 days" | "30 days" | "90 days";

const revenueData: Record<Period, { label: string; revenue: number; orders: number }[]> = {
    "7 days": [
        { label: "Mon", revenue: 1850, orders: 4 },
        { label: "Tue", revenue: 2400, orders: 6 },
        { label: "Wed", revenue: 1950, orders: 5 },
        { label: "Thu", revenue: 3200, orders: 8 },
        { label: "Fri", revenue: 2850, orders: 7 },
        { label: "Sat", revenue: 4100, orders: 10 },
        { label: "Sun", revenue: 2100, orders: 5 },
    ],
    "30 days": [
        { label: "20 Oct", revenue: 8200, orders: 18 },
        { label: "23 Oct", revenue: 10400, orders: 22 },
        { label: "26 Oct", revenue: 7600, orders: 16 },
        { label: "29 Oct", revenue: 13200, orders: 27 },
        { label: "01 Nov", revenue: 11800, orders: 24 },
        { label: "04 Nov", revenue: 15400, orders: 32 },
        { label: "07 Nov", revenue: 12100, orders: 25 },
        { label: "10 Nov", revenue: 17900, orders: 36 },
        { label: "13 Nov", revenue: 14800, orders: 31 },
        { label: "16 Nov", revenue: 19600, orders: 42 },
    ],
    "90 days": [
        { label: "Aug 25", revenue: 38200, orders: 78 },
        { label: "Sep 01", revenue: 42600, orders: 86 },
        { label: "Sep 08", revenue: 39800, orders: 81 },
        { label: "Sep 15", revenue: 51200, orders: 104 },
        { label: "Sep 22", revenue: 48700, orders: 98 },
        { label: "Sep 29", revenue: 56400, orders: 115 },
        { label: "Oct 06", revenue: 53200, orders: 108 },
        { label: "Oct 13", revenue: 62800, orders: 127 },
        { label: "Oct 20", revenue: 58400, orders: 119 },
        { label: "Oct 27", revenue: 71400, orders: 145 },
        { label: "Nov 03", revenue: 68200, orders: 139 },
        { label: "Nov 10", revenue: 79600, orders: 162 },
    ],
};

const channelData = [
    { name: "WhatsApp", value: 58, color: "#7967df" },
    { name: "Instagram", value: 27, color: "#ee9b79" },
    { name: "TikTok", value: 10, color: "#5ba9a0" },
    { name: "Other", value: 5, color: "#b9b6c7" },
];

const topProducts = [
    { name: "Radiance Renewal Serum", category: "Skincare", units: 38, revenue: 17100, share: 88 },
    { name: "Hydrating Day Cream", category: "Skincare", units: 31, revenue: 9920, share: 68 },
    { name: "Overnight Repair Cream", category: "Skincare", units: 24, revenue: 8400, share: 54 },
    { name: "Glow Collagen Capsules", category: "Supplements", units: 19, revenue: 5320, share: 42 },
    { name: "Radiance Starter Bundle", category: "Combos & Specials", units: 12, revenue: 7080, share: 30 },
];

const orderStatuses = [
    { label: "Completed", count: 84, color: "#43aa7b" },
    { label: "Awaiting payment", count: 18, color: "#e9ad57" },
    { label: "Processing", count: 12, color: "#7c6be0" },
    { label: "Cancelled", count: 6, color: "#dc7777" },
];

const currency = (amount: number) =>
    new Intl.NumberFormat("en-ZA", {
        style: "currency",
        currency: "ZAR",
        maximumFractionDigits: 0,
    }).format(amount);

const compactCurrency = (amount: number) =>
    amount >= 1000 ? `R${(amount / 1000).toFixed(0)}k` : `R${amount}`;

function MetricCard({
    icon: Icon,
    label,
    value,
    change,
    positive,
    note,
    tone,
}: {
    icon: typeof Wallet;
    label: string;
    value: string;
    change: string;
    positive: boolean;
    note: string;
    tone: string;
}) {
    return (
        <div className="analytics-metric-card">
            <div className={`analytics-metric-icon ${tone}`}>
                <Icon size={19} />
            </div>
            <span className="analytics-metric-label">{label}</span>
            <strong className="analytics-metric-value">{value}</strong>
            <div className="analytics-metric-bottom">
                <span className={`analytics-change ${positive ? "positive" : "negative"}`}>
                    {positive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                    {change}
                </span>
                <span>{note}</span>
            </div>
        </div>
    );
}

export default function Analytics() {
    const [period, setPeriod] = useState<Period>("30 days");
    const [showOrders, setShowOrders] = useState(false);

    const chartData = useMemo(() => revenueData[period], [period]);
    const totalRevenue = chartData.reduce((total, item) => total + item.revenue, 0);
    const totalOrders = chartData.reduce((total, item) => total + item.orders, 0);
    const averageOrderValue = totalOrders ? totalRevenue / totalOrders : 0;

    const exportReport = () => {
        const rows = [
            ["Period", period],
            ["Date", "Revenue (ZAR)", "Orders"],
            ...chartData.map((item) => [item.label, String(item.revenue), String(item.orders)]),
        ];

        const csv = rows.map((row) =>
            row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(",")
        ).join("\n");

        const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `leedie-analytics-${period.replace(" ", "-")}.csv`;
        link.click();
        URL.revokeObjectURL(url);
    };

    return (
        <div className="analytics-page">
            <div className="analytics-heading">
                <div>
                    <div className="analytics-eyebrow">BUSINESS PERFORMANCE</div>
                    <h1>Analytics</h1>
                    <p>Understand what is working and where your business is growing.</p>
                </div>

                <div className="analytics-heading-actions">
                    <div className="analytics-period-control">
                        <CalendarDays size={16} />
                        {(["7 days", "30 days", "90 days"] as Period[]).map((item) => (
                            <button
                                key={item}
                                className={period === item ? "active" : ""}
                                onClick={() => setPeriod(item)}
                            >
                                {item}
                            </button>
                        ))}
                    </div>
                    <button className="analytics-export-button" onClick={exportReport}>
                        <Download size={16} />
                        Export
                    </button>
                </div>
            </div>

            <div className="analytics-demo-notice">
                <BarChart3 size={15} />
                Demo analytics · Sample business data
            </div>

            <div className="analytics-metrics">
                <MetricCard
                    icon={Wallet}
                    label="Total revenue"
                    value={currency(totalRevenue)}
                    change="+18.6%"
                    positive
                    note="vs previous period"
                    tone="purple"
                />
                <MetricCard
                    icon={ShoppingBag}
                    label="Orders received"
                    value={totalOrders.toLocaleString("en-ZA")}
                    change="+12.4%"
                    positive
                    note="vs previous period"
                    tone="blue"
                />
                <MetricCard
                    icon={BarChart3}
                    label="Average order value"
                    value={currency(averageOrderValue)}
                    change="+5.2%"
                    positive
                    note="vs previous period"
                    tone="green"
                />
                <MetricCard
                    icon={Users}
                    label="New customers"
                    value={period === "7 days" ? "18" : period === "30 days" ? "64" : "182"}
                    change="+9.8%"
                    positive
                    note="vs previous period"
                    tone="orange"
                />
            </div>

            <section className="analytics-chart-card analytics-revenue-card">
                <div className="analytics-card-heading">
                    <div>
                        <h2>Revenue overview</h2>
                        <p>Revenue and order activity over time</p>
                    </div>
                    <div className="analytics-chart-legend">
                        <span><i className="revenue-dot" /> Revenue</span>
                        <button
                            className={showOrders ? "selected" : ""}
                            onClick={() => setShowOrders(!showOrders)}
                        >
                            <i className="orders-dot" /> Orders
                        </button>
                    </div>
                </div>

                <div className="analytics-revenue-summary">
                    <strong>{currency(totalRevenue)}</strong>
                    <span>Revenue in selected period</span>
                </div>

                <div className="analytics-revenue-chart">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                            <defs>
                                <linearGradient id="analyticsRevenueGradient" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#8371e8" stopOpacity={0.22} />
                                    <stop offset="95%" stopColor="#8371e8" stopOpacity={0.01} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid stroke="#efedf5" strokeDasharray="4 5" vertical={false} />
                            <XAxis
                                dataKey="label"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: "#a09eaa", fontSize: 10 }}
                                dy={9}
                            />
                            <YAxis
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: "#a09eaa", fontSize: 10 }}
                                tickFormatter={compactCurrency}
                                width={48}
                            />
                            <Tooltip
                                formatter={(value, name) => [
                                    name === "revenue" ? currency(Number(value)) : value,
                                    name === "revenue" ? "Revenue" : "Orders",
                                ]}
                                contentStyle={{
                                    border: "1px solid #efedf5",
                                    borderRadius: 10,
                                    fontSize: 11,
                                    boxShadow: "0 8px 24px rgba(30, 25, 60, 0.08)",
                                }}
                            />
                            <Area
                                type="monotone"
                                dataKey="revenue"
                                stroke="#7967df"
                                strokeWidth={2.5}
                                fill="url(#analyticsRevenueGradient)"
                                activeDot={{ r: 5, strokeWidth: 0 }}
                            />
                            {showOrders && (
                                <Area
                                    type="monotone"
                                    dataKey="orders"
                                    stroke="#e9a16e"
                                    strokeWidth={2}
                                    fill="transparent"
                                    strokeDasharray="5 4"
                                    activeDot={{ r: 4, strokeWidth: 0 }}
                                />
                            )}
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </section>

            <div className="analytics-secondary-grid">
                <section className="analytics-chart-card analytics-channel-card">
                    <div className="analytics-card-heading">
                        <div>
                            <h2>Sales by channel</h2>
                            <p>Where your customers find you</p>
                        </div>
                    </div>

                    <div className="analytics-channel-content">
                        <div className="analytics-donut">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={channelData}
                                        dataKey="value"
                                        nameKey="name"
                                        innerRadius="66%"
                                        outerRadius="90%"
                                        paddingAngle={3}
                                        stroke="none"
                                    >
                                        {channelData.map((item) => (
                                            <Cell key={item.name} fill={item.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        formatter={(value) => [`${value}%`, "Share"]}
                                        contentStyle={{
                                            border: "1px solid #efedf5",
                                            borderRadius: 9,
                                            fontSize: 11,
                                        }}
                                    />
                                </PieChart>
                            </ResponsiveContainer>
                            <div className="analytics-donut-center">
                                <strong>100%</strong>
                                <span>Sales</span>
                            </div>
                        </div>

                        <div className="analytics-channel-legend">
                            {channelData.map((channel) => (
                                <div key={channel.name}>
                                    <span><i style={{ background: channel.color }} />{channel.name}</span>
                                    <strong>{channel.value}%</strong>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="analytics-chart-card analytics-orders-card">
                    <div className="analytics-card-heading">
                        <div>
                            <h2>Order status</h2>
                            <p>Current order pipeline</p>
                        </div>
                    </div>

                    <div className="analytics-status-total">
                        <strong>120</strong>
                        <span>Total orders</span>
                    </div>

                    <div className="analytics-status-bar">
                        {orderStatuses.map((status) => (
                            <span
                                key={status.label}
                                style={{
                                    width: `${(status.count / 120) * 100}%`,
                                    background: status.color,
                                }}
                            />
                        ))}
                    </div>

                    <div className="analytics-status-list">
                        {orderStatuses.map((status) => (
                            <div key={status.label}>
                                <span><i style={{ background: status.color }} />{status.label}</span>
                                <strong>{status.count}</strong>
                            </div>
                        ))}
                    </div>
                </section>
            </div>

            <section className="analytics-chart-card analytics-products-card">
                <div className="analytics-card-heading">
                    <div>
                        <h2>Top-performing products</h2>
                        <p>Your best sellers by revenue</p>
                    </div>
                    <button className="analytics-text-action">View catalogue</button>
                </div>

                <div className="analytics-products-table-wrap">
                    <table className="analytics-products-table">
                        <thead>
                            <tr>
                                <th>PRODUCT</th>
                                <th>UNITS SOLD</th>
                                <th>REVENUE</th>
                                <th>PERFORMANCE</th>
                            </tr>
                        </thead>
                        <tbody>
                            {topProducts.map((product, index) => (
                                <tr key={product.name}>
                                    <td>
                                        <div className="analytics-product-name">
                                            <span className="analytics-product-rank">{index + 1}</span>
                                            <span>
                                                <strong>{product.name}</strong>
                                                <small>{product.category}</small>
                                            </span>
                                        </div>
                                    </td>
                                    <td>{product.units}</td>
                                    <td className="analytics-product-revenue">{currency(product.revenue)}</td>
                                    <td>
                                        <div className="analytics-performance">
                                            <span><i style={{ width: `${product.share}%` }} /></span>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            <div className="analytics-insight">
                <div className="analytics-insight-icon"><MessageCircle size={19} /></div>
                <div>
                    <strong>WhatsApp is your strongest sales channel</strong>
                    <p>58% of recorded sales originate from WhatsApp conversations. Keep responding quickly and following up on open enquiries.</p>
                </div>
            </div>
        </div>
    );
}
