"use client";

import { useEffect, useState } from "react";
import {
    ArrowUpRight,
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
    Download,
    BarChart3,
    CreditCard,
    ClipboardList,
    Inbox,
    UserRound,
    ChevronDown,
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

import {
    DataTable,
    MetricCard,
} from "@/components/ui";

interface DashboardProps {
    onNavigate: (page: string) => void;
}

type DashboardMenu = "revenue" | "sales" | "activity" | null;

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

function getStatusClass(status: string) {
    if (status === "Paid") {
        return "status-paid";
    }

    if (status === "Awaiting payment") {
        return "status-pending";
    }

    return "status-review";
}

export default function Dashboard({ onNavigate }: DashboardProps) {
    const [currentDate, setCurrentDate] = useState("");
    const [openMenu, setOpenMenu] = useState<DashboardMenu>(null);
    const [periodMenuOpen, setPeriodMenuOpen] = useState(false);
    const [selectedPeriod, setSelectedPeriod] = useState("This week");
    const [selectedOrder, setSelectedOrder] = useState<string | null>(null);

    useEffect(() => {
        setCurrentDate(
            new Intl.DateTimeFormat("en-ZA", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric",
            }).format(new Date()).toUpperCase()
        );
    }, []);

    useEffect(() => {
        const handleClickOutside = (event: PointerEvent) => {
            if (!(event.target instanceof Element)) {
                return;
            }

            if (
                !event.target.closest(".dashboard-menu-wrapper")
            ) {
                setOpenMenu(null);
                setPeriodMenuOpen(false);
            }
        };

        document.addEventListener(
            "pointerdown",
            handleClickOutside
        );

        return () => {
            document.removeEventListener(
                "pointerdown",
                handleClickOutside
            );
        };
    }, []);

    const navigate = (page: string) => {
        setOpenMenu(null);
        setPeriodMenuOpen(false);
        onNavigate(page);
    };

    const exportRevenueCsv = () => {
        const rows = [
            ["Day", "Revenue"],
            ...revenueData.map((item) => [
                item.day,
                item.revenue.toString(),
            ]),
        ];

        const csv = rows
            .map((row) =>
                row
                    .map((value) => `"${value.replace(/"/g, '""')}"`)
                    .join(",")
            )
            .join("\n");

        const blob = new Blob([csv], {
            type: "text/csv;charset=utf-8;",
        });

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = "leedie-revenue-this-week.csv";

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        URL.revokeObjectURL(url);
        setOpenMenu(null);
    };

    const toggleMenu = (menu: Exclude<DashboardMenu, null>) => {
        setPeriodMenuOpen(false);
        setOpenMenu((current) => current === menu ? null : menu);
    };

    const togglePeriodMenu = () => {
        setOpenMenu(null);
        setPeriodMenuOpen((current) => !current);
    };

    return (
        <div className="dashboard">
            <div className="dashboard-heading">
                <div>
                    <div className="eyebrow">
                        {currentDate || "YOUR BUSINESS OVERVIEW"}
                    </div>

                    <h1>
                        Good to see you, Daniel <span>✦</span>
                    </h1>

                    <p>
                        Here&apos;s what&apos;s happening with your business
                        today.
                    </p>
                </div>
            </div>

            <div className="welcome-banner">
                <div className="welcome-content">
                    <div className="welcome-label">
                        <span className="welcome-sparkle">✦</span>
                        YOUR BUSINESS AT A GLANCE
                    </div>

                    <h2>You&apos;re turning conversations into customers.</h2>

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

                <div className="dashboard-menu-wrapper">
                    <button
                        className="date-filter"
                        type="button"
                        aria-expanded={periodMenuOpen}
                        onClick={togglePeriodMenu}
                    >
                        {selectedPeriod}
                        <ChevronDown size={15} />
                    </button>

                    {periodMenuOpen && (
                        <div className="dashboard-dropdown dashboard-period-dropdown">
                            <span className="dashboard-dropdown-label">
                                REPORTING PERIOD
                            </span>

                            <button
                                type="button"
                                className="dashboard-dropdown-item selected"
                                onClick={() => {
                                    setSelectedPeriod("This week");
                                    setPeriodMenuOpen(false);
                                }}
                            >
                                <span>This week</span>
                                <CheckCircle2 size={15} />
                            </button>

                            <button
                                type="button"
                                className="dashboard-dropdown-item"
                                onClick={() => navigate("Analytics")}
                            >
                                <span>View other periods</span>
                                <ArrowUpRight size={15} />
                            </button>
                        </div>
                    )}
                </div>
            </div>

            <div className="metrics-grid">
                <MetricCard
                    label="Total revenue"
                    value="R18,450"
                    supportingText="↗ 12.8% vs. last week"
                    icon={<Wallet size={19} />}
                    variant="orange"
                />

                <MetricCard
                    label="Total orders"
                    value="42"
                    supportingText="↗ 8.2% vs. last week"
                    icon={<ShoppingBag size={19} />}
                    variant="purple"
                />

                <MetricCard
                    label="Conversations"
                    value="126"
                    supportingText="↗ 18.4% vs. last week"
                    icon={<MessageCircle size={19} />}
                    variant="blue"
                />

                <MetricCard
                    label="Customers"
                    value="84"
                    supportingText="↗ 6.5% vs. last week"
                    icon={<Users size={19} />}
                    variant="green"
                />
            </div>

            <div className="dashboard-grid">
                <section className="panel revenue-panel">
                    <div className="panel-heading">
                        <div>
                            <h3>Revenue overview</h3>
                            <p>Your sales performance over time.</p>
                        </div>

                        <div className="dashboard-menu-wrapper">
                            <button
                                className="icon-button"
                                type="button"
                                aria-label="Revenue overview options"
                                aria-expanded={openMenu === "revenue"}
                                onClick={() => toggleMenu("revenue")}
                            >
                                <MoreHorizontal size={20} />
                            </button>

                            {openMenu === "revenue" && (
                                <div className="dashboard-dropdown">
                                    <button
                                        type="button"
                                        className="dashboard-dropdown-item"
                                        onClick={() => navigate("Analytics")}
                                    >
                                        <BarChart3 size={15} />
                                        <span>View analytics</span>
                                    </button>

                                    <button
                                        type="button"
                                        className="dashboard-dropdown-item"
                                        onClick={exportRevenueCsv}
                                    >
                                        <Download size={15} />
                                        <span>Export revenue CSV</span>
                                    </button>
                                </div>
                            )}
                        </div>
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
                        <span>{selectedPeriod}</span>
                    </div>
                </section>

                <section className="panel overview-panel">
                    <div className="panel-heading">
                        <div>
                            <h3>Sales overview</h3>
                            <p>Where things stand right now.</p>
                        </div>

                        <div className="dashboard-menu-wrapper">
                            <button
                                className="icon-button"
                                type="button"
                                aria-label="Sales overview options"
                                aria-expanded={openMenu === "sales"}
                                onClick={() => toggleMenu("sales")}
                            >
                                <MoreHorizontal size={20} />
                            </button>

                            {openMenu === "sales" && (
                                <div className="dashboard-dropdown">
                                    <button
                                        type="button"
                                        className="dashboard-dropdown-item"
                                        onClick={() => navigate("Sales")}
                                    >
                                        <ShoppingBag size={15} />
                                        <span>View sales</span>
                                    </button>

                                    <button
                                        type="button"
                                        className="dashboard-dropdown-item"
                                        onClick={() => navigate("Payments")}
                                    >
                                        <CreditCard size={15} />
                                        <span>Review payments</span>
                                    </button>

                                    <button
                                        type="button"
                                        className="dashboard-dropdown-item"
                                        onClick={() => navigate("Orders")}
                                    >
                                        <ClipboardList size={15} />
                                        <span>View orders</span>
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>

                    <button
                        type="button"
                        className="overview-item"
                        onClick={() => navigate("Sales")}
                    >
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
                    </button>

                    <button
                        type="button"
                        className="overview-item"
                        onClick={() => navigate("Payments")}
                    >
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
                    </button>

                    <button
                        type="button"
                        className="overview-item"
                        onClick={() => navigate("Orders")}
                    >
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
                    </button>

                    <button
                        type="button"
                        className="text-link"
                        onClick={() => navigate("Sales")}
                    >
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

                        <button
                            type="button"
                            className="text-link"
                            onClick={() => navigate("Sales")}
                        >
                            View all
                            <ArrowRight size={15} />
                        </button>
                    </div>

                    <DataTable
                        className="dashboard-recent-sales-table"
                        wrapperClassName="dashboard-recent-sales-wrapper"
                    >
                        <thead>
                            <tr>
                                <th>Customer</th>
                                <th>Product</th>
                                <th>Amount</th>
                                <th>Status</th>
                            </tr>
                        </thead>

                        <tbody>
                            {orders.map((order) => {
                                const isSelected =
                                    selectedOrder === order.initials;

                                return (
                                    <tr
                                        key={order.initials}
                                        tabIndex={0}
                                        aria-selected={isSelected}
                                        data-selected={isSelected}
                                        data-clickable="true"
                                        onClick={() =>
                                            setSelectedOrder(
                                                isSelected
                                                    ? null
                                                    : order.initials
                                            )
                                        }
                                        onKeyDown={(event) => {
                                            if (
                                                event.key === "Enter" ||
                                                event.key === " "
                                            ) {
                                                event.preventDefault();
                                                setSelectedOrder(
                                                    isSelected
                                                        ? null
                                                        : order.initials
                                                );
                                            }
                                        }}
                                    >
                                        <td data-label="Customer">
                                            <div className="customer-cell">
                                                <div
                                                    className={`customer-avatar ${order.color}`}
                                                >
                                                    {order.initials}
                                                </div>

                                                <strong>{order.name}</strong>
                                            </div>
                                        </td>

                                        <td data-label="Product">
                                            {order.product}
                                        </td>

                                        <td
                                            data-label="Amount"
                                            className="amount-cell"
                                        >
                                            {order.amount}
                                        </td>

                                        <td data-label="Status">
                                            <span
                                                className={`status-pill ${getStatusClass(
                                                    order.status
                                                )}`}
                                            >
                                                {order.status}
                                            </span>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </DataTable>
                </section>

                <section className="panel activity-panel">
                    <div className="panel-heading">
                        <div>
                            <h3>Recent activity</h3>
                            <p>The latest happenings.</p>
                        </div>

                        <div className="dashboard-menu-wrapper">
                            <button
                                className="icon-button"
                                type="button"
                                aria-label="Recent activity options"
                                aria-expanded={openMenu === "activity"}
                                onClick={() => toggleMenu("activity")}
                            >
                                <MoreHorizontal size={20} />
                            </button>

                            {openMenu === "activity" && (
                                <div className="dashboard-dropdown">
                                    <button
                                        type="button"
                                        className="dashboard-dropdown-item"
                                        onClick={() => navigate("Inbox")}
                                    >
                                        <Inbox size={15} />
                                        <span>Open inbox</span>
                                    </button>

                                    <button
                                        type="button"
                                        className="dashboard-dropdown-item"
                                        onClick={() => navigate("Customers")}
                                    >
                                        <UserRound size={15} />
                                        <span>View customers</span>
                                    </button>

                                    <button
                                        type="button"
                                        className="dashboard-dropdown-item"
                                        onClick={() => navigate("Sales")}
                                    >
                                        <ShoppingBag size={15} />
                                        <span>View sales</span>
                                    </button>
                                </div>
                            )}
                        </div>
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
        </div>
    );
}
