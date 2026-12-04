"use client";

import { useMemo, useState } from "react";
import {
    Archive,
    Check,
    ChevronRight,
    Edit3,
    Package,
    Plus,
    SlidersHorizontal,
    Tag,
    Trash2,
} from "lucide-react";



import {
    Button,
    DataTable,
    EmptyState,
    FormField,
    MetricCard,
    SearchField,
    SelectField,
    SideDrawer,
    StatusBadge,
} from "@/components/ui";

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
    const [categoryFilter, setCategoryFilter] = useState("All categories");
    const [inventoryFilter, setInventoryFilter] = useState("All inventory");
    const [categoryDraft, setCategoryDraft] = useState("All categories");
    const [inventoryDraft, setInventoryDraft] = useState("All inventory");
    const [filtersOpen, setFiltersOpen] = useState(false);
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

            const matchesStatus =
                filter === "All products" ||
                (filter === "Active" && product.status === "Active") ||
                (filter === "Draft" && product.status === "Draft") ||
                (filter === "Out of stock" && product.status === "Out of stock");
            const matchesCategory =
                categoryFilter === "All categories" || product.category === categoryFilter;
            const matchesInventory =
                inventoryFilter === "All inventory" ||
                (inventoryFilter === "Tracked" && product.trackStock) ||
                (inventoryFilter === "Not tracked" && !product.trackStock) ||
                (inventoryFilter === "Low stock" && product.trackStock && product.stock > 0 && product.stock <= 5);

            return matchesSearch && matchesStatus && matchesCategory && matchesInventory;
        });
    }, [products, search, filter, categoryFilter, inventoryFilter]);

    const activeCount = products.filter((product) => product.status === "Active").length;
    const draftCount = products.filter((product) => product.status === "Draft").length;
    const outOfStockCount = products.filter((product) => product.status === "Out of stock").length;
    const activeAdvancedFilters =
        Number(categoryFilter !== "All categories") +
        Number(inventoryFilter !== "All inventory");
    const clearFilters = () => {
        setFilter("All products");
        setCategoryFilter("All categories");
        setInventoryFilter("All inventory");
        setCategoryDraft("All categories");
        setInventoryDraft("All inventory");
        setSearch("");
    };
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

    return (
        <div className="products-page">
            <div className="products-heading">
                <div>
                    <div className="products-eyebrow">YOUR CATALOGUE</div>
                    <h1>Products</h1>
                    <p>Manage the products and offers you share with customers.</p>
                </div>

                <Button
                    variant="primary"
                    icon={<Plus size={18} />}
                    onClick={openCreateDrawer}
                >
                    Add product
                </Button>
            </div>

            <div className="products-metrics">
                <MetricCard
                    label="Total products"
                    value={products.length}
                    supportingText="Across your catalogue"
                    icon={<Package size={18} />}
                    variant="purple"
                />
                <MetricCard
                    label="Active products"
                    value={activeCount}
                    supportingText="Available to sell"
                    icon={<Check size={18} />}
                    variant="green"
                />
                <MetricCard
                    label="Out of stock"
                    value={outOfStockCount}
                    supportingText="Needs replenishment"
                    icon={<Archive size={18} />}
                    variant="orange"
                />
                <MetricCard
                    label="Inventory value"
                    value={currency(inventoryValue)}
                    supportingText="Based on tracked stock"
                    icon={<Tag size={18} />}
                    variant="blue"
                />
            </div>

            <section className="products-catalogue">
                <div className="products-catalogue-heading">
                    <div>
                        <h2>All products</h2>
                        <p>{products.length} products in your catalogue</p>
                    </div>

                    <div className="products-heading-controls">
                        <Button
                            type="button"
                            variant="secondary"
                            size="small"
                            className={`products-filter-button ${filtersOpen ? "products-filter-button-active" : ""}`}
                            icon={<SlidersHorizontal size={16} />}
                            onClick={() => {
                                setCategoryDraft(categoryFilter);
                                setInventoryDraft(inventoryFilter);
                                setFiltersOpen((open) => !open);
                            }}
                            aria-expanded={filtersOpen}
                            aria-controls="products-advanced-filters"
                        >
                            Filters
                            {activeAdvancedFilters > 0 && (
                                <span className="products-filter-count">
                                    {activeAdvancedFilters}
                                </span>
                            )}
                        </Button>
                    </div>
                </div>

                {filtersOpen && (
                    <div
                        className="products-advanced-filters"
                        id="products-advanced-filters"
                        aria-label="Advanced product filters"
                    >
                        <FormField label="Category">
                            <SelectField
                                value={categoryDraft}
                                onChange={(event) => setCategoryDraft(event.target.value)}
                            >
                                <option>All categories</option>
                                <option>Skincare</option>
                                <option>Makeup</option>
                                <option>Haircare</option>
                                <option>Supplements</option>
                                <option>Combos & Specials</option>
                                <option>Other</option>
                            </SelectField>
                        </FormField>

                        <FormField label="Inventory">
                            <SelectField
                                value={inventoryDraft}
                                onChange={(event) => setInventoryDraft(event.target.value)}
                            >
                                <option>All inventory</option>
                                <option>Tracked</option>
                                <option>Not tracked</option>
                                <option>Low stock</option>
                            </SelectField>
                        </FormField>

                        <div className="products-filter-panel-footer">
                            <span>
                                {activeAdvancedFilters === 0
                                    ? "No additional filters applied"
                                    : `${activeAdvancedFilters} additional ${activeAdvancedFilters === 1 ? "filter" : "filters"} applied`}
                            </span>
                            <div>
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="small"
                                    onClick={clearFilters}
                                    disabled={
                                        activeAdvancedFilters === 0 &&
                                        filter === "All products" &&
                                        !search.trim()
                                    }
                                >
                                    Clear all filters
                                </Button>
                                <Button
                                    type="button"
                                    variant="primary"
                                    size="small"
                                    onClick={() => {
                                        setCategoryFilter(categoryDraft);
                                        setInventoryFilter(inventoryDraft);
                                        setFiltersOpen(false);
                                    }}
                                >
                                    Apply filters
                                </Button>
                            </div>
                        </div>
                    </div>
                )}

                <DataTable
                    toolbar={
                        <>
                            <div className="ui-data-table-toolbar-filters products-tabs">
                                {["All products", "Active", "Draft", "Out of stock"].map((item) => {
                                    const count =
                                        item === "All products"
                                            ? products.length
                                            : products.filter((product) => product.status === item).length;

                                    return (
                                        <button
                                            type="button"
                                            key={item}
                                            className={
                                                filter === item
                                                    ? "products-tab products-tab-active"
                                                    : "products-tab"
                                            }
                                            aria-pressed={filter === item}
                                            onClick={() => setFilter(item)}
                                        >
                                            {item}
                                            <span>{count}</span>
                                        </button>
                                    );
                                })}
                            </div>

                            <div className="ui-data-table-toolbar-search">
                                <SearchField
                                    value={search}
                                    onChange={setSearch}
                                    placeholder="Search products or SKU..."
                                    aria-label="Search products or SKU"
                                    size="small"
                                />
                            </div>
                        </>
                    }
                    toolbarClassName="products-data-table-toolbar"
                    className="products-data-table"
                    wrapperClassName="products-data-table-wrap"
                    empty={filteredProducts.length === 0}
                    emptyState={(
                        <div className="products-empty-content">
                            <EmptyState
                                icon={<Package size={23} strokeWidth={1.8} />}
                                title="No products found"
                                description="Try another search or change your filters."
                            />
                            <Button
                                variant="ghost"
                                size="small"
                                onClick={() => {
                                    clearFilters();
                                }}
                            >
                                Clear filters
                            </Button>
                        </div>
                    )}
                    footer={(
                        <span>
                            Showing {filteredProducts.length} of {products.length} products
                        </span>
                    )}
                >
                    <thead>
                        <tr>
                            <th>PRODUCT</th>
                            <th>SKU</th>
                            <th>CATEGORY</th>
                            <th>PRICE</th>
                            <th>STOCK</th>
                            <th>STATUS</th>
                            <th aria-label="View product"></th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredProducts.map((product) => (
                            <tr
                                key={product.id}
                                tabIndex={0}
                                aria-label={`View ${product.name}`}
                                className="products-table-row"
                                onClick={() => setSelectedProduct(product)}
                                onKeyDown={(event) => {
                                    if (event.key === "Enter" || event.key === " ") {
                                        event.preventDefault();
                                        setSelectedProduct(product);
                                    }
                                }}
                            >
                                <td data-label="Product">
                                    <span className="products-product-cell">
                                        <span className="products-product-icon">
                                            <Package size={18} strokeWidth={1.8} />
                                        </span>
                                        <span className="products-product-copy">
                                            <strong>{product.name}</strong>
                                            <small>Added {product.createdAt}</small>
                                        </span>
                                    </span>
                                </td>
                                <td data-label="SKU">
                                    <span>{product.sku}</span>
                                </td>
                                <td data-label="Category">{product.category}</td>
                                <td data-label="Price"><strong>{currency(product.price)}</strong></td>
                                <td data-label="Stock">
                                    <StatusBadge
                                        label={product.trackStock ? `${product.stock} units` : "Not tracked"}
                                        variant="pill"
                                        tone={!product.trackStock ? "neutral" : product.stock === 0 ? "danger" : product.stock <= 5 ? "warning" : "success"}
                                    />
                                </td>
                                <td data-label="Status">
                                    <StatusBadge
                                        label={product.status}
                                        variant="pill"
                                        tone={product.status === "Active" ? "success" : product.status === "Draft" ? "neutral" : "danger"}
                                    />
                                </td>
                                <td data-label="View" className="products-view-cell">
                                    <ChevronRight size={18} strokeWidth={1.8} aria-hidden="true" />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </DataTable>
            </section>

            <SideDrawer
                open={Boolean(selectedProduct)}
                onClose={() => setSelectedProduct(null)}
                eyebrow="PRODUCT DETAILS"
                title="Product overview"
                footer={selectedProduct ? (
                    <>
                        <Button
                            variant="danger"
                            icon={<Trash2 size={16} />}
                            onClick={() => deleteProduct(selectedProduct)}
                        >
                            Delete
                        </Button>
                        <Button
                            variant="primary"
                            icon={<Edit3 size={16} />}
                            onClick={() => openEditDrawer(selectedProduct)}
                        >
                            Edit product
                        </Button>
                    </>
                ) : null}
            >
                {selectedProduct && (
                    <div className="products-detail-content">
                        <div className="products-detail-hero">
                            <div className="products-detail-image"><Package size={34} /></div>
                            <div>
                                <h3>{selectedProduct.name}</h3>
                                <span>{selectedProduct.sku}</span>
                            </div>
                        </div>

                        <div className="products-detail-status">
                            <StatusBadge
                                label={selectedProduct.status}
                                variant="pill"
                                tone={selectedProduct.status === "Active" ? "success" : selectedProduct.status === "Draft" ? "neutral" : "danger"}
                            />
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
                                    <Button
                                        key={status}
                                        size="small"
                                        variant={selectedProduct.status === status ? "primary" : "secondary"}
                                        onClick={() => changeStatus(selectedProduct, status)}
                                    >
                                        {status}
                                        {selectedProduct.status === status && <Check size={14} />}
                                    </Button>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </SideDrawer>

            <SideDrawer
                open={drawerOpen}
                onClose={closeDrawer}
                eyebrow="PRODUCT CATALOGUE"
                title={editingId === null ? "Add a product" : "Edit product"}
                description={editingId === null ? "Add something new to your catalogue." : "Update your product information."}
                footer={(
                    <>
                        <Button variant="secondary" onClick={closeDrawer}>
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            form="products-form"
                            variant="primary"
                            icon={<Check size={16} />}
                        >
                            {editingId === null ? "Save product" : "Save changes"}
                        </Button>
                    </>
                )}
            >
                <form id="products-form" className="products-form" onSubmit={saveProduct}>
                    <div className="products-form-section">
                        <h3>Product information</h3>
                        <FormField label="Product name *">

                            <input
                                value={form.name}
                                onChange={(event) => updateForm("name", event.target.value)}
                                placeholder="e.g. Radiance Renewal Serum"
                                required
                            />
                        </FormField>

                        <div className="products-form-row">
                            <FormField label="SKU *">

                                <input
                                    value={form.sku}
                                    onChange={(event) => updateForm("sku", event.target.value)}
                                    placeholder="GV-SER-001"
                                    required
                                />
                            </FormField>
                            <FormField label="Category">

                                <SelectField value={form.category} onChange={(event) => updateForm("category", event.target.value)}>
                                    <option>Skincare</option>
                                    <option>Makeup</option>
                                    <option>Haircare</option>
                                    <option>Supplements</option>
                                    <option>Combos & Specials</option>
                                    <option>Other</option>
                                </SelectField>
                            </FormField>
                        </div>

                        <FormField label="Description">

                            <textarea
                                value={form.description}
                                onChange={(event) => updateForm("description", event.target.value)}
                                placeholder="Tell customers a little about this product..."
                                rows={4}
                            />
                        </FormField>
                    </div>

                    <div className="products-form-section">
                        <h3>Pricing & inventory</h3>
                        <FormField label="Selling price (ZAR) *">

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
                        </FormField>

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
                            <FormField label="Available quantity">

                                <input
                                    type="number"
                                    min="0"
                                    step="1"
                                    value={form.stock}
                                    onChange={(event) => updateForm("stock", event.target.value)}
                                />
                            </FormField>
                        )}
                    </div>

                    <div className="products-form-section">
                        <h3>Product status</h3>
                        <FormField label="Visibility">

                            <SelectField
                                value={form.status}
                                onChange={(event) => updateForm("status", event.target.value as ProductStatus)}
                            >
                                <option value="Active">Active</option>
                                <option value="Draft">Draft</option>
                                <option value="Out of stock">Out of stock</option>
                            </SelectField>
                        </FormField>
                    </div>

                    {formError && <div className="products-form-error">{formError}</div>}
                </form>
            </SideDrawer>
        </div>
    );
}
