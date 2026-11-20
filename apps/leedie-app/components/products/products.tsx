"use client";

import { useMemo, useState } from "react";
import {
    Archive,
    ArrowDownUp,
    Check,
    ChevronDown,
    ChevronRight,
    Edit3,
    ImagePlus,
    MoreHorizontal,
    Package,
    Plus,
    Search,
    SlidersHorizontal,
    Tag,
    Trash2,
    X,
} from "lucide-react";

type ProductStatus = "Active" | "Draft" | "Out of stock";

type Product = {
    id: number;
    name: string;
    sku: string;
    category: string;
    description: string;
    price: number;
    stock: number;
    trackStock: boolean;
    status: ProductStatus;
    createdAt: string;
};

type ProductForm = {
    name: string;
    sku: string;
    category: string;
    description: string;
    price: string;
    stock: string;
    trackStock: boolean;
    status: ProductStatus;
};

const initialProducts: Product[] = [
    {
        id: 1,
        name: "Radiance Renewal Serum",
        sku: "GV-SER-001",
        category: "Skincare",
        description: "A lightweight serum designed to support a radiant-looking complexion.",
        price: 450,
        stock: 24,
        trackStock: true,
        status: "Active",
        createdAt: "12 Nov 2026",
    },
    {
        id: 2,
        name: "Hydrating Day Cream",
        sku: "GV-CRM-002",
        category: "Skincare",
        description: "Daily hydration with a smooth, comfortable finish.",
        price: 320,
        stock: 18,
        trackStock: true,
        status: "Active",
        createdAt: "10 Nov 2026",
    },
    {
        id: 3,
        name: "Glow Collagen Capsules",
        sku: "GV-SUP-003",
        category: "Supplements",
        description: "A daily beauty supplement.",
        price: 280,
        stock: 0,
        trackStock: true,
        status: "Out of stock",
        createdAt: "08 Nov 2026",
    },
    {
        id: 4,
        name: "Overnight Repair Cream",
        sku: "GV-CRM-004",
        category: "Skincare",
        description: "A nourishing night-time moisturiser.",
        price: 350,
        stock: 12,
        trackStock: true,
        status: "Active",
        createdAt: "05 Nov 2026",
    },
    {
        id: 5,
        name: "Radiance Starter Bundle",
        sku: "GV-BND-005",
        category: "Combos & Specials",
        description: "A curated starter bundle for a simple beauty routine.",
        price: 590,
        stock: 0,
        trackStock: false,
        status: "Active",
        createdAt: "03 Nov 2026",
    },
    {
        id: 6,
        name: "Vitamin C Brightening Mist",
        sku: "GV-MST-006",
        category: "Skincare",
        description: "A refreshing facial mist.",
        price: 0,
        stock: 0,
        trackStock: true,
        status: "Draft",
        createdAt: "01 Nov 2026",
    },
];

const emptyForm: ProductForm = {
    name: "",
    sku: "",
    category: "Skincare",
    description: "",
    price: "",
    stock: "0",
    trackStock: true,
    status: "Active",
};

const currency = (amount: number) =>
    new Intl.NumberFormat("en-ZA", {
        style: "currency",
        currency: "ZAR",
        maximumFractionDigits: 0,
    }).format(amount);

export default function Products() {
    const [products, setProducts] = useState<Product[]>(initialProducts);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All products");
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [form, setForm] = useState<ProductForm>(emptyForm);
    const [formError, setFormError] = useState("");

    const filteredProducts = useMemo(() => {
        const term = search.trim().toLowerCase();

        return products.filter((product) => {
            const matchesSearch =
                !term ||
                product.name.toLowerCase().includes(term) ||
                product.sku.toLowerCase().includes(term) ||
                product.category.toLowerCase().includes(term);

            const matchesFilter =
                filter === "All products" ||
                (filter === "Active" && product.status === "Active") ||
                (filter === "Draft" && product.status === "Draft") ||
                (filter === "Out of stock" && product.status === "Out of stock");

            return matchesSearch && matchesFilter;
        });
    }, [products, search, filter]);

    const activeCount = products.filter((product) => product.status === "Active").length;
    const draftCount = products.filter((product) => product.status === "Draft").length;
    const outOfStockCount = products.filter((product) => product.status === "Out of stock").length;
    const inventoryValue = products.reduce(
        (total, product) =>
            total + (product.trackStock ? product.price * product.stock : 0),
        0
    );

    const openCreateDrawer = () => {
        setEditingId(null);
        setForm(emptyForm);
        setFormError("");
        setDrawerOpen(true);
    };

    const openEditDrawer = (product: Product) => {
        setEditingId(product.id);
        setForm({
            name: product.name,
            sku: product.sku,
            category: product.category,
            description: product.description,
            price: String(product.price || ""),
            stock: String(product.stock),
            trackStock: product.trackStock,
            status: product.status,
        });
        setFormError("");
        setSelectedProduct(null);
        setDrawerOpen(true);
    };

    const closeDrawer = () => {
        setDrawerOpen(false);
        setEditingId(null);
        setFormError("");
    };

    const updateForm = <K extends keyof ProductForm>(
        field: K,
        value: ProductForm[K]
    ) => {
        setForm((current) => ({ ...current, [field]: value }));
    };

    const saveProduct = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const name = form.name.trim();
        const sku = form.sku.trim();
        const price = Number(form.price);
        const stock = Number(form.stock);

        if (!name || !sku || !form.price || !Number.isFinite(price) || price <= 0) {
            setFormError("Enter a product name, SKU and a valid price.");
            return;
        }

        if (form.trackStock && (!Number.isInteger(stock) || stock < 0)) {
            setFormError("Stock quantity must be a whole number of zero or more.");
            return;
        }

        const duplicateSku = products.some(
            (product) =>
                product.sku.toLowerCase() === sku.toLowerCase() &&
                product.id !== editingId
        );

        if (duplicateSku) {
            setFormError("A product with this SKU already exists.");
            return;
        }

        const finalStatus =
            form.status === "Active" && form.trackStock && stock === 0
                ? "Out of stock"
                : form.status === "Out of stock" && stock > 0
                  ? "Active"
                  : form.status;

        if (editingId !== null) {
            setProducts((current) =>
                current.map((product) =>
                    product.id === editingId
                        ? {
                              ...product,
                              name,
                              sku,
                              category: form.category,
                              description: form.description.trim(),
                              price,
                              stock: form.trackStock ? stock : 0,
                              trackStock: form.trackStock,
                              status: finalStatus,
                          }
                        : product
                )
            );
        } else {
            const newProduct: Product = {
                id: Date.now(),
                name,
                sku,
                category: form.category,
                description: form.description.trim(),
                price,
                stock: form.trackStock ? stock : 0,
                trackStock: form.trackStock,
                status: finalStatus,
                createdAt: new Date().toLocaleDateString("en-ZA", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                }),
            };

            setProducts((current) => [newProduct, ...current]);
        }

        closeDrawer();
    };

    const deleteProduct = (product: Product) => {
        if (!window.confirm(`Delete "${product.name}" from your catalogue?`)) {
            return;
        }

        setProducts((current) =>
            current.filter((item) => item.id !== product.id)
        );
        setSelectedProduct(null);
    };

    const changeStatus = (product: Product, status: ProductStatus) => {
        setProducts((current) =>
            current.map((item) =>
                item.id === product.id ? { ...item, status } : item
            )
        );
        setSelectedProduct((current) =>
            current?.id === product.id ? { ...current, status } : current
        );
    };

    const statusClass = (status: ProductStatus) =>
        status.toLowerCase().replaceAll(" ", "-");

    return (
        <div className="products-page">
            <div className="products-heading">
                <div>
                    <div className="products-eyebrow">YOUR CATALOGUE</div>
                    <h1>Products</h1>
                    <p>Manage the products and offers you share with customers.</p>
                </div>

                <button className="products-primary-button" onClick={openCreateDrawer}>
                    <Plus size={18} />
                    Add product
                </button>
            </div>

            <div className="products-metrics">
                <div className="products-metric-card">
                    <div className="products-metric-icon purple">
                        <Package size={19} />
                    </div>
                    <span>Total products</span>
                    <strong>{products.length}</strong>
                    <small>Across your catalogue</small>
                </div>
                <div className="products-metric-card">
                    <div className="products-metric-icon green">
                        <Check size={19} />
                    </div>
                    <span>Active products</span>
                    <strong>{activeCount}</strong>
                    <small>Available to sell</small>
                </div>
                <div className="products-metric-card">
                    <div className="products-metric-icon amber">
                        <Archive size={19} />
                    </div>
                    <span>Out of stock</span>
                    <strong>{outOfStockCount}</strong>
                    <small>Needs replenishment</small>
                </div>
                <div className="products-metric-card">
                    <div className="products-metric-icon blue">
                        <Tag size={19} />
                    </div>
                    <span>Inventory value</span>
                    <strong>{currency(inventoryValue)}</strong>
                    <small>Based on tracked stock</small>
                </div>
            </div>

            <section className="products-catalogue">
                <div className="products-catalogue-heading">
                    <div>
                        <h2>All products</h2>
                        <p>{products.length} products in your catalogue</p>
                    </div>
                    <button className="products-secondary-button" onClick={() => setFilter("All products")}>
                        <SlidersHorizontal size={16} />
                        Filters
                        <ChevronDown size={15} />
                    </button>
                </div>

                <div className="products-toolbar">
                    <div className="products-search">
                        <Search size={17} />
                        <input
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="Search products or SKU..."
                        />
                        {search && (
                            <button onClick={() => setSearch("")} aria-label="Clear search">
                                <X size={15} />
                            </button>
                        )}
                    </div>

                    <div className="products-filter-tabs">
                        {["All products", "Active", "Draft", "Out of stock"].map((item) => (
                            <button
                                key={item}
                                className={filter === item ? "active" : ""}
                                onClick={() => setFilter(item)}
                            >
                                {item}
                                {item === "Draft" && <span>{draftCount}</span>}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="products-table-wrap">
                    <table className="products-table">
                        <thead>
                            <tr>
                                <th>PRODUCT</th>
                                <th>SKU</th>
                                <th>CATEGORY</th>
                                <th>PRICE</th>
                                <th>STOCK</th>
                                <th>STATUS</th>
                                <th aria-label="Actions" />
                            </tr>
                        </thead>
                        <tbody>
                            {filteredProducts.map((product) => (
                                <tr key={product.id}>
                                    <td>
                                        <button
                                            className="products-product-cell"
                                            onClick={() => setSelectedProduct(product)}
                                        >
                                            <div className="products-product-image">
                                                <Package size={21} />
                                            </div>
                                            <span>
                                                <strong>{product.name}</strong>
                                                <small>Added {product.createdAt}</small>
                                            </span>
                                        </button>
                                    </td>
                                    <td><span className="products-sku">{product.sku}</span></td>
                                    <td>{product.category}</td>
                                    <td className="products-price">{currency(product.price)}</td>
                                    <td>
                                        {product.trackStock ? (
                                            <span className={`products-stock ${product.stock === 0 ? "empty" : product.stock <= 5 ? "low" : ""}`}>
                                                {product.stock} units
                                            </span>
                                        ) : (
                                            <span className="products-untracked">Not tracked</span>
                                        )}
                                    </td>
                                    <td>
                                        <span className={`products-status ${statusClass(product.status)}`}>
                                            <i />
                                            {product.status}
                                        </span>
                                    </td>
                                    <td>
                                        <button
                                            className="products-row-action"
                                            aria-label={`Edit ${product.name}`}
                                            onClick={() => openEditDrawer(product)}
                                        >
                                            <MoreHorizontal size={19} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {filteredProducts.length === 0 && (
                        <div className="products-empty">
                            <div><Package size={25} /></div>
                            <strong>No products found</strong>
                            <p>Try another search or change your filters.</p>
                            <button onClick={() => { setSearch(""); setFilter("All products"); }}>
                                Clear filters
                            </button>
                        </div>
                    )}
                </div>

                <div className="products-table-footer">
                    <span>Showing {filteredProducts.length} of {products.length} products</span>
                    <span className="products-demo-label">DEMO CATALOGUE</span>
                </div>
            </section>

            {selectedProduct && (
                <div className="products-overlay" onMouseDown={() => setSelectedProduct(null)}>
                    <aside className="products-drawer" onMouseDown={(event) => event.stopPropagation()}>
                        <div className="products-drawer-header">
                            <div>
                                <span className="products-drawer-eyebrow">PRODUCT DETAILS</span>
                                <h2>Product overview</h2>
                            </div>
                            <button className="products-close-button" onClick={() => setSelectedProduct(null)} aria-label="Close">
                                <X size={20} />
                            </button>
                        </div>

                        <div className="products-drawer-body">
                            <div className="products-detail-hero">
                                <div className="products-detail-image"><Package size={34} /></div>
                                <div>
                                    <h3>{selectedProduct.name}</h3>
                                    <span>{selectedProduct.sku}</span>
                                </div>
                            </div>

                            <div className="products-detail-status">
                                <span className={`products-status ${statusClass(selectedProduct.status)}`}>
                                    <i />
                                    {selectedProduct.status}
                                </span>
                                <span>{selectedProduct.category}</span>
                            </div>

                            <div className="products-detail-price">
                                <span>SELLING PRICE</span>
                                <strong>{currency(selectedProduct.price)}</strong>
                            </div>

                            <div className="products-detail-grid">
                                <div>
                                    <span>Stock on hand</span>
                                    <strong>{selectedProduct.trackStock ? `${selectedProduct.stock} units` : "Not tracked"}</strong>
                                </div>
                                <div>
                                    <span>Category</span>
                                    <strong>{selectedProduct.category}</strong>
                                </div>
                            </div>

                            <div className="products-detail-section">
                                <h4>Description</h4>
                                <p>{selectedProduct.description || "No product description has been added."}</p>
                            </div>

                            <div className="products-detail-section">
                                <h4>Product availability</h4>
                                <div className="products-availability-actions">
                                    {(["Active", "Draft", "Out of stock"] as ProductStatus[]).map((status) => (
                                        <button
                                            key={status}
                                            className={selectedProduct.status === status ? "selected" : ""}
                                            onClick={() => changeStatus(selectedProduct, status)}
                                        >
                                            {status}
                                            {selectedProduct.status === status && <Check size={14} />}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="products-drawer-footer">
                            <button className="products-delete-button" onClick={() => deleteProduct(selectedProduct)}>
                                <Trash2 size={16} />
                                Delete
                            </button>
                            <button className="products-primary-button" onClick={() => openEditDrawer(selectedProduct)}>
                                <Edit3 size={16} />
                                Edit product
                            </button>
                        </div>
                    </aside>
                </div>
            )}

            {drawerOpen && (
                <div className="products-overlay" onMouseDown={closeDrawer}>
                    <aside className="products-drawer" onMouseDown={(event) => event.stopPropagation()}>
                        <form className="products-form" onSubmit={saveProduct}>
                            <div className="products-drawer-header">
                                <div>
                                    <span className="products-drawer-eyebrow">PRODUCT CATALOGUE</span>
                                    <h2>{editingId === null ? "Add a product" : "Edit product"}</h2>
                                    <p>{editingId === null ? "Add something new to your catalogue." : "Update your product information."}</p>
                                </div>
                                <button type="button" className="products-close-button" onClick={closeDrawer} aria-label="Close">
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="products-drawer-body">
                                <div className="products-form-section">
                                    <h3>Product information</h3>
                                    <label className="products-field">
                                        <span>Product name <b>*</b></span>
                                        <input
                                            value={form.name}
                                            onChange={(event) => updateForm("name", event.target.value)}
                                            placeholder="e.g. Radiance Renewal Serum"
                                            required
                                        />
                                    </label>

                                    <div className="products-form-row">
                                        <label className="products-field">
                                            <span>SKU <b>*</b></span>
                                            <input
                                                value={form.sku}
                                                onChange={(event) => updateForm("sku", event.target.value)}
                                                placeholder="GV-SER-001"
                                                required
                                            />
                                        </label>
                                        <label className="products-field">
                                            <span>Category</span>
                                            <select value={form.category} onChange={(event) => updateForm("category", event.target.value)}>
                                                <option>Skincare</option>
                                                <option>Makeup</option>
                                                <option>Haircare</option>
                                                <option>Supplements</option>
                                                <option>Combos & Specials</option>
                                                <option>Other</option>
                                            </select>
                                        </label>
                                    </div>

                                    <label className="products-field">
                                        <span>Description</span>
                                        <textarea
                                            value={form.description}
                                            onChange={(event) => updateForm("description", event.target.value)}
                                            placeholder="Tell customers a little about this product..."
                                            rows={4}
                                        />
                                    </label>
                                </div>

                                <div className="products-form-section">
                                    <h3>Pricing & inventory</h3>
                                    <label className="products-field">
                                        <span>Selling price (ZAR) <b>*</b></span>
                                        <div className="products-price-input">
                                            <span>R</span>
                                            <input
                                                type="number"
                                                min="0.01"
                                                step="0.01"
                                                value={form.price}
                                                onChange={(event) => updateForm("price", event.target.value)}
                                                placeholder="0.00"
                                                required
                                            />
                                        </div>
                                    </label>

                                    <label className="products-toggle-row">
                                        <span>
                                            <strong>Track inventory</strong>
                                            <small>Keep track of available stock for this product.</small>
                                        </span>
                                        <input
                                            type="checkbox"
                                            checked={form.trackStock}
                                            onChange={(event) => updateForm("trackStock", event.target.checked)}
                                        />
                                    </label>

                                    {form.trackStock && (
                                        <label className="products-field">
                                            <span>Available quantity</span>
                                            <input
                                                type="number"
                                                min="0"
                                                step="1"
                                                value={form.stock}
                                                onChange={(event) => updateForm("stock", event.target.value)}
                                            />
                                        </label>
                                    )}
                                </div>

                                <div className="products-form-section">
                                    <h3>Product status</h3>
                                    <label className="products-field">
                                        <span>Visibility</span>
                                        <select
                                            value={form.status}
                                            onChange={(event) => updateForm("status", event.target.value as ProductStatus)}
                                        >
                                            <option value="Active">Active</option>
                                            <option value="Draft">Draft</option>
                                            <option value="Out of stock">Out of stock</option>
                                        </select>
                                    </label>
                                </div>

                                {formError && <div className="products-form-error">{formError}</div>}
                            </div>

                            <div className="products-drawer-footer">
                                <button type="button" className="products-cancel-button" onClick={closeDrawer}>Cancel</button>
                                <button type="submit" className="products-primary-button">
                                    <Check size={16} />
                                    {editingId === null ? "Save product" : "Save changes"}
                                </button>
                            </div>
                        </form>
                    </aside>
                </div>
            )}
        </div>
    );
}
