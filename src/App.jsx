import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Banknote,
  BarChart3,
  Bell,
  Check,
  CheckCircle2,
  ChefHat,
  ChevronRight,
  CircleDollarSign,
  ClipboardList,
  Clock,
  Copy,
  CreditCard,
  Download,
  Eye,
  Home,
  LayoutDashboard,
  LockKeyhole,
  LogOut,
  Menu,
  Minus,
  Package,
  Plus,
  Printer,
  QrCode,
  Receipt,
  RefreshCw,
  Search,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Smartphone,
  Trash2,
  TrendingUp,
  User,
  Users,
  Utensils,
  Wallet,
  X,
  XCircle
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import React, { useEffect, useMemo, useState } from "react";
import PaymentModal from "./components/PaymentModal.jsx";
// ============================================================
// CAMPUSBITE - SINGLE FILE DEMO APPLICATION
// React + Tailwind CSS + JavaScript
// ============================================================

const money = (n) => `₹${Number(n || 0).toFixed(2)}`;

const initialMenu = [
  {
    id: 1,
    name: "Classic Veg Burger",
    category: "Fast Food",
    price: 79,
    emoji: "🍔",
    desc: "Crispy patty, fresh lettuce and signature sauce",
    stock: 30,
    popular: true,
  },
  {
    id: 2,
    name: "Cheese Pizza",
    category: "Fast Food",
    price: 149,
    emoji: "🍕",
    desc: "Loaded cheese with Italian herbs",
    stock: 20,
    popular: true,
  },
  {
    id: 3,
    name: "Masala Dosa",
    category: "South Indian",
    price: 80,
    emoji: "🥞",
    desc: "Crispy dosa with potato masala",
    stock: 25,
    popular: true,
  },
  {
    id: 4,
    name: "Veg Sandwich",
    category: "Fast Food",
    price: 59,
    emoji: "🥪",
    desc: "Fresh vegetables and mint chutney",
    stock: 35,
  },
  {
    id: 5,
    name: "Cold Coffee",
    category: "Beverages",
    price: 69,
    emoji: "🥤",
    desc: "Chilled creamy coffee",
    stock: 40,
    popular: true,
  },
  {
    id: 6,
    name: "Paneer Roll",
    category: "Fast Food",
    price: 99,
    emoji: "🌯",
    desc: "Spicy paneer wrapped in a soft roll",
    stock: 18,
  },
  {
    id: 7,
    name: "Veg Thali",
    category: "Meals",
    price: 129,
    emoji: "🍱",
    desc: "Complete meal with dal, rice and sabzi",
    stock: 22,
  },
  {
    id: 8,
    name: "French Fries",
    category: "Snacks",
    price: 69,
    emoji: "🍟",
    desc: "Golden crispy salted fries",
    stock: 30,
  },
  {
    id: 9,
    name: "Chole Bhature",
    category: "Meals",
    price: 99,
    emoji: "🫓",
    desc: "Punjabi chole with fluffy bhature",
    stock: 15,
  },
  {
    id: 10,
    name: "Mango Shake",
    category: "Beverages",
    price: 79,
    emoji: "🥭",
    desc: "Fresh mango milkshake",
    stock: 20,
  },
  {
    id: 11,
    name: "Chocolate Brownie",
    category: "Desserts",
    price: 89,
    emoji: "🍫",
    desc: "Rich chocolate brownie",
    stock: 16,
  },
  {
    id: 12,
    name: "Veg Momos",
    category: "Snacks",
    price: 69,
    emoji: "🥟",
    desc: "Steamed momos with spicy chutney",
    stock: 25,
  },
  {
    id: 13,
    name: "Samosa",
    category: "Snacks",
    price: 25,
    emoji: "🥟",
    desc: "Crisp pastry filled with spiced potato",
    stock: 50,
  },
  {
    id: 14,
    name: "Idli Sambar",
    category: "South Indian",
    price: 60,
    emoji: "🫓",
    desc: "Steamed rice cakes with warm sambar",
    stock: 28,
  },
  {
    id: 15,
    name: "Masala Chai",
    category: "Beverages",
    price: 20,
    emoji: "☕",
    desc: "Freshly brewed Indian masala tea",
    stock: 60,
    popular: true,
  },
  {
    id: 16,
    name: "Lemon Mint Soda",
    category: "Beverages",
    price: 55,
    emoji: "🥤",
    desc: "Sparkling lemon soda with fresh mint",
    stock: 32,
  },
  {
    id: 17,
    name: "Dal Rice",
    category: "Meals",
    price: 110,
    emoji: "🍚",
    desc: "Comforting dal served with steamed rice",
    stock: 20,
  },
  {
    id: 18,
    name: "Aloo Paratha",
    category: "Meals",
    price: 75,
    emoji: "🫓",
    desc: "Stuffed wheat flatbread with curd",
    stock: 24,
  },
  {
    id: 19,
    name: "Gulab Jamun",
    category: "Desserts",
    price: 45,
    emoji: "🍡",
    desc: "Warm syrup-soaked milk dumplings",
    stock: 30,
  },
  {
    id: 20,
    name: "Ice Cream Sundae",
    category: "Desserts",
    price: 95,
    emoji: "🍨",
    desc: "Vanilla ice cream with chocolate sauce",
    stock: 18,
  },
  {
    id: 21,
    name: "Tandoori Paneer Wrap",
    category: "Fast Food",
    price: 119,
    emoji: "🌯",
    desc: "Smoky paneer, onions and mint sauce",
    stock: 14,
    recommended: true,
  },
  {
    id: 22,
    name: "Pav Bhaji",
    category: "Fast Food",
    price: 85,
    emoji: "🥘",
    desc: "Buttery pav with Mumbai-style bhaji",
    stock: 21,
    popular: true,
  },
];

const initialTables = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  name: `Table ${String(i + 1).padStart(2, "0")}`,
  seats: i < 4 ? 2 : i < 9 ? 4 : 6,
  occupied: false,
}));

const STAFF_DEMO_EMAIL = "campusbite.staff@gmail.com";
const STAFF_DEMO_PASSWORD = "Staff@123";

const initialUsers = [
  {
    id: 1,
    name: "Campus Admin",
    email: STAFF_DEMO_EMAIL,
    password: STAFF_DEMO_PASSWORD,
    role: "staff",
    phone: "9876543210",
  },
  {
    id: 2,
    name: "Shashi Kumar",
    email: "student@campusbite.local",
    password: "Student@123",
    role: "student",
    phone: "9876543210",
  },
];

const initialOrders = [
  {
    id: "CB-001",
    token: "CB-001",
    customer: "Rahul Kumar",
    userId: 2,
    table: "Table 01",
    items: [
      { id: 1, name: "Classic Veg Burger", emoji: "🍔", price: 79, qty: 2 },
    ],
    subtotal: 158,
    tax: 7.9,
    total: 165.9,
    payment: "Paid",
    paymentMethod: "UPI",
    status: "Ready for Pickup",
    date: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    id: "CB-002",
    token: "CB-002",
    customer: "Priya Singh",
    userId: 2,
    table: "Table 03",
    items: [{ id: 2, name: "Cheese Pizza", emoji: "🍕", price: 149, qty: 1 }],
    subtotal: 149,
    tax: 7.45,
    total: 156.45,
    payment: "Pending",
    paymentMethod: "Cash",
    status: "Pending",
    date: new Date().toISOString(),
  },
];

const demoCustomers = [
  "Aarav Sharma",
  "Diya Patel",
  "Rohan Verma",
  "Ananya Gupta",
  "Kabir Singh",
  "Meera Nair",
  "Arjun Das",
  "Saanvi Iyer",
  "Vivaan Rao",
  "Ishita Mehta",
];

const demoStatuses = [
  "Collected",
  "Ready for Pickup",
  "Preparing",
  "Confirmed",
  "Pending",
  "Cancelled",
];

for (let i = 3; i <= 15; i += 1) {
  const menuIndex = (i * 5) % initialMenu.length;
  const menuItem = initialMenu[menuIndex];
  const qty = (i % 3) + 1;
  const subtotal = menuItem.price * qty;
  const tax = subtotal * 0.05;
  const status = demoStatuses[i % demoStatuses.length];
  const payment =
    status === "Cancelled"
      ? i % 2
        ? "Refunded"
        : "Pending"
      : status === "Pending"
        ? "Pending"
        : "Paid";
  initialOrders.push({
    id: `CB-${String(i).padStart(3, "0")}`,
    token: `CB-${String(i).padStart(3, "0")}`,
    customer: demoCustomers[i % demoCustomers.length],
    userId: i % 4 === 0 ? 2 : 100 + i,
    table: `Table ${String((i % 12) + 1).padStart(2, "0")}`,
    items: [
      {
        id: menuItem.id,
        name: menuItem.name,
        emoji: menuItem.emoji,
        price: menuItem.price,
        qty,
      },
    ],
    subtotal,
    tax,
    total: subtotal + tax,
    payment,
    paymentMethod: i % 3 === 0 ? "Cash" : i % 3 === 1 ? "UPI" : "Card",
    status,
    date: new Date(Date.now() - i * 2.4 * 60 * 60 * 1000).toISOString(),
  });
}

function getStored(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

// Never trust persisted collection data: older or malformed localStorage
// values may be objects/strings instead of arrays.
function getStoredArray(key, fallback) {
  const value = getStored(key, fallback);
  return Array.isArray(value) ? value : fallback;
}

function App() {
  // ----------------------------------------------------------
  // GLOBAL STATE
  // ----------------------------------------------------------

  const [menuItems, setMenuItems] = useState(() =>
    getStoredArray("cb_menu", initialMenu),
  );
  const [users, setUsers] = useState(() =>
    getStoredArray("cb_users", initialUsers),
  );
  const [orders, setOrders] = useState(() =>
    getStoredArray("cb_orders", initialOrders),
  );
  const [tables, setTables] = useState(() =>
    getStoredArray("cb_tables", initialTables),
  );
  const [cart, setCart] = useState(() => getStoredArray("cb_cart", []));
  const safeCart = Array.isArray(cart) ? cart : [];
  const [currentUser, setCurrentUser] = useState(() =>
    getStored("cb_session", null),
  );
  const [page, setPage] = useState("dashboard");
  const [role, setRole] = useState("student");
  const [staffLoginOpen, setStaffLoginOpen] = useState(false);
  const [staffLoginError, setStaffLoginError] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedTable, setSelectedTable] = useState("Table 01");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showPayment, setShowPayment] = useState(false);
  const [authMode, setAuthMode] = useState("login");
  const [authForm, setAuthForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
  });
  const [billingMethod, setBillingMethod] = useState("Cash");
  const [tokenInput, setTokenInput] = useState("");
  const [inventoryEdit, setInventoryEdit] = useState(null);
  const [dateFilter, setDateFilter] = useState("All");
  const [theme, setTheme] = useState(() => getStored("cb_theme", "light"));
  const [showPassword, setShowPassword] = useState(false);
  const [rememberSession, setRememberSession] = useState(true);
  const [authLoading, setAuthLoading] = useState(false);
  const [menuSort, setMenuSort] = useState("popular");
  const [selectedFood, setSelectedFood] = useState(null);
  const [inventorySearch, setInventorySearch] = useState("");
  const [inventoryCategory, setInventoryCategory] = useState("All");
  const [showInventoryForm, setShowInventoryForm] = useState(false);
  const [inventoryForm, setInventoryForm] = useState({
    name: "",
    category: "Snacks",
    price: "",
    stock: "",
    emoji: "🍽️",
  });
  const [confirmAction, setConfirmAction] = useState(null);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [selectedTableQr, setSelectedTableQr] = useState(null);

  // ----------------------------------------------------------
  // PERSISTENCE
  // ----------------------------------------------------------

  useEffect(
    () => localStorage.setItem("cb_menu", JSON.stringify(menuItems)),
    [menuItems],
  );
  useEffect(
    () => localStorage.setItem("cb_users", JSON.stringify(users)),
    [users],
  );
  useEffect(
    () => localStorage.setItem("cb_orders", JSON.stringify(orders)),
    [orders],
  );
  useEffect(
    () => localStorage.setItem("cb_tables", JSON.stringify(tables)),
    [tables],
  );
  useEffect(() => {
    localStorage.setItem(
      "cb_cart",
      JSON.stringify(Array.isArray(cart) ? cart : []),
    );
  }, [cart]);
  useEffect(
    () => localStorage.setItem("cb_session", JSON.stringify(currentUser)),
    [currentUser],
  );
  useEffect(() => {
    localStorage.setItem("cb_theme", JSON.stringify(theme));
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  const notify = (message, type = "success") => setToast({ message, type });

  // ----------------------------------------------------------
  // AUTHENTICATION
  // ----------------------------------------------------------

  const login = (e) => {
    e.preventDefault();
    setAuthLoading(true);
    const user = users.find(
      (u) =>
        u.email.toLowerCase() === authForm.email.toLowerCase() &&
        u.password === authForm.password,
    );

    setTimeout(() => {
      setAuthLoading(false);
      if (!user) {
        notify("Invalid email or password", "error");
        return;
      }
      setCurrentUser(user);
      setRole(user.role);
      setPage("dashboard");
      notify(`Welcome back, ${user.name}!`);
    }, 650);
  };

  const staffDemoLogin = (e) => {
    e.preventDefault();
    setAuthLoading(true);
    setStaffLoginError("");

    setTimeout(() => {
      setAuthLoading(false);
      if (
        authForm.email.trim().toLowerCase() !== STAFF_DEMO_EMAIL ||
        authForm.password !== STAFF_DEMO_PASSWORD
      ) {
        setStaffLoginError("Invalid staff email or password.");
        return;
      }

      const staffUser =
        users.find((user) => user.role === "staff") || initialUsers[0];
      setCurrentUser({
        ...staffUser,
        email: STAFF_DEMO_EMAIL,
        password: STAFF_DEMO_PASSWORD,
        role: "staff",
      });
      setRole("staff");
      setPage("dashboard");
      setStaffLoginOpen(false);
      setAuthForm({ name: "", email: "", password: "", phone: "" });
      notify(`Welcome back, ${staffUser.name}!`);
    }, 650);
  };

  const register = (e) => {
    e.preventDefault();

    if (
      users.some((u) => u.email.toLowerCase() === authForm.email.toLowerCase())
    ) {
      notify("Email already registered", "error");
      return;
    }

    const user = {
      id: Date.now(),
      ...authForm,
      role: "student",
    };

    setUsers((prev) => [...prev, user]);
    setCurrentUser(user);
    setRole("student");
    setPage("dashboard");
    notify("Account created successfully!");
  };

  const logout = () => {
    setCurrentUser(null);
    setCart([]);
    setPage("dashboard");
    setAuthMode("login");
    notify("Logged out successfully");
  };

  const resetDemoData = () => {
    localStorage.removeItem("cb_menu");
    localStorage.removeItem("cb_users");
    localStorage.removeItem("cb_orders");
    localStorage.removeItem("cb_tables");
    localStorage.removeItem("cb_cart");
    setMenuItems(initialMenu);
    setUsers(initialUsers);
    setOrders(initialOrders);
    setTables(initialTables);
    setCart([]);
    setConfirmAction(null);
    notify("Demo data reset successfully");
  };

  // ----------------------------------------------------------
  // CART
  // ----------------------------------------------------------

  const addToCart = (item) => {
    if (item.stock <= 0) {
      notify("This item is currently out of stock", "error");
      return;
    }

    setCart((prev) => {
      const currentCart = Array.isArray(prev) ? prev : [];
      const existing = currentCart.find((x) => x.id === item.id);
      if (existing) {
        if (existing.qty >= item.stock) {
          notify("Maximum available stock reached", "error");
          return currentCart;
        }
        return currentCart.map((x) =>
          x.id === item.id ? { ...x, qty: x.qty + 1 } : x,
        );
      }
      return [...currentCart, { ...item, qty: 1 }];
    });
    notify(`${item.name} added to cart`);
  };

  const updateQty = (id, change) => {
    setCart((prev) =>
      (Array.isArray(prev) ? prev : [])
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + change } : item,
        )
        .filter((item) => item.qty > 0),
    );
  };

  const removeFromCart = (id) => {
    setCart((prev) =>
      (Array.isArray(prev) ? prev : []).filter((item) => item.id !== id),
    );
  };

  const subtotal = safeCart.reduce(
    (sum, item) => sum + Number(item?.price || 0) * Number(item?.qty || 0),
    0,
  );
  const tax = subtotal * 0.05;
  const total = subtotal + tax;

  // ----------------------------------------------------------
  // ORDERS
  // ----------------------------------------------------------

  const placeOrder = () => {
    if (!safeCart.length) {
      notify("Your cart is empty", "error");
      return;
    }

    const unavailable = safeCart.find((item) => {
      const actual = menuItems.find((m) => m.id === item.id);
      return !actual || actual.stock < item.qty;
    });

    if (unavailable) {
      notify(`${unavailable.name} has insufficient stock`, "error");
      return;
    }

    setShowPayment(true);
  };

  const processPayment = ({ paymentMethod: selectedMethod = "UPI" } = {}) => {
    const orderNumber = `CB-${String(
      Math.max(0, ...orders.map((o) => Number(o.id.split("-")[1]) || 0)) + 1,
    ).padStart(3, "0")}`;

    const newOrder = {
      id: orderNumber,
      token: orderNumber,
      customer: currentUser.name,
      userId: currentUser.id,
      table: selectedTable,
      items: safeCart.map(({ id, name, emoji, price, qty }) => ({
        id,
        name,
        emoji,
        price,
        qty,
      })),
      subtotal,
      tax,
      total,
      payment: selectedMethod === "Cash" ? "Pending" : "Paid",
      paymentMethod: selectedMethod,
      status: selectedMethod === "Cash" ? "Pending" : "Confirmed",
      date: new Date().toISOString(),
    };

    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    setSelectedOrder(newOrder);

    if (selectedMethod !== "Cash") {
      notify(`Payment successful! Token: ${orderNumber}`);
    } else {
      notify(`Order placed! Pay at the billing counter. ${orderNumber}`);
    }

    return { success: true, orderId: orderNumber };
  };

  const updateOrder = (id, updates) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, ...updates } : o)),
    );
    setSelectedOrder((prev) =>
      prev?.id === id ? { ...prev, ...updates } : prev,
    );
  };

  const acceptBilling = (order) => {
    if (order.payment === "Paid") {
      notify("Payment already verified");
      return;
    }

    const shortage = order.items.find((item) => {
      const current = menuItems.find((m) => m.id === item.id);
      return !current || current.stock < item.qty;
    });

    if (shortage) {
      notify(`Insufficient stock: ${shortage.name}`, "error");
      return;
    }

    // Stock is deducted only after billing confirmation.
    setMenuItems((prev) =>
      prev.map((m) => {
        const item = order.items.find((i) => i.id === m.id);
        return item ? { ...m, stock: m.stock - item.qty } : m;
      }),
    );

    updateOrder(order.id, {
      payment: "Paid",
      paymentMethod: billingMethod,
      status: "Confirmed",
      paidAt: new Date().toISOString(),
    });

    notify(`Payment verified. Token ${order.token} generated.`);
  };

  const rejectOrder = (order) => {
    updateOrder(order.id, { status: "Cancelled", payment: order.payment });
    notify("Order rejected");
  };

  const startPreparing = (order) => {
    if (order.payment !== "Paid") {
      notify("Please verify payment first", "error");
      return;
    }
    updateOrder(order.id, { status: "Preparing" });
    notify(`${order.token} is now being prepared`);
  };

  const markReady = (order) => {
    updateOrder(order.id, { status: "Ready for Pickup" });
    notify(`${order.token} is ready for pickup`);
  };

  const collectOrder = () => {
    const order = orders.find(
      (o) => o.token.toUpperCase() === tokenInput.trim().toUpperCase(),
    );

    if (!order) {
      notify("Invalid token", "error");
      return;
    }
    if (order.status !== "Ready for Pickup") {
      notify("Order is not ready for pickup", "error");
      return;
    }

    updateOrder(order.id, { status: "Collected" });
    setTokenInput("");
    notify(`${order.token} successfully collected!`);
  };

  const cancelStudentOrder = (order) => {
    if (order.payment === "Paid" || order.status !== "Pending") {
      notify("Only unpaid pending orders can be cancelled", "error");
      return;
    }
    updateOrder(order.id, { status: "Cancelled" });
    notify("Order cancelled");
  };

  const refundOrder = (order) => {
    if (order.payment !== "Paid" || order.status !== "Confirmed") {
      notify("Only paid orders awaiting preparation can be refunded", "error");
      return;
    }

    // Demo refund record only. No real bank transaction.
    setMenuItems((prev) =>
      prev.map((m) => {
        const item = order.items.find((i) => i.id === m.id);
        return item ? { ...m, stock: m.stock + item.qty } : m;
      }),
    );

    updateOrder(order.id, {
      payment: "Refunded",
      status: "Cancelled",
      refundedAt: new Date().toISOString(),
    });
    notify("Demo refund recorded and stock restored");
  };

  // ----------------------------------------------------------
  // COMPUTED DATA
  // ----------------------------------------------------------

  const myOrders = orders.filter((o) =>
    role === "staff" ? true : o.userId === currentUser?.id,
  );

  const filteredMenu = useMemo(() => {
    const filtered = menuItems.filter((item) => {
      const matchesCategory = category === "All" || item.category === category;
      const matchesSearch = item.name
        .toLowerCase()
        .includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
    return [...filtered].sort((a, b) => {
      if (menuSort === "price-low") return a.price - b.price;
      if (menuSort === "price-high") return b.price - a.price;
      if (menuSort === "popular")
        return (
          Number(b.popular || b.recommended) -
          Number(a.popular || a.recommended)
        );
      return a.name.localeCompare(b.name);
    });
  }, [menuItems, category, search, menuSort]);

  const revenue = orders
    .filter((o) => o.payment === "Paid")
    .reduce((sum, o) => sum + o.total, 0);

  const paidOrders = orders.filter((o) => o.payment === "Paid").length;
  const pendingOrders = orders.filter((o) => o.payment === "Pending").length;
  const activeOrders = orders.filter((o) =>
    ["Pending", "Confirmed", "Preparing", "Ready for Pickup"].includes(
      o.status,
    ),
  ).length;

  const categories = ["All", ...new Set(menuItems.map((m) => m.category))];

  const navStudent = [
    { name: "Overview", page: "dashboard", icon: LayoutDashboard },
    { name: "Explore Menu", page: "menu", icon: Utensils },
    {
      name: "My Cart",
      page: "cart",
      icon: ShoppingCart,
      count: safeCart.reduce((s, i) => s + i.qty, 0),
    },
    { name: "My Orders", page: "orders", icon: ClipboardList },
    { name: "My Profile", page: "profile", icon: User },
  ];

  const navStaff = [
    { name: "Overview", page: "dashboard", icon: LayoutDashboard },
    { name: "Billing Counter", page: "billing", icon: CreditCard },
    { name: "Preparation", page: "preparation", icon: ChefHat },
    { name: "Inventory", page: "inventory", icon: Package },
    { name: "Analytics", page: "analytics", icon: BarChart3 },
    { name: "Tables & QR", page: "tables", icon: QrCode },
    { name: "All Orders", page: "orders", icon: ClipboardList },
  ];

  // ----------------------------------------------------------
  // SMALL REUSABLE COMPONENTS
  // ----------------------------------------------------------

  const Status = ({ status }) => {
    const styles = {
      Pending: "bg-amber-50 text-amber-700 border-amber-200",
      Confirmed: "bg-blue-50 text-blue-700 border-blue-200",
      Preparing: "bg-violet-50 text-violet-700 border-violet-200",
      "Ready for Pickup": "bg-emerald-50 text-emerald-700 border-emerald-200",
      Collected: "bg-green-50 text-green-700 border-green-200",
      Cancelled: "bg-red-50 text-red-700 border-red-200",
    };
    return (
      <span
        className={`inline-flex px-3 py-1 rounded-full border text-xs font-semibold ${styles[status] || "bg-gray-100 text-gray-600"}`}
      >
        {status}
      </span>
    );
  };

  const PaymentStatus = ({ status }) => (
    <span
      className={`text-xs font-bold ${status === "Paid" ? "text-emerald-600" : status === "Refunded" ? "text-violet-600" : status === "Failed" ? "text-red-600" : "text-amber-600"}`}
    >
      {status === "Paid" ? "● " : "● "}
      {status}
    </span>
  );

  const StatCard = ({
    title,
    value,
    icon,
    trend,
    color = "orange",
    subtitle,
  }) => {
    const colors = {
      orange: "bg-orange-50 text-orange-600",
      blue: "bg-blue-50 text-blue-600",
      green: "bg-emerald-50 text-emerald-600",
      purple: "bg-violet-50 text-violet-600",
    };
    return (
      <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition">
        <div className="flex items-center justify-between">
          <div
            className={`w-11 h-11 rounded-xl flex items-center justify-center ${colors[color]}`}
          >
            {React.createElement(icon, { size: 21 })}
          </div>
          {trend && (
            <span className="text-xs text-emerald-600 font-semibold">
              {trend}
            </span>
          )}
        </div>
        <p className="text-sm text-gray-500 mt-4">{title}</p>
        <h3 className="text-2xl font-bold text-gray-900 mt-1">{value}</h3>
        {subtitle && <p className="text-xs text-gray-400 mt-1">{subtitle}</p>}
      </div>
    );
  };

  const SectionTitle = ({ title, description, action }) => (
    <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
        {description && (
          <p className="text-sm text-gray-500 mt-1">{description}</p>
        )}
      </div>
      {action}
    </div>
  );

  const Empty = ({ title, desc, icon = ShoppingBag }) => (
    <div className="bg-white border border-dashed border-gray-200 rounded-2xl py-16 text-center">
      <div className="w-16 h-16 rounded-2xl bg-orange-50 text-orange-500 mx-auto flex items-center justify-center">
        {React.createElement(icon, { size: 28 })}
      </div>
      <h3 className="font-bold text-gray-800 mt-4">{title}</h3>
      <p className="text-sm text-gray-400 mt-1">{desc}</p>
    </div>
  );

  // ----------------------------------------------------------
  // AUTH SCREEN
  // ----------------------------------------------------------

  if (staffLoginOpen) {
    return (
      <div className="min-h-screen bg-[#fffaf5] flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-orange-100 p-8 md:p-10">
          <div className="w-14 h-14 rounded-2xl bg-orange-500 text-white flex items-center justify-center">
            <Utensils size={26} />
          </div>
          <p className="text-orange-600 text-sm font-bold uppercase tracking-wider mt-7">
            CampusBite staff
          </p>
          <h1 className="text-3xl font-black text-gray-900 mt-2">
            Staff sign in
          </h1>
          <p className="text-gray-500 text-sm mt-2">
            Sign in with the staff demo account to open the staff dashboard.
          </p>

          <form onSubmit={staffDemoLogin} className="space-y-4 mt-7">
            <label className="block text-sm font-semibold text-gray-700">
              Gmail address
            </label>
            <input
              required
              type="email"
              value={authForm.email}
              onChange={(e) => {
                setAuthForm({ ...authForm, email: e.target.value });
                setStaffLoginError("");
              }}
              placeholder="campusbite.staff@gmail.com"
              className="w-full p-3.5 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-orange-400"
            />
            <label className="block text-sm font-semibold text-gray-700">
              Password
            </label>
            <input
              required
              type="password"
              value={authForm.password}
              onChange={(e) => {
                setAuthForm({ ...authForm, password: e.target.value });
                setStaffLoginError("");
              }}
              placeholder="Enter staff password"
              className="w-full p-3.5 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-orange-400"
            />
            {staffLoginError && (
              <p role="alert" className="text-sm font-medium text-red-600">
                {staffLoginError}
              </p>
            )}
            <button
              disabled={authLoading}
              className="w-full py-3.5 rounded-xl bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white font-bold shadow-lg shadow-orange-200 transition flex items-center justify-center gap-2"
            >
              {authLoading ? (
                <>
                  <RefreshCw size={18} className="animate-spin" /> Signing in...
                </>
              ) : (
                <>
                  Sign in to staff dashboard <ChevronRight size={18} />
                </>
              )}
            </button>
          </form>

          <button
            type="button"
            onClick={() => {
              setStaffLoginOpen(false);
              setStaffLoginError("");
              setAuthForm({ name: "", email: "", password: "", phone: "" });
            }}
            className="w-full mt-5 py-3 rounded-xl text-sm font-bold text-gray-600 hover:bg-gray-50"
          >
            Back to student dashboard
          </button>
        </div>
      </div>
    );
  }

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-[#fffaf5] flex items-center justify-center p-4">
        <div className="w-full max-w-5xl bg-white rounded-3xl overflow-hidden shadow-2xl grid md:grid-cols-2 border border-orange-100">
          <div className="bg-gradient-to-br from-orange-500 via-orange-600 to-red-500 p-10 md:p-14 text-white flex flex-col justify-between min-h-[550px]">
            <div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center">
                  <Utensils size={26} />
                </div>
                <span className="text-2xl font-black tracking-tight">
                  CampusBite
                </span>
              </div>
              <div className="mt-20">
                <span className="text-orange-100 text-sm font-semibold uppercase tracking-widest">
                  Campus food, simplified
                </span>
                <h1 className="text-4xl md:text-5xl font-black leading-tight mt-4">
                  Good food.
                  <br />
                  Great campus
                  <br />
                  moments.
                </h1>
                <p className="text-orange-100 mt-5 leading-relaxed">
                  Skip the queue. Order your favourites. Track every bite in
                  real time.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 mt-12">
              {[
                ["12+", "Tables"],
                ["24/7", "Ordering"],
                ["Fast", "Pickup"],
              ].map(([v, l]) => (
                <div key={l} className="bg-white/10 rounded-xl p-3">
                  <div className="font-black text-xl">{v}</div>
                  <div className="text-xs text-orange-100">{l}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-8 md:p-14 flex flex-col justify-center">
            <div className="mb-8">
              <p className="text-orange-600 text-sm font-bold uppercase tracking-wider">
                {authMode === "login" ? "Welcome back" : "Join CampusBite"}
              </p>
              <h2 className="text-3xl font-black text-gray-900 mt-2">
                {authMode === "login"
                  ? "Sign in to your account"
                  : "Create your account"}
              </h2>
              <p className="text-gray-500 text-sm mt-2">
                {authMode === "login"
                  ? "Enter your details to continue."
                  : "Get started with your campus food experience."}
              </p>
            </div>

            <form
              onSubmit={authMode === "login" ? login : register}
              className="space-y-4"
            >
              {authMode === "register" && (
                <>
                  <label className="block text-sm font-semibold text-gray-700">
                    Full name
                  </label>
                  <input
                    required
                    value={authForm.name}
                    onChange={(e) =>
                      setAuthForm({ ...authForm, name: e.target.value })
                    }
                    placeholder="Your name"
                    className="w-full p-3.5 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-orange-400"
                  />
                  <label className="block text-sm font-semibold text-gray-700">
                    Phone number
                  </label>
                  <input
                    required
                    value={authForm.phone}
                    onChange={(e) =>
                      setAuthForm({ ...authForm, phone: e.target.value })
                    }
                    placeholder="Mobile number"
                    className="w-full p-3.5 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-orange-400"
                  />
                </>
              )}

              <label className="block text-sm font-semibold text-gray-700">
                Email address
              </label>
              <input
                required
                type="email"
                value={authForm.email}
                onChange={(e) =>
                  setAuthForm({ ...authForm, email: e.target.value })
                }
                placeholder="you@rahul.com"
                className="w-full p-3.5 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-orange-400"
              />

              <label className="block text-sm font-semibold text-gray-700">
                Password
              </label>
              <input
                required
                type={showPassword ? "text" : "password"}
                value={authForm.password}
                onChange={(e) =>
                  setAuthForm({ ...authForm, password: e.target.value })
                }
                placeholder="Enter password"
                className="w-full p-3.5 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-orange-400"
              />
              {authMode === "login" && (
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 text-sm text-gray-600">
                    <input
                      type="checkbox"
                      checked={rememberSession}
                      onChange={(e) => setRememberSession(e.target.checked)}
                    />
                    Remember demo session
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowPassword((value) => !value)}
                    className="text-sm font-bold text-orange-600"
                  >
                    {showPassword ? "Hide" : "Show"} password
                  </button>
                </div>
              )}

              <button
                disabled={authLoading}
                className="w-full py-3.5 rounded-xl bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white font-bold shadow-lg shadow-orange-200 transition flex items-center justify-center gap-2"
              >
                {authLoading ? (
                  <>
                    <RefreshCw size={18} className="animate-spin" /> Signing
                    in...
                  </>
                ) : (
                  <>
                    {authMode === "login" ? "Sign In" : "Create Account"}{" "}
                    <ChevronRight size={18} />
                  </>
                )}
              </button>
            </form>

            <div className="text-center text-sm text-gray-500 mt-6">
              {authMode === "login"
                ? "Don't have an account?"
                : "Already have an account?"}
              <button
                onClick={() =>
                  setAuthMode(authMode === "login" ? "register" : "login")
                }
                className="text-orange-600 font-bold ml-2"
              >
                {authMode === "login" ? "Create account" : "Sign in"}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ----------------------------------------------------------
  // STUDENT DASHBOARD
  // ----------------------------------------------------------

  const StudentDashboard = () => (
    <>
      <div className="rounded-3xl bg-gradient-to-r from-orange-500 to-red-500 p-7 md:p-10 text-white relative overflow-hidden">
        <div className="relative z-10 max-w-xl">
          <span className="text-orange-100 text-sm font-semibold">
            YOUR CAMPUS, YOUR FOOD
          </span>
          <h2 className="text-3xl md:text-4xl font-black mt-3 leading-tight">
            Hungry, {currentUser.name.split(" ")[0]}?
            <br />
            Let's fix that.
          </h2>
          <p className="text-orange-100 mt-3 text-sm md:text-base">
            Delicious food is just a few clicks away. Order now and skip the
            queue!
          </p>
          <button
            onClick={() => setPage("menu")}
            className="mt-6 bg-white text-orange-600 px-6 py-3 rounded-xl font-bold hover:bg-orange-50 transition flex items-center gap-2"
          >
            Explore Menu <ArrowUpRight size={18} />
          </button>
        </div>
        <div className="absolute right-4 bottom-[-20px] text-[150px] md:text-[210px] opacity-20">
          🍔
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        <StatCard
          title="My Orders"
          value={myOrders.length}
          icon={ShoppingBag}
          color="orange"
        />
        <StatCard
          title="Active Orders"
          value={
            myOrders.filter(
              (o) => !["Collected", "Cancelled"].includes(o.status),
            ).length
          }
          icon={Clock}
          color="blue"
        />
        <StatCard
          title="Total Spent"
          value={money(
            myOrders
              .filter((o) => o.payment === "Paid")
              .reduce((s, o) => s + o.total, 0),
          )}
          icon={Wallet}
          color="green"
        />
        <StatCard
          title="Available Items"
          value={menuItems.filter((m) => m.stock > 0).length}
          icon={Utensils}
          color="purple"
        />
      </div>

      <div className="mt-9">
        <SectionTitle
          title="Popular right now"
          description="Student favourites, picked for you."
          action={
            <button
              onClick={() => setPage("menu")}
              className="text-orange-600 text-sm font-bold"
            >
              View all <ChevronRight size={15} className="inline" />
            </button>
          }
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {menuItems
            .filter((m) => m.popular)
            .slice(0, 4)
            .map((item) => (
              <FoodCard key={item.id} item={item} />
            ))}
        </div>
      </div>

      <div className="mt-9">
        <SectionTitle
          title="Recent orders"
          description="Keep track of your latest orders."
          action={
            <button
              onClick={() => setPage("orders")}
              className="text-orange-600 text-sm font-bold"
            >
              All orders →
            </button>
          }
        />
        <OrderList orders={myOrders.slice(0, 3)} />
      </div>
    </>
  );

  // ----------------------------------------------------------
  // FOOD CARD
  // ----------------------------------------------------------

  const FoodCard = ({ item }) => (
    <div
      onClick={() => setSelectedFood(item)}
      className="bg-white rounded-2xl border border-gray-100 p-4 hover:shadow-lg hover:-translate-y-1 transition duration-300 cursor-pointer"
    >
      <div className="h-36 rounded-xl bg-gradient-to-br from-orange-50 to-amber-100 flex items-center justify-center relative">
        <span className="text-7xl">{item.emoji}</span>
        {item.popular && (
          <span className="absolute top-3 left-3 text-[10px] font-bold bg-white text-orange-600 px-2 py-1 rounded-full">
            POPULAR
          </span>
        )}
        {item.recommended && !item.popular && (
          <span className="absolute top-3 left-3 text-[10px] font-bold bg-violet-600 text-white px-2 py-1 rounded-full">
            RECOMMENDED
          </span>
        )}
        {item.stock <= 0 && (
          <span className="absolute inset-0 bg-black/40 rounded-xl flex items-center justify-center text-white font-bold">
            Sold out
          </span>
        )}
      </div>
      <div className="mt-4">
        <p className="text-xs text-orange-600 font-semibold">{item.category}</p>
        <h3 className="font-bold text-gray-900 mt-1">{item.name}</h3>
        <p className="text-xs text-gray-400 mt-1 line-clamp-2">{item.desc}</p>
        <div className="flex items-center justify-between mt-4">
          <span className="font-black text-lg">{money(item.price)}</span>
          <button
            disabled={item.stock <= 0}
            onClick={(event) => {
              event.stopPropagation();
              addToCart(item);
            }}
            className="w-10 h-10 rounded-xl bg-orange-500 hover:bg-orange-600 disabled:bg-gray-300 text-white flex items-center justify-center transition"
          >
            <Plus size={19} />
          </button>
        </div>
        <p className="text-[11px] text-gray-400 mt-2">{item.stock} available</p>
      </div>
    </div>
  );

  // ----------------------------------------------------------
  // ORDER LIST
  // ----------------------------------------------------------

  const OrderList = ({ orders: list }) => (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
      {!list.length ? (
        <Empty title="No orders yet" desc="Your orders will appear here." />
      ) : (
        list.map((order) => (
          <div
            key={order.id}
            className="p-4 md:p-5 border-b last:border-0 border-gray-100 flex flex-wrap gap-3 items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 bg-orange-50 rounded-xl flex items-center justify-center text-xl">
                🍱
              </div>
              <div>
                <p className="font-bold text-gray-900">{order.id}</p>
                <p className="text-xs text-gray-400">
                  {new Date(order.date).toLocaleString()}
                </p>
                {role === "staff" && (
                  <p className="text-xs text-gray-500">
                    {order.customer} · {order.table}
                  </p>
                )}
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <div className="text-right">
                <p className="font-bold">{money(order.total)}</p>
                <PaymentStatus status={order.payment} />
              </div>
              <Status status={order.status} />
              <button
                onClick={() => {
                  setSelectedOrder(order);
                  setPage("orders");
                }}
                className="p-2 rounded-lg bg-gray-50 hover:bg-orange-50 text-gray-600"
              >
                <Eye size={17} />
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );

  // ----------------------------------------------------------
  // MENU PAGE
  // ----------------------------------------------------------

  const MenuPage = () => (
    <>
      <SectionTitle
        title="Explore our menu"
        description="Freshly prepared favourites from your campus canteen."
        action={
          <span className="text-sm text-gray-500">
            {menuItems.length} items
          </span>
        }
      />
      <div className="flex flex-col md:flex-row gap-3 mb-6">
        <div className="flex-1 relative">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            size={18}
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search your favourite food..."
            className="w-full pl-11 pr-4 py-3 bg-white border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-orange-300"
          />
        </div>
        <select
          aria-label="Sort menu"
          value={menuSort}
          onChange={(e) => setMenuSort(e.target.value)}
          className="bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm font-semibold outline-none"
        >
          <option value="popular">Popular first</option>
          <option value="price-low">Price: low to high</option>
          <option value="price-high">Price: high to low</option>
          <option value="name">Name: A to Z</option>
        </select>
        <button
          onClick={() => setPage("cart")}
          className="bg-orange-500 text-white rounded-xl px-5 py-3 font-bold flex items-center justify-center gap-2"
        >
          <ShoppingCart size={18} /> Cart (
          {safeCart.reduce((s, i) => s + i.qty, 0)})
        </button>
      </div>
      <div className="flex gap-2 overflow-x-auto pb-4">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition ${category === c ? "bg-orange-500 text-white shadow-lg shadow-orange-200" : "bg-white text-gray-600 border border-gray-200 hover:border-orange-300"}`}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {filteredMenu.map((item) => (
          <FoodCard key={item.id} item={item} />
        ))}
      </div>
      {!filteredMenu.length && (
        <Empty title="No food found" desc="Try another search or category." />
      )}
    </>
  );

  // ----------------------------------------------------------
  // CART PAGE
  // ----------------------------------------------------------

  const CartPage = () => (
    <>
      <SectionTitle
        title="Your cart"
        description="Review your items before placing the order."
      />
      {!safeCart.length ? (
        <Empty
          title="Your cart is empty"
          desc="Explore the menu and add something delicious."
          icon={ShoppingCart}
        />
      ) : (
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 overflow-hidden">
            {safeCart.map((item) => (
              <div
                key={item.id}
                className="p-5 flex items-center gap-4 border-b last:border-0"
              >
                <div className="w-16 h-16 rounded-xl bg-orange-50 flex items-center justify-center text-3xl">
                  {item.emoji}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-gray-900">{item.name}</h3>
                  <p className="text-sm text-gray-500">
                    {money(item.price)} each
                  </p>
                  <p className="text-sm font-bold text-orange-600 mt-1">
                    {money(item.price * item.qty)}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateQty(item.id, -1)}
                    className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center"
                  >
                    <Minus size={15} />
                  </button>
                  <span className="font-bold w-5 text-center">{item.qty}</span>
                  <button
                    onClick={() => updateQty(item.id, 1)}
                    className="w-8 h-8 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center"
                  >
                    <Plus size={15} />
                  </button>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="p-2 text-red-500"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 p-6 h-fit">
            <h3 className="font-bold text-lg">Order summary</h3>
            <div className="mt-5">
              <label className="text-sm text-gray-500 font-semibold">
                Select your table
              </label>
              <select
                value={selectedTable}
                onChange={(e) => setSelectedTable(e.target.value)}
                className="w-full mt-2 p-3 rounded-xl border border-gray-200 outline-none"
              >
                {tables.map((t) => (
                  <option key={t.id}>{t.name}</option>
                ))}
              </select>
            </div>
            <div className="space-y-3 mt-6 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Subtotal</span>
                <span className="font-semibold">{money(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Tax (5%)</span>
                <span className="font-semibold">{money(tax)}</span>
              </div>
              <div className="border-t pt-4 flex justify-between text-lg">
                <span className="font-bold">Total</span>
                <span className="font-black text-orange-600">
                  {money(total)}
                </span>
              </div>
            </div>
            <button
              onClick={placeOrder}
              className="w-full mt-6 py-3.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold flex justify-center items-center gap-2"
            >
              Proceed to checkout <ChevronRight size={18} />
            </button>
            <p className="text-center text-xs text-gray-400 mt-3">
              Secure demo checkout · 5% tax included
            </p>
          </div>
        </div>
      )}
    </>
  );

  // ----------------------------------------------------------
  // ORDERS PAGE
  // ----------------------------------------------------------

  const OrdersPage = () => {
    const visibleOrders = role === "staff" ? orders : myOrders;
    const order =
      selectedOrder && visibleOrders.find((o) => o.id === selectedOrder.id);

    return (
      <>
        <SectionTitle
          title={role === "staff" ? "All orders" : "My orders"}
          description="Track every order from placement to pickup."
        />
        {order ? (
          <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <button
                  onClick={() => setSelectedOrder(null)}
                  className="text-sm text-orange-600 font-bold mb-3"
                >
                  ← Back to orders
                </button>
                <h3 className="text-2xl font-black">{order.id}</h3>
                <p className="text-sm text-gray-500 mt-1">
                  {new Date(order.date).toLocaleString()}
                </p>
              </div>
              <Status status={order.status} />
            </div>

            <div className="grid sm:grid-cols-3 gap-3 mt-6">
              <div className="bg-gray-50 p-4 rounded-xl">
                <p className="text-xs text-gray-400">Pickup token</p>
                <p className="font-black text-xl text-orange-600 mt-1">
                  {order.token}
                </p>
              </div>
              <div className="bg-gray-50 p-4 rounded-xl">
                <p className="text-xs text-gray-400">Table</p>
                <p className="font-bold mt-1">{order.table}</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-xl">
                <p className="text-xs text-gray-400">Payment</p>
                <p className="font-bold mt-1">
                  {order.payment} · {order.paymentMethod}
                </p>
              </div>
            </div>

            <h4 className="font-bold mt-7 mb-3">Order progress</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {["Confirmed", "Preparing", "Ready for Pickup", "Collected"].map(
                (step, i) => {
                  const steps = [
                    "Confirmed",
                    "Preparing",
                    "Ready for Pickup",
                    "Collected",
                  ];
                  const current = steps.indexOf(order.status);
                  const done = current >= i;
                  return (
                    <div
                      key={step}
                      className={`p-3 rounded-xl border ${done ? "border-emerald-200 bg-emerald-50" : "border-gray-100 bg-gray-50"}`}
                    >
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center ${done ? "bg-emerald-500 text-white" : "bg-gray-200 text-gray-500"}`}
                      >
                        <Check size={16} />
                      </div>
                      <p
                        className={`text-xs font-bold mt-2 ${done ? "text-emerald-700" : "text-gray-400"}`}
                      >
                        {step}
                      </p>
                    </div>
                  );
                },
              )}
            </div>

            <h4 className="font-bold mt-7 mb-3">Items</h4>
            {order.items.map((item) => (
              <div
                key={item.id}
                className="flex justify-between py-3 border-b text-sm"
              >
                <span>
                  {item.emoji} {item.name} × {item.qty}
                </span>
                <span className="font-bold">
                  {money(item.price * item.qty)}
                </span>
              </div>
            ))}
            <div className="flex justify-between mt-5 text-lg font-black">
              <span>Total</span>
              <span className="text-orange-600">{money(order.total)}</span>
            </div>

            <button
              onClick={() => window.print()}
              className="mt-6 px-5 py-3 rounded-xl bg-gray-900 text-white font-bold flex items-center gap-2"
            >
              <Printer size={17} /> Print receipt
            </button>

            {role === "student" &&
              order.payment === "Pending" &&
              order.status === "Pending" && (
                <button
                  onClick={() => cancelStudentOrder(order)}
                  className="mt-3 ml-2 px-5 py-3 rounded-xl border border-red-200 text-red-600 font-bold"
                >
                  Cancel order
                </button>
              )}
            {role === "staff" &&
              order.payment === "Paid" &&
              order.status === "Confirmed" && (
                <button
                  onClick={() => refundOrder(order)}
                  className="mt-3 ml-2 px-5 py-3 rounded-xl border border-red-200 text-red-600 font-bold"
                >
                  Cancel & refund
                </button>
              )}
          </div>
        ) : (
          <OrderList orders={visibleOrders} />
        )}
      </>
    );
  };

  // ----------------------------------------------------------
  // STAFF DASHBOARD
  // ----------------------------------------------------------

  const StaffDashboard = () => (
    <>
      <div className="flex flex-wrap justify-between items-center gap-3 mb-7">
        <div>
          <p className="text-sm text-gray-500">
            Welcome back, {currentUser.name}
          </p>
          <h2 className="text-2xl font-black text-gray-900 mt-1">
            Canteen overview
          </h2>
        </div>
        <span className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-full text-xs font-bold flex items-center gap-2">
          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />{" "}
          System operational
        </span>
      </div>

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          title="Total Revenue"
          value={money(revenue)}
          icon={CircleDollarSign}
          color="green"
          trend="+12.5%"
          subtitle="Confirmed payments"
        />
        <StatCard
          title="Total Orders"
          value={orders.length}
          icon={ShoppingBag}
          color="orange"
          trend="+8.2%"
        />
        <StatCard
          title="Pending Payments"
          value={pendingOrders}
          icon={Clock}
          color="blue"
          subtitle="Awaiting verification"
        />
        <StatCard
          title="Active Orders"
          value={activeOrders}
          icon={ChefHat}
          color="purple"
        />
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mt-7">
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="font-bold text-lg">Recent orders</h3>
              <p className="text-xs text-gray-400 mt-1">
                Latest canteen activity
              </p>
            </div>
            <button
              onClick={() => setPage("orders")}
              className="text-orange-600 text-sm font-bold"
            >
              View all →
            </button>
          </div>
          <OrderList orders={orders.slice(0, 5)} />
        </div>
        <div className="bg-white rounded-2xl p-6 border border-gray-100">
          <h3 className="font-bold text-lg">Order status</h3>
          <p className="text-xs text-gray-400 mt-1">Current distribution</p>
          <div className="space-y-5 mt-7">
            {[
              ["Pending", "bg-amber-500"],
              ["Confirmed", "bg-blue-500"],
              ["Preparing", "bg-violet-500"],
              ["Ready for Pickup", "bg-emerald-500"],
              ["Collected", "bg-green-600"],
            ].map(([s, color]) => {
              const count = orders.filter((o) => o.status === s).length;
              const percent = orders.length ? (count / orders.length) * 100 : 0;
              return (
                <div key={s}>
                  <div className="flex justify-between text-xs mb-2">
                    <span className="text-gray-600">{s}</span>
                    <b>{count}</b>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`${color} h-full rounded-full`}
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-7">
        <SectionTitle
          title="Quick actions"
          description="Manage your canteen operations."
        />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            ["Billing Counter", CreditCard, "billing", "orange"],
            ["Preparation", ChefHat, "preparation", "blue"],
            ["Inventory", Package, "inventory", "green"],
            ["Analytics", BarChart3, "analytics", "purple"],
          ].map(([name, icon, p, color]) => (
            <button
              key={p}
              onClick={() => setPage(p)}
              className="bg-white border border-gray-100 rounded-2xl p-5 text-left hover:shadow-lg transition"
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${color === "orange" ? "bg-orange-50 text-orange-600" : color === "blue" ? "bg-blue-50 text-blue-600" : color === "green" ? "bg-green-50 text-green-600" : "bg-violet-50 text-violet-600"}`}
              >
                {React.createElement(icon, { size: 22 })}
              </div>
              <p className="font-bold text-gray-900">{name}</p>
              <p className="text-xs text-gray-400 mt-1">Open workspace →</p>
            </button>
          ))}
        </div>
      </div>
    </>
  );

  // ----------------------------------------------------------
  // BILLING COUNTER
  // ----------------------------------------------------------

  const BillingPage = () => {
    const billingOrders = orders.filter(
      (o) => o.payment === "Pending" && o.status === "Pending",
    );
    return (
      <>
        <SectionTitle
          title="Billing counter"
          description="Verify payment and generate pickup tokens."
        />
        <div className="grid grid-cols-3 gap-3 mb-6">
          <StatCard
            title="Awaiting payment"
            value={billingOrders.length}
            icon={Clock}
            color="orange"
          />
          <StatCard
            title="Paid orders"
            value={paidOrders}
            icon={CheckCircle2}
            color="green"
          />
          <StatCard
            title="Revenue"
            value={money(revenue)}
            icon={Wallet}
            color="blue"
          />
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          <div className="p-5 border-b">
            <h3 className="font-bold">Pending billing</h3>
          </div>
          {!billingOrders.length ? (
            <Empty
              title="All caught up!"
              desc="There are no pending payments."
            />
          ) : (
            billingOrders.map((order) => (
              <div key={order.id} className="p-5 border-b last:border-0">
                <div className="flex flex-wrap justify-between gap-3">
                  <div>
                    <h4 className="font-black text-lg">{order.id}</h4>
                    <p className="text-sm text-gray-500 mt-1">
                      {order.customer} · {order.table}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      {new Date(order.date).toLocaleString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-black text-orange-600">
                      {money(order.total)}
                    </p>
                    <PaymentStatus status={order.payment} />
                  </div>
                </div>
                <div className="bg-gray-50 rounded-xl p-3 my-4 text-sm">
                  {order.items.map((i) => (
                    <p key={i.id}>
                      {i.emoji} {i.name} × {i.qty} — {money(i.price * i.qty)}
                    </p>
                  ))}
                </div>
                <div className="flex flex-wrap gap-3 items-end">
                  <div className="flex-1 min-w-40">
                    <label className="text-xs text-gray-500 font-semibold">
                      Payment method
                    </label>
                    <select
                      value={billingMethod}
                      onChange={(e) => setBillingMethod(e.target.value)}
                      className="w-full p-3 border rounded-xl mt-1"
                    >
                      <option>Cash</option>
                      <option>UPI</option>
                    </select>
                  </div>
                  <button
                    onClick={() => acceptBilling(order)}
                    className="px-5 py-3 bg-emerald-500 text-white rounded-xl font-bold flex items-center gap-2"
                  >
                    <ShieldCheck size={17} /> Mark paid & generate token
                  </button>
                  <button
                    onClick={() => rejectOrder(order)}
                    className="px-4 py-3 border border-red-200 text-red-600 rounded-xl font-bold"
                  >
                    Reject
                  </button>
                </div>
                <p className="text-[11px] text-gray-400 mt-3">
                  Verify actual cash/UPI receipt before confirming. This demo
                  does not connect to a bank.
                </p>
              </div>
            ))
          )}
        </div>
        <div className="mt-6">
          <SectionTitle
            title="Billing records"
            description="Paid and refunded transactions."
          />
          <OrderList
            orders={orders.filter((o) =>
              ["Paid", "Refunded"].includes(o.payment),
            )}
          />
        </div>
      </>
    );
  };

  // ----------------------------------------------------------
  // PREPARATION COUNTER
  // ----------------------------------------------------------

  const PreparationPage = () => {
    const confirmed = orders.filter(
      (o) => o.status === "Confirmed" && o.payment === "Paid",
    );
    const preparing = orders.filter((o) => o.status === "Preparing");
    const ready = orders.filter((o) => o.status === "Ready for Pickup");

    const OrderColumn = ({ title, list, action, actionLabel, color }) => (
      <div className="bg-gray-50 rounded-2xl p-4 min-w-0">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-gray-800">{title}</h3>
          <span
            className={`px-2.5 py-1 rounded-full text-xs font-bold ${color}`}
          >
            {list.length}
          </span>
        </div>
        <div className="space-y-3">
          {list.map((o) => (
            <div
              key={o.id}
              className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm"
            >
              <div className="flex justify-between items-center">
                <span className="font-black text-orange-600">{o.token}</span>
                <span className="text-xs text-gray-400">{o.table}</span>
              </div>
              <p className="font-semibold text-sm mt-2">{o.customer}</p>
              <div className="mt-3 space-y-1">
                {o.items.map((i) => (
                  <p key={i.id} className="text-xs text-gray-500">
                    {i.emoji} {i.name} × {i.qty}
                  </p>
                ))}
              </div>
              <button
                onClick={() => action(o)}
                className="w-full mt-4 bg-gray-900 text-white rounded-lg py-2.5 text-xs font-bold hover:bg-orange-500 transition"
              >
                {actionLabel}
              </button>
            </div>
          ))}
          {!list.length && (
            <p className="text-center text-xs text-gray-400 py-8">
              No orders here
            </p>
          )}
        </div>
      </div>
    );

    return (
      <>
        <SectionTitle
          title="Preparation counter"
          description="Manage kitchen orders and pickup readiness."
        />
        <div className="grid lg:grid-cols-3 gap-4">
          <OrderColumn
            title="New orders"
            list={confirmed}
            action={startPreparing}
            actionLabel="Accept & start preparing"
            color="bg-blue-100 text-blue-700"
          />
          <OrderColumn
            title="Preparing"
            list={preparing}
            action={markReady}
            actionLabel="Mark ready for pickup"
            color="bg-violet-100 text-violet-700"
          />
          <OrderColumn
            title="Ready for pickup"
            list={ready}
            action={() =>
              notify("Ask the student to collect using their token")
            }
            actionLabel="Awaiting collection"
            color="bg-green-100 text-green-700"
          />
        </div>
        <div className="mt-7 bg-white border border-gray-100 rounded-2xl p-6">
          <h3 className="font-bold text-lg">Verify pickup token</h3>
          <p className="text-sm text-gray-500 mt-1">
            Enter the customer's token to complete collection.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 mt-5">
            <input
              value={tokenInput}
              onChange={(e) => setTokenInput(e.target.value)}
              placeholder="Example: CB-001"
              className="flex-1 border border-gray-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-orange-300 uppercase"
            />
            <button
              onClick={collectOrder}
              className="px-6 py-3 rounded-xl bg-emerald-500 text-white font-bold"
            >
              Verify & collect
            </button>
          </div>
        </div>
      </>
    );
  };

  // ----------------------------------------------------------
  // INVENTORY
  // ----------------------------------------------------------

  const InventoryPage = () => (
    <>
      <SectionTitle
        title="Inventory management"
        description="Monitor stock and update menu availability."
        action={
          <button
            onClick={() => setShowInventoryForm(true)}
            className="px-4 py-2.5 rounded-xl bg-orange-500 text-white text-sm font-bold flex items-center gap-2"
          >
            <Plus size={17} /> Add item
          </button>
        }
      />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <StatCard
          title="Total products"
          value={menuItems.length}
          icon={Package}
          color="blue"
        />
        <StatCard
          title="In stock"
          value={menuItems.filter((m) => m.stock > 5).length}
          icon={CheckCircle2}
          color="green"
        />
        <StatCard
          title="Low stock"
          value={menuItems.filter((m) => m.stock > 0 && m.stock <= 5).length}
          icon={AlertCircle}
          color="orange"
        />
        <StatCard
          title="Out of stock"
          value={menuItems.filter((m) => m.stock === 0).length}
          icon={XCircle}
          color="purple"
        />
      </div>
      <div className="grid md:grid-cols-2 gap-3 mb-5">
        <div className="relative">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            size={17}
          />
          <input
            value={inventorySearch}
            onChange={(e) => setInventorySearch(e.target.value)}
            placeholder="Search inventory..."
            className="w-full pl-11 pr-4 py-3 border border-gray-200 bg-white rounded-xl"
          />
        </div>
        <select
          value={inventoryCategory}
          onChange={(e) => setInventoryCategory(e.target.value)}
          className="px-4 py-3 border border-gray-200 bg-white rounded-xl"
        >
          {["All", ...new Set(menuItems.map((item) => item.category))].map(
            (item) => (
              <option key={item}>{item}</option>
            ),
          )}
        </select>
      </div>
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="p-5 border-b">
          <h3 className="font-bold">Stock overview</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left min-w-[650px]">
            <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
              <tr>
                <th className="p-4">Product</th>
                <th className="p-4">Category</th>
                <th className="p-4">Price</th>
                <th className="p-4">Available stock</th>
                <th className="p-4">Status</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>
            <tbody>
              {menuItems
                .filter(
                  (item) =>
                    item.name
                      .toLowerCase()
                      .includes(inventorySearch.toLowerCase()) &&
                    (inventoryCategory === "All" ||
                      item.category === inventoryCategory),
                )
                .map((item) => (
                  <tr key={item.id} className="border-t">
                    <td className="p-4 font-semibold">
                      <span className="text-xl mr-2">{item.emoji}</span>
                      {item.name}
                    </td>
                    <td className="p-4 text-gray-500">{item.category}</td>
                    <td className="p-4 font-semibold">{money(item.price)}</td>
                    <td className="p-4">
                      {inventoryEdit?.id === item.id ? (
                        <input
                          type="number"
                          min="0"
                          value={inventoryEdit.stock}
                          onChange={(e) =>
                            setInventoryEdit({
                              ...inventoryEdit,
                              stock: Number(e.target.value),
                            })
                          }
                          className="w-20 border rounded-lg p-2"
                        />
                      ) : (
                        <b>{item.stock}</b>
                      )}
                    </td>
                    <td className="p-4">
                      <span
                        className={`text-xs font-bold ${item.stock === 0 ? "text-red-600" : item.stock <= 5 ? "text-amber-600" : "text-emerald-600"}`}
                      >
                        {item.stock === 0
                          ? "Out of stock"
                          : item.stock <= 5
                            ? "Low stock"
                            : "Available"}
                      </span>
                    </td>
                    <td className="p-4">
                      {inventoryEdit?.id === item.id ? (
                        <button
                          onClick={() => {
                            setMenuItems((prev) =>
                              prev.map((m) =>
                                m.id === item.id
                                  ? {
                                      ...m,
                                      stock: Math.max(0, inventoryEdit.stock),
                                    }
                                  : m,
                              ),
                            );
                            setInventoryEdit(null);
                            notify("Inventory updated");
                          }}
                          className="text-emerald-600 font-bold"
                        >
                          Save
                        </button>
                      ) : (
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() =>
                              setInventoryEdit({
                                id: item.id,
                                stock: item.stock,
                              })
                            }
                            className="text-orange-600 font-bold"
                          >
                            Edit stock
                          </button>
                          <button
                            onClick={() =>
                              setConfirmAction({ type: "delete", item })
                            }
                            className="text-red-500 font-bold"
                          >
                            Delete
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );

  // ----------------------------------------------------------
  // ANALYTICS
  // ----------------------------------------------------------

  const AnalyticsPage = () => {
    const now = new Date();
    const paid = orders.filter((o) => {
      if (o.payment !== "Paid") return false;
      const date = new Date(o.date);
      if (dateFilter === "Today")
        return date.toDateString() === now.toDateString();
      if (dateFilter === "Week") return now - date <= 7 * 24 * 60 * 60 * 1000;
      if (dateFilter === "Month")
        return (
          date.getMonth() === now.getMonth() &&
          date.getFullYear() === now.getFullYear()
        );
      return true;
    });
    const totalRevenue = paid.reduce((s, o) => s + o.total, 0);
    const bestSelling = menuItems
      .map((item) => ({
        ...item,
        sold: paid.reduce(
          (s, o) =>
            s +
            o.items
              .filter((i) => i.id === item.id)
              .reduce((a, i) => a + i.qty, 0),
          0,
        ),
      }))
      .sort((a, b) => b.sold - a.sold)
      .slice(0, 5);

    const maxSold = Math.max(1, ...bestSelling.map((i) => i.sold));

    return (
      <>
        <SectionTitle
          title="Analytics & reports"
          description="Monitor your canteen's business performance."
          action={
            <div className="flex gap-2">
              <select
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="px-3 py-2 border rounded-xl text-sm bg-white"
              >
                <option>All</option>
                <option>Today</option>
                <option>Week</option>
                <option>Month</option>
              </select>
              <button
                onClick={() => {
                  const rows = [
                    [
                      "Order ID",
                      "Customer",
                      "Date",
                      "Method",
                      "Status",
                      "Amount",
                    ],
                    ...paid.map((o) => [
                      o.id,
                      o.customer,
                      new Date(o.date).toLocaleDateString(),
                      o.paymentMethod,
                      o.payment,
                      o.total,
                    ]),
                  ];
                  const csv = rows
                    .map((row) =>
                      row
                        .map(
                          (value) => `"${String(value).replaceAll('"', '""')}"`,
                        )
                        .join(","),
                    )
                    .join("\n");
                  const url = URL.createObjectURL(
                    new Blob([csv], { type: "text/csv;charset=utf-8" }),
                  );
                  const link = document.createElement("a");
                  link.href = url;
                  link.download = "campusbite-demo-sales.csv";
                  link.click();
                  URL.revokeObjectURL(url);
                  notify("Demo sales CSV exported");
                }}
                className="flex items-center gap-2 px-4 py-2 border rounded-xl text-sm font-semibold"
              >
                <Download size={15} /> CSV
              </button>
            </div>
          }
        />
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
          <StatCard
            title="Gross revenue"
            value={money(totalRevenue)}
            icon={TrendingUp}
            color="green"
          />
          <StatCard
            title="Paid orders"
            value={paid.length}
            icon={CheckCircle2}
            color="blue"
          />
          <StatCard
            title="Average order"
            value={money(paid.length ? totalRevenue / paid.length : 0)}
            icon={CircleDollarSign}
            color="purple"
          />
          <StatCard
            title="Refunded orders"
            value={orders.filter((o) => o.payment === "Refunded").length}
            icon={RefreshCw}
            color="orange"
          />
        </div>
        <div className="grid lg:grid-cols-2 gap-6 mt-7">
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <h3 className="font-bold text-lg">Top selling products</h3>
            <p className="text-xs text-gray-400 mt-1">Based on paid orders</p>
            <div className="space-y-5 mt-7">
              {bestSelling.map((item) => (
                <div key={item.id}>
                  <div className="flex justify-between text-sm mb-2">
                    <span>
                      {item.emoji} {item.name}
                    </span>
                    <b>{item.sold} sold</b>
                  </div>
                  <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-orange-500 rounded-full"
                      style={{ width: `${(item.sold / maxSold) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <h3 className="font-bold text-lg">Payment breakdown</h3>
            <p className="text-xs text-gray-400 mt-1">Order payment statuses</p>
            <div className="space-y-6 mt-7">
              {["Paid", "Pending", "Refunded", "Failed"].map((s) => {
                const count = orders.filter((o) => o.payment === s).length;
                const percent = orders.length
                  ? (count / orders.length) * 100
                  : 0;
                return (
                  <div key={s}>
                    <div className="flex justify-between text-sm mb-2">
                      <span>{s}</span>
                      <b>
                        {count} ({percent.toFixed(0)}%)
                      </b>
                    </div>
                    <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${s === "Paid" ? "bg-emerald-500" : s === "Pending" ? "bg-amber-500" : s === "Refunded" ? "bg-violet-500" : "bg-red-500"}`}
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <div className="mt-7 bg-white rounded-2xl border border-gray-100 p-6">
          <h3 className="font-bold text-lg">Recent revenue records</h3>
          <div className="overflow-x-auto mt-4">
            <table className="w-full text-sm min-w-[500px]">
              <thead className="text-left text-gray-400 text-xs">
                <tr>
                  <th className="py-3">Order ID</th>
                  <th>Customer</th>
                  <th>Date</th>
                  <th>Method</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                {paid.map((o) => (
                  <tr key={o.id} className="border-t">
                    <td className="py-3 font-bold">{o.id}</td>
                    <td>{o.customer}</td>
                    <td>{new Date(o.date).toLocaleDateString()}</td>
                    <td>{o.paymentMethod}</td>
                    <td className="font-bold text-emerald-600">
                      {money(o.total)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </>
    );
  };

  // ----------------------------------------------------------
  // TABLES & QR
  // ----------------------------------------------------------

  const TablesPage = () => (
    <>
      <SectionTitle
        title="Tables & QR management"
        description="Manage seating and create table-specific QR links."
      />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-7">
        <StatCard
          title="Total tables"
          value={tables.length}
          icon={QrCode}
          color="blue"
        />
        <StatCard
          title="Available"
          value={tables.filter((t) => !t.occupied).length}
          icon={CheckCircle2}
          color="green"
        />
        <StatCard
          title="Occupied"
          value={tables.filter((t) => t.occupied).length}
          icon={Users}
          color="orange"
        />
        <StatCard
          title="Total seats"
          value={tables.reduce((s, t) => s + t.seats, 0)}
          icon={Home}
          color="purple"
        />
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
        {tables.map((table) => {
          const current = orders.find(
            (o) =>
              o.table === table.name &&
              !["Collected", "Cancelled"].includes(o.status),
          );
          return (
            <div
              key={table.id}
              className="bg-white border border-gray-100 rounded-2xl p-5 text-center"
            >
              <div className="w-20 h-20 mx-auto rounded-2xl bg-orange-50 text-orange-500 flex items-center justify-center">
                <QrCode size={45} />
              </div>
              <h3 className="font-black mt-4">{table.name}</h3>
              <p className="text-xs text-gray-400 mt-1">{table.seats} seats</p>
              <span
                className={`inline-block mt-3 text-xs font-bold px-3 py-1 rounded-full ${current ? "bg-red-50 text-red-600" : "bg-emerald-50 text-emerald-600"}`}
              >
                {current ? "Occupied" : "Available"}
              </span>
              <button
                onClick={() => {
                  setSelectedTableQr(table);
                }}
                className="w-full mt-4 border border-orange-200 text-orange-600 rounded-xl py-2 text-xs font-bold"
              >
                View & download QR
              </button>
              <button
                onClick={() => window.print()}
                className="w-full mt-2 bg-gray-50 text-gray-600 rounded-xl py-2 text-xs font-bold flex items-center justify-center gap-1"
              >
                <Printer size={13} /> Print
              </button>
            </div>
          );
        })}
      </div>
      <p className="text-xs text-gray-400 mt-5">
        Demo QR management: this screen copies table-specific ordering URLs. A
        scannable QR image requires a QR generator package or service in your
        production build.
      </p>
    </>
  );

  // ----------------------------------------------------------
  // PROFILE
  // ----------------------------------------------------------

  const ProfilePage = () => (
    <>
      <SectionTitle
        title="My profile"
        description="Manage your account information."
      />
      <div className="max-w-2xl bg-white rounded-2xl border border-gray-100 p-6 md:p-8">
        <div className="flex items-center gap-4 pb-6 border-b">
          <div className="w-16 h-16 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center text-2xl font-black">
            {currentUser.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h3 className="text-xl font-bold">{currentUser.name}</h3>
            <p className="text-sm text-gray-500 capitalize">
              {currentUser.role} account
            </p>
          </div>
        </div>
        <div className="space-y-5 mt-6">
          <div>
            <label className="text-xs text-gray-400 font-bold uppercase">
              Full name
            </label>
            <input
              id="profileName"
              defaultValue={currentUser.name}
              className="w-full mt-2 p-3 rounded-xl border outline-none focus:ring-2 focus:ring-orange-300"
            />
          </div>
          <div>
            <label className="text-xs text-gray-400 font-bold uppercase">
              Email address
            </label>
            <input
              disabled
              value={currentUser.email}
              className="w-full mt-2 p-3 rounded-xl border bg-gray-50 text-gray-500 rounded-xl"
            />
          </div>
          <div>
            <label className="text-xs text-gray-400 font-bold uppercase">
              Phone number
            </label>
            <input
              id="profilePhone"
              defaultValue={currentUser.phone || ""}
              className="w-full mt-2 p-3 rounded-xl border outline-none focus:ring-2 focus:ring-orange-300"
            />
          </div>
          <button
            onClick={() => {
              const name = document.getElementById("profileName").value;
              const phone = document.getElementById("profilePhone").value;
              const updated = { ...currentUser, name, phone };
              setCurrentUser(updated);
              setUsers((prev) =>
                prev.map((u) => (u.id === updated.id ? updated : u)),
              );
              notify("Profile updated");
            }}
            className="px-6 py-3 bg-orange-500 text-white rounded-xl font-bold"
          >
            Save changes
          </button>
          <div className="pt-5 mt-5 border-t flex flex-wrap gap-3">
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="px-5 py-3 border border-gray-200 rounded-xl font-bold"
            >
              Switch to {theme === "dark" ? "light" : "dark"} theme
            </button>
            <button
              onClick={() => setConfirmAction({ type: "reset" })}
              className="px-5 py-3 border border-red-200 text-red-600 rounded-xl font-bold"
            >
              Reset demo data
            </button>
            <button
              onClick={() => setConfirmAction({ type: "logout" })}
              className="px-5 py-3 bg-gray-900 text-white rounded-xl font-bold"
            >
              Sign out
            </button>
          </div>
        </div>
      </div>
    </>
  );

  // ----------------------------------------------------------
  // FOOD, QR AND CONFIRMATION MODALS
  // ----------------------------------------------------------

  const InventoryFormModal = () =>
    showInventoryForm ? (
      <div className="fixed inset-0 z-[120] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl w-full max-w-md p-6 shadow-2xl">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-black">Add inventory item</h2>
            <button
              onClick={() => setShowInventoryForm(false)}
              className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center"
            >
              <X size={18} />
            </button>
          </div>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              if (
                !inventoryForm.name ||
                Number(inventoryForm.price) < 0 ||
                Number(inventoryForm.stock) < 0
              ) {
                notify("Enter valid item details", "error");
                return;
              }
              setMenuItems((prev) => [
                ...prev,
                {
                  id: Date.now(),
                  name: inventoryForm.name.trim(),
                  category: inventoryForm.category,
                  price: Number(inventoryForm.price),
                  stock: Number(inventoryForm.stock),
                  emoji: inventoryForm.emoji || "🍽️",
                  desc: "New campus canteen menu item",
                },
              ]);
              setInventoryForm({
                name: "",
                category: "Snacks",
                price: "",
                stock: "",
                emoji: "🍽️",
              });
              setShowInventoryForm(false);
              notify("Inventory item added");
            }}
            className="space-y-4 mt-6"
          >
            <input
              required
              placeholder="Item name"
              value={inventoryForm.name}
              onChange={(e) =>
                setInventoryForm({ ...inventoryForm, name: e.target.value })
              }
              className="w-full p-3 border rounded-xl"
            />
            <div className="grid grid-cols-2 gap-3">
              <select
                value={inventoryForm.category}
                onChange={(e) =>
                  setInventoryForm({
                    ...inventoryForm,
                    category: e.target.value,
                  })
                }
                className="p-3 border rounded-xl"
              >
                {[
                  "Fast Food",
                  "South Indian",
                  "Beverages",
                  "Meals",
                  "Snacks",
                  "Desserts",
                ].map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
              <input
                placeholder="Emoji"
                value={inventoryForm.emoji}
                onChange={(e) =>
                  setInventoryForm({ ...inventoryForm, emoji: e.target.value })
                }
                className="p-3 border rounded-xl"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <input
                required
                type="number"
                min="0"
                placeholder="Price (₹)"
                value={inventoryForm.price}
                onChange={(e) =>
                  setInventoryForm({ ...inventoryForm, price: e.target.value })
                }
                className="p-3 border rounded-xl"
              />
              <input
                required
                type="number"
                min="0"
                placeholder="Stock"
                value={inventoryForm.stock}
                onChange={(e) =>
                  setInventoryForm({ ...inventoryForm, stock: e.target.value })
                }
                className="p-3 border rounded-xl"
              />
            </div>
            <button className="w-full py-3.5 bg-orange-500 text-white rounded-xl font-bold">
              Add item
            </button>
          </form>
        </div>
      </div>
    ) : null;

  const ConfirmModal = () =>
    confirmAction ? (
      <div className="fixed inset-0 z-[130] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl w-full max-w-sm p-6 shadow-2xl">
          <h2 className="text-xl font-black">
            {confirmAction.type === "delete"
              ? "Delete inventory item?"
              : confirmAction.type === "logout"
                ? "Sign out?"
                : "Reset demo data?"}
          </h2>
          <p className="text-sm text-gray-500 mt-2">
            {confirmAction.type === "delete"
              ? `${confirmAction.item.name} will be removed from the menu.`
              : "This restores the original frontend demo state."}
          </p>
          <div className="flex gap-3 mt-6">
            <button
              onClick={() => setConfirmAction(null)}
              className="flex-1 py-3 border rounded-xl font-bold"
            >
              Cancel
            </button>
            <button
              onClick={() => {
                if (confirmAction.type === "delete") {
                  setMenuItems((prev) =>
                    prev.filter((item) => item.id !== confirmAction.item.id),
                  );
                  setConfirmAction(null);
                  notify("Inventory item deleted");
                } else if (confirmAction.type === "logout") {
                  setConfirmAction(null);
                  logout();
                } else {
                  resetDemoData();
                }
              }}
              className="flex-1 py-3 bg-red-500 text-white rounded-xl font-bold"
            >
              Confirm
            </button>
          </div>
        </div>
      </div>
    ) : null;

  if (selectedFood) {
    // Rendered below through the modal block in the main layout.
  }

  const FoodDetailsModal = () => (
    <div
      className="fixed inset-0 z-[120] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={() => setSelectedFood(null)}
    >
      <div
        className="bg-white rounded-3xl w-full max-w-md p-6 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="h-44 rounded-2xl bg-gradient-to-br from-orange-50 to-amber-100 flex items-center justify-center text-8xl relative">
          {selectedFood.emoji}
          <button
            onClick={() => setSelectedFood(null)}
            className="absolute top-3 right-3 w-9 h-9 rounded-xl bg-white shadow flex items-center justify-center"
          >
            <X size={18} />
          </button>
        </div>
        <p className="text-xs font-bold text-orange-600 mt-5">
          {selectedFood.category}
        </p>
        <h2 className="text-2xl font-black mt-1">{selectedFood.name}</h2>
        <p className="text-sm text-gray-500 mt-2">{selectedFood.desc}</p>
        <div className="flex justify-between items-center mt-6">
          <div>
            <p className="text-xs text-gray-400">Price</p>
            <p className="text-2xl font-black text-orange-600">
              {money(selectedFood.price)}
            </p>
          </div>
          <p className="text-sm font-semibold text-gray-500">
            {selectedFood.stock} available
          </p>
        </div>
        <button
          disabled={selectedFood.stock <= 0}
          onClick={() => {
            addToCart(selectedFood);
            setSelectedFood(null);
          }}
          className="w-full mt-6 py-3.5 rounded-xl bg-orange-500 text-white font-bold disabled:bg-gray-300"
        >
          Add to cart
        </button>
      </div>
    </div>
  );

  const TableQrModal = () =>
    selectedTableQr ? (
      <div className="fixed inset-0 z-[120] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl w-full max-w-sm p-6 text-center shadow-2xl">
          <div className="flex justify-between items-center text-left">
            <div>
              <p className="text-xs font-bold text-orange-600">TABLE QR</p>
              <h2 className="text-xl font-black mt-1">
                {selectedTableQr.name}
              </h2>
            </div>
            <button
              onClick={() => setSelectedTableQr(null)}
              className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center"
            >
              <X size={18} />
            </button>
          </div>
          <div className="inline-block p-5 bg-white border rounded-2xl mt-6">
            <QRCodeSVG
              value={`${window.location.origin}/?table=${selectedTableQr.id}`}
              size={210}
              level="M"
              marginSize={1}
              aria-label="Table QR code"
            />
          </div>
          <p className="text-xs text-gray-400 mt-4 break-all">
            {window.location.origin}/?table={selectedTableQr.id}
          </p>
          <div className="grid grid-cols-2 gap-3 mt-5">
            <button
              onClick={() => window.print()}
              className="py-3 rounded-xl border border-gray-200 font-bold flex items-center justify-center gap-2"
            >
              <Printer size={17} /> Print
            </button>
            <button
              onClick={() => {
                const svg = document.querySelector(
                  '[aria-label="Table QR code"]',
                )?.outerHTML;
                if (!svg) return notify("QR preview is not ready", "error");
                const blob = new Blob([svg], { type: "image/svg+xml" });
                const url = URL.createObjectURL(blob);
                const link = document.createElement("a");
                link.href = url;
                link.download = `${selectedTableQr.name.replace(" ", "-").toLowerCase()}-qr.svg`;
                link.click();
                URL.revokeObjectURL(url);
                notify("QR code downloaded");
              }}
              className="py-3 rounded-xl bg-orange-500 text-white font-bold flex items-center justify-center gap-2"
            >
              <Download size={17} /> Download
            </button>
          </div>
        </div>
      </div>
    ) : null;

  // ----------------------------------------------------------
  // PAYMENT MODAL
  // ----------------------------------------------------------
<PaymentModal/>


// const PaymentModal = ({
//   total,
//   money,
//   setShowPayment,
//   processPayment,
//   loadingPayment = false,
//   onViewOrder,
//   onContinue,
// }) => {
//   const safeTotal = Number(total);

//   const validTotal =
//     Number.isFinite(safeTotal) && safeTotal > 0
//       ? safeTotal
//       : 0;

//   const displayMoney = (value) => {
//     if (typeof money === "function") {
//       return money(value);
//     }

//     return `₹${Number(value || 0).toFixed(2)}`;
//   };

//   const [paymentMethod, setPaymentMethod] = useState("UPI");
//   const [paymentMode, setPaymentMode] = useState("success");

//   const [upiId, setUpiId] = useState("");
//   const [selectedApp, setSelectedApp] = useState("Google Pay");

//   const [cardName, setCardName] = useState("");
//   const [cardNumber, setCardNumber] = useState("");
//   const [expiry, setExpiry] = useState("");
//   const [cvv, setCvv] = useState("");

//   const [otp, setOtp] = useState("");
//   const [step, setStep] = useState("checkout");

//   const [error, setError] = useState("");
//   const [processing, setProcessing] = useState(false);
//   const [result, setResult] = useState(null);
//   const [copied, setCopied] = useState(false);

//   const apps = ["Google Pay", "PhonePe", "Paytm", "BHIM"];

//   const isBusy = processing || loadingPayment;

//   const formatCard = (value) =>
//     value
//       .replace(/\D/g, "")
//       .slice(0, 16)
//       .replace(/(.{4})/g, "$1 ")
//       .trim();

//   const formatExpiry = (value) => {
//     const digits = value.replace(/\D/g, "").slice(0, 4);

//     return digits.length > 2
//       ? `${digits.slice(0, 2)}/${digits.slice(2)}`
//       : digits;
//   };

//   const closeModal = () => {
//     if (isBusy) return;
//     setShowPayment(false);
//   };

//   // PAYMENT PROCESSING
//   const startPayment = async () => {
//     if (isBusy) return;

//     setError("");
//     setProcessing(true);
//     setStep("processing");

//     try {
//       // Demo payment simulation only.
//       await new Promise((resolve) => setTimeout(resolve, 1800));

//       if (paymentMode === "cancel") {
//         setStep("checkout");
//         setError("Payment cancelled. Please try again.");
//         return;
//       }

//       if (paymentMode === "failure") {
//         setError("Demo payment failed. No money was collected.");
//         setStep("failed");
//         return;
//       }

//       const transactionId =
//         "TXN" + Date.now().toString().slice(-10);

//       const orderId =
//         "CB" + Date.now().toString().slice(-10);

//       const paymentStatus =
//         paymentMethod === "Cash"
//           ? "PAYMENT_PENDING"
//           : "PAID";

//       let response;
//       if (typeof processPayment === "function") {
//         response = await processPayment({
//           paymentMethod,
//           paymentStatus,
//           transactionId:
//             paymentMethod === "Cash" ? null : transactionId,
//           orderId,
//           amount: validTotal,
//           demo: true,
//         });

//         if (
//           response === false ||
//           response?.success === false
//         ) {
//           throw new Error("Order could not be confirmed.");
//         }
//       }

//       setResult({
//         amount: validTotal,
//         orderId: response?.orderId || orderId,
//         transactionId:
//           paymentMethod === "Cash"
//             ? "Pending Verification"
//             : transactionId,
//         paymentMethod,
//         status: paymentStatus,
//       });

//       setStep("success");
//     } catch (err) {
//       setError(err.message || "Something went wrong.");
//       setStep("failed");
//     } finally {
//       setProcessing(false);
//     }
//   };

//   // VALIDATION
//   const validateCheckout = () => {
//     setError("");

//     if (validTotal <= 0) {
//       setError("Invalid order amount. Please check your cart.");
//       return;
//     }

//     if (paymentMethod === "UPI") {
//       if (!/^[\w.-]+@[\w.-]+$/.test(upiId.trim())) {
//         setError("Please enter a valid demo UPI ID.");
//         return;
//       }

//       startPayment();
//       return;
//     }

//     if (paymentMethod === "Card") {
//       if (!cardName.trim()) {
//         setError("Please enter cardholder name.");
//         return;
//       }

//       if (cardNumber.replace(/\s/g, "").length !== 16) {
//         setError("Enter a valid 16-digit demo card number.");
//         return;
//       }

//       const [month, year] = expiry.split("/");

//       if (
//         !month ||
//         !year ||
//         Number(month) < 1 ||
//         Number(month) > 12 ||
//         year.length !== 2
//       ) {
//         setError("Please enter a valid expiry date.");
//         return;
//       }

//       if (!/^\d{3,4}$/.test(cvv)) {
//         setError("Please enter a valid demo CVV.");
//         return;
//       }

//       setStep("otp");
//       return;
//     }

//     if (paymentMethod === "Cash") {
//       startPayment();
//     }
//   };

//   // DEMO OTP
//   const verifyOtp = () => {
//     setError("");

//     if (otp !== "123456") {
//       setError("Invalid OTP. Use demo OTP 123456.");
//       return;
//     }

//     startPayment();
//   };

//   // COPY TRANSACTION ID
//   const copyTransaction = async () => {
//     if (
//       !result?.transactionId ||
//       result.transactionId === "Pending Verification"
//     ) {
//       return;
//     }

//     try {
//       await navigator.clipboard.writeText(
//         result.transactionId
//       );

//       setCopied(true);

//       setTimeout(() => setCopied(false), 2000);
//     } catch {
//       setError("Unable to copy transaction ID.");
//     }
//   };

//   // RESET
//   const resetPayment = () => {
//     if (isBusy) return;

//     setStep("checkout");
//     setError("");
//     setOtp("");
//   };

//   const handleContinue = () => {
//     setShowPayment(false);

//     if (onContinue) {
//       onContinue(result);
//     }
//   };

//   const handleViewOrder = () => {
//     setShowPayment(false);

//     if (onViewOrder) {
//       onViewOrder(result);
//     }
//   };

//   const methods = [
//     {
//       name: "UPI",
//       icon: Smartphone,
//       desc: "Pay via UPI",
//     },
//     {
//       name: "Card",
//       icon: CreditCard,
//       desc: "Debit / Credit Card",
//     },
//     {
//       name: "Cash",
//       icon: Banknote,
//       desc: "Pay at counter",
//     },
//   ];

//   const ErrorMessage = () =>
//     error ? (
//       <div className="mt-4 p-3 rounded-xl bg-red-50 border border-red-100 text-red-600 flex items-center gap-2 text-xs font-semibold">
//         <AlertCircle size={17} />
//         {error}
//       </div>
//     ) : null;

//   return (
//     <AnimatePresence mode="wait">

//       {/* CHECKOUT */}
//       {step === "checkout" && (
//         <motion.div
//           key="checkout"
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           exit={{ opacity: 0 }}
//           className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 overflow-y-auto"
//         >
//           <motion.div
//             initial={{ opacity: 0, scale: 0.96, y: 20 }}
//             animate={{ opacity: 1, scale: 1, y: 0 }}
//             exit={{ opacity: 0, scale: 0.96 }}
//             transition={{ duration: 0.25 }}
//             className="bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden my-auto"
//           >
//             {/* HEADER */}
//             <div className="p-6 md:p-7 flex justify-between items-center">
//               <div>
//                 <p className="text-orange-600 text-xs font-bold uppercase tracking-wider">
//                   Secure Demo Checkout
//                 </p>

//                 <h2 className="text-2xl font-black text-gray-900 mt-1">
//                   Payment Method
//                 </h2>

//                 <p className="text-xs text-gray-400 mt-1">
//                   Choose your preferred payment option
//                 </p>
//               </div>

//               <button
//                 onClick={closeModal}
//                 disabled={isBusy}
//                 className="p-2.5 bg-gray-100 hover:bg-gray-200 rounded-xl transition"
//               >
//                 <X size={20} />
//               </button>
//             </div>

//             <div className="px-6 pb-6 md:px-7 md:pb-7">

//               {/* AMOUNT */}
//               <div className="bg-orange-50 rounded-2xl p-5 flex justify-between items-center">
//                 <div>
//                   <p className="text-sm text-gray-500">
//                     Amount to pay
//                   </p>

//                   <p className="text-3xl font-black text-orange-600 mt-1">
//                     {displayMoney(validTotal)}
//                   </p>
//                 </div>

//                 <div className="bg-orange-100 p-3 rounded-xl">
//                   <Wallet
//                     size={32}
//                     className="text-orange-500"
//                   />
//                 </div>
//               </div>

//               {/* PAYMENT METHODS */}
//               <h3 className="font-bold text-gray-800 text-sm mt-6 mb-3">
//                 Select Payment Method
//               </h3>

//               <div className="grid grid-cols-2 gap-3">
//                 {methods.map(({ name, icon: Icon, desc }) => (
//                   <button
//                     key={name}
//                     onClick={() => {
//                       setPaymentMethod(name);
//                       setError("");
//                     }}
//                     className={`p-4 rounded-xl border-2 text-left transition-all ${
//                       paymentMethod === name
//                         ? "border-orange-500 bg-orange-50"
//                         : "border-gray-100 hover:border-orange-200"
//                     }`}
//                   >
//                     <Icon
//                       size={24}
//                       className={
//                         paymentMethod === name
//                           ? "text-orange-600"
//                           : "text-gray-500"
//                       }
//                     />

//                     <p className="font-bold mt-3 text-gray-900">
//                       {name}
//                     </p>

//                     <p className="text-[10px] text-gray-400 mt-1">
//                       {desc}
//                     </p>
//                   </button>
//                 ))}
//               </div>

//               {/* UPI */}
//               {paymentMethod === "UPI" && (
//                 <div className="mt-5 p-4 border border-gray-100 rounded-xl space-y-4">

//                   <div>
//                     <p className="font-bold text-sm text-gray-800">
//                       Pay using UPI
//                     </p>

//                     <div className="grid grid-cols-4 gap-2 mt-3">
//                       {apps.map((app) => (
//                         <button
//                           key={app}
//                           onClick={() => setSelectedApp(app)}
//                           className={`p-2 rounded-lg border text-center transition ${
//                             selectedApp === app
//                               ? "border-orange-500 bg-orange-50"
//                               : "border-gray-100"
//                           }`}
//                         >
//                           <Smartphone
//                             size={20}
//                             className="mx-auto text-orange-500"
//                           />

//                           <p className="text-[9px] font-bold mt-2">
//                             {app}
//                           </p>
//                         </button>
//                       ))}
//                     </div>
//                   </div>

//                   <div>
//                     <label className="text-xs font-bold text-gray-600">
//                       Demo UPI ID
//                     </label>

//                     <input
//                       value={upiId}
//                       onChange={(e) => setUpiId(e.target.value)}
//                       placeholder="username@upi"
//                       className="w-full mt-2 p-3 border border-gray-200 rounded-xl outline-none focus:border-orange-500 text-sm"
//                     />
//                   </div>

//                   <div>
//                     <label className="text-xs font-bold text-gray-600">
//                       Simulation Result
//                     </label>

//                     <select
//                       value={paymentMode}
//                       onChange={(e) => setPaymentMode(e.target.value)}
//                       className="w-full p-3 mt-2 border rounded-xl text-sm outline-none focus:border-orange-500"
//                     >
//                       <option value="success">
//                         Simulate Successful Payment
//                       </option>

//                       <option value="failure">
//                         Simulate Failed Payment
//                       </option>

//                       <option value="cancel">
//                         Simulate Cancelled Payment
//                       </option>
//                     </select>
//                   </div>
//                 </div>
//               )}

//               {/* CARD */}
//               {paymentMethod === "Card" && (
//                 <div className="mt-5 p-4 border border-gray-100 rounded-xl space-y-3">

//                   <p className="font-bold text-sm text-gray-800">
//                     Card Information
//                   </p>

//                   <div className="bg-gradient-to-br from-gray-900 to-gray-700 rounded-xl p-4 text-white">
//                     <div className="flex justify-between">
//                       <CreditCard size={24} />

//                       <span className="text-xs font-bold">
//                         DEMO CARD
//                       </span>
//                     </div>

//                     <p className="text-lg tracking-widest mt-6">
//                       {cardNumber || "•••• •••• •••• ••••"}
//                     </p>

//                     <div className="flex justify-between mt-4 text-[10px]">
//                       <span>
//                         {cardName || "CARDHOLDER NAME"}
//                       </span>

//                       <span>{expiry || "MM/YY"}</span>
//                     </div>
//                   </div>

//                   <input
//                     value={cardName}
//                     onChange={(e) => setCardName(e.target.value)}
//                     placeholder="Cardholder Name"
//                     className="w-full p-3 border rounded-xl text-sm outline-none focus:border-orange-500"
//                   />

//                   <input
//                     value={cardNumber}
//                     onChange={(e) =>
//                       setCardNumber(formatCard(e.target.value))
//                     }
//                     placeholder="4242 4242 4242 4242"
//                     inputMode="numeric"
//                     className="w-full p-3 border rounded-xl text-sm outline-none focus:border-orange-500"
//                   />

//                   <div className="grid grid-cols-2 gap-3">
//                     <input
//                       value={expiry}
//                       onChange={(e) =>
//                         setExpiry(formatExpiry(e.target.value))
//                       }
//                       placeholder="MM/YY"
//                       className="p-3 border rounded-xl text-sm outline-none focus:border-orange-500"
//                     />

//                     <input
//                       value={cvv}
//                       onChange={(e) =>
//                         setCvv(
//                           e.target.value
//                             .replace(/\D/g, "")
//                             .slice(0, 4)
//                         )
//                       }
//                       placeholder="CVV"
//                       type="password"
//                       className="p-3 border rounded-xl text-sm outline-none focus:border-orange-500"
//                     />
//                   </div>

//                   <p className="text-[10px] text-gray-400">
//                     Fictional details only. Never enter real card details.
//                   </p>
//                 </div>
//               )}

//               {/* CASH */}
//               {paymentMethod === "Cash" && (
//                 <div className="mt-5 bg-blue-50 border border-blue-100 p-4 rounded-xl">
//                   <div className="flex items-center gap-2 text-blue-800">
//                     <Banknote size={22} />

//                     <p className="font-bold text-sm">
//                       Cash on Counter
//                     </p>
//                   </div>

//                   <p className="text-xs text-blue-700 mt-2 leading-relaxed">
//                     Your order will be created with payment pending.
//                     Staff must verify cash collection before marking
//                     it as paid.
//                   </p>
//                 </div>
//               )}

//               <ErrorMessage />

//               {/* PAYMENT BUTTON */}
//               <button
//                 disabled={isBusy}
//                 onClick={validateCheckout}
//                 className="w-full mt-6 py-4 bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white rounded-xl font-black flex justify-center items-center gap-2 transition shadow-lg shadow-orange-100"
//               >
//                 {paymentMethod === "Cash" ? (
//                   <>
//                     <CheckCircle2 size={19} />
//                     Place Cash Order
//                   </>
//                 ) : (
//                   <>
//                     <ShieldCheck size={19} />
//                     Pay {displayMoney(validTotal)}
//                   </>
//                 )}
//               </button>

//               <div className="flex justify-center items-center gap-2 mt-4 text-gray-400">
//                 <LockKeyhole size={12} />

//                 <p className="text-[9px]">
//                   DEMO ONLY · No actual payment transaction
//                 </p>
//               </div>
//             </div>
//           </motion.div>
//         </motion.div>
//       )}

//       {/* OTP */}
//       {step === "otp" && (
//         <motion.div
//           key="otp"
//           initial={{ opacity: 0, scale: 0.95 }}
//           animate={{ opacity: 1, scale: 1 }}
//           className="fixed inset-0 z-[110] bg-black/70 backdrop-blur-md flex items-center justify-center p-4"
//         >
//           <div className="bg-white rounded-3xl p-7 w-full max-w-md">

//             <button
//               onClick={resetPayment}
//               className="flex items-center gap-2 text-gray-500 text-sm font-bold"
//             >
//               <ArrowLeft size={17} />
//               Back
//             </button>

//             <div className="bg-orange-50 p-5 rounded-full w-fit mx-auto mt-7">
//               <ShieldCheck
//                 size={42}
//                 className="text-orange-500"
//               />
//             </div>

//             <h2 className="text-2xl font-black text-center mt-5">
//               Verify Demo OTP
//             </h2>

//             <p className="text-sm text-gray-500 text-center mt-2">
//               Enter your fictional verification code.
//             </p>

//             <p className="text-orange-600 font-black text-center mt-5">
//               Demo OTP: 123456
//             </p>

//             <input
//               value={otp}
//               onChange={(e) =>
//                 setOtp(
//                   e.target.value.replace(/\D/g, "").slice(0, 6)
//                 )
//               }
//               placeholder="Enter 6-digit OTP"
//               maxLength={6}
//               inputMode="numeric"
//               className="w-full p-4 mt-5 border rounded-xl text-center text-2xl tracking-[10px] outline-none focus:border-orange-500"
//             />

//             <ErrorMessage />

//             <button
//               onClick={verifyOtp}
//               disabled={isBusy}
//               className="w-full mt-5 py-4 bg-orange-500 hover:bg-orange-600 text-white rounded-xl font-black disabled:opacity-60"
//             >
//               Verify & Continue
//             </button>
//           </div>
//         </motion.div>
//       )}

//       {/* PROCESSING */}
//       {step === "processing" && (
//         <motion.div
//           key="processing"
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           className="fixed inset-0 z-[120] bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
//         >
//           <div className="bg-white rounded-3xl p-8 md:p-10 text-center w-full max-w-sm">

//             <div className="relative w-20 h-20 mx-auto">
//               <div className="absolute inset-0 border-4 border-orange-100 rounded-full" />

//               <div className="absolute inset-0 border-4 border-orange-500 border-t-transparent rounded-full animate-spin" />

//               <Wallet
//                 size={32}
//                 className="absolute inset-0 m-auto text-orange-500"
//               />
//             </div>

//             <h2 className="text-2xl font-black mt-7">
//               Processing Payment
//             </h2>

//             <p className="text-sm text-gray-500 mt-3">
//               Please wait while we process your demo checkout.
//             </p>

//             <p className="text-xs text-orange-600 font-bold mt-6">
//               Please don't close this window.
//             </p>
//           </div>
//         </motion.div>
//       )}

//       {/* FAILED */}
//       {step === "failed" && (
//         <motion.div
//           key="failed"
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           className="fixed inset-0 z-[130] bg-black/70 backdrop-blur-md flex items-center justify-center p-4"
//         >
//           <div className="bg-white p-8 rounded-3xl text-center w-full max-w-sm">

//             <div className="bg-red-50 p-5 rounded-full w-fit mx-auto">
//               <AlertCircle
//                 size={45}
//                 className="text-red-500"
//               />
//             </div>

//             <h2 className="text-2xl font-black mt-5">
//               Payment Failed
//             </h2>

//             <p className="text-sm text-gray-500 mt-2">
//               Your demo payment could not be completed.
//               No payment was collected.
//             </p>

//             {error && (
//               <p className="text-red-500 text-xs mt-3">
//                 {error}
//               </p>
//             )}

//             <button
//               onClick={resetPayment}
//               className="w-full mt-7 bg-orange-500 hover:bg-orange-600 text-white rounded-xl py-4 font-black flex items-center justify-center gap-2"
//             >
//               <RefreshCw size={17} />
//               Try Again
//             </button>

//             <button
//               onClick={closeModal}
//               className="mt-4 text-gray-500 text-sm font-bold"
//             >
//               Cancel Checkout
//             </button>
//           </div>
//         </motion.div>
//       )}

//       {/* SUCCESS */}
//       {step === "success" && result && (
//         <motion.div
//           key="success"
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           className="fixed inset-0 z-[140] bg-gray-50 overflow-y-auto"
//         >
//           <div className="min-h-screen flex items-center justify-center p-4">

//             <motion.div
//               initial={{ opacity: 0, scale: 0.9, y: 25 }}
//               animate={{ opacity: 1, scale: 1, y: 0 }}
//               transition={{ type: "spring", duration: 0.7 }}
//               className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden my-auto"
//             >

//               {/* SUCCESS HEADER */}
//               <div
//                 className={`px-6 pt-10 pb-14 text-center text-white relative overflow-hidden ${
//                   result.status === "PAID"
//                     ? "bg-gradient-to-br from-green-500 to-emerald-600"
//                     : "bg-gradient-to-br from-blue-500 to-blue-700"
//                 }`}
//               >
//                 <div className="absolute w-64 h-64 bg-white/10 rounded-full -top-32 -right-20" />

//                 <motion.div
//                   initial={{ scale: 0 }}
//                   animate={{ scale: 1 }}
//                   transition={{ type: "spring", delay: 0.2 }}
//                   className="relative mx-auto w-20 h-20 bg-white rounded-full flex items-center justify-center"
//                 >
//                   {result.status === "PAID" ? (
//                     <CheckCircle2
//                       size={55}
//                       className="text-green-500"
//                     />
//                   ) : (
//                     <Clock
//                       size={48}
//                       className="text-blue-500"
//                     />
//                   )}
//                 </motion.div>

//                 <h1 className="text-2xl font-black mt-5 relative">
//                   {result.status === "PAID"
//                     ? "Payment Successful!"
//                     : "Order Placed!"}
//                 </h1>

//                 <p className="text-white/80 text-sm mt-2 relative">
//                   {result.status === "PAID"
//                     ? "Your demo payment has been confirmed."
//                     : "Your cash payment is pending verification."}
//                 </p>

//                 <p className="text-white/80 text-xs mt-5">
//                   Amount
//                 </p>

//                 <h2 className="text-4xl font-black mt-1">
//                   {displayMoney(result.amount)}
//                 </h2>
//               </div>

//               {/* TRANSACTION DETAILS */}
//               <div className="px-6 -mt-7 relative">

//                 <div className="bg-white rounded-2xl shadow-lg border p-5">

//                   <div className="flex justify-between items-center">
//                     <div>
//                       <p className="text-xs text-gray-400">
//                         Order Reference
//                       </p>

//                       <p className="font-black mt-1 text-gray-900">
//                         #{result.orderId}
//                       </p>
//                     </div>

//                     <div className="bg-green-50 text-green-600 p-3 rounded-xl">
//                       <Receipt size={22} />
//                     </div>
//                   </div>

//                   <div className="border-t border-dashed my-5" />

//                   <div className="space-y-4">

//                     <div className="flex justify-between gap-3 items-center">
//                       <span className="text-xs text-gray-500">
//                         Transaction ID
//                       </span>

//                       <button
//                         onClick={copyTransaction}
//                         className="text-xs font-bold flex items-center gap-1 text-gray-800"
//                       >
//                         <span className="truncate max-w-[125px]">
//                           {result.transactionId}
//                         </span>

//                         {result.transactionId !== "Pending Verification" && (
//                           <Copy size={13} />
//                         )}

//                         {copied && (
//                           <span className="text-green-600">
//                             Copied
//                           </span>
//                         )}
//                       </button>
//                     </div>

//                     <div className="flex justify-between">
//                       <span className="text-xs text-gray-500">
//                         Payment Method
//                       </span>

//                       <span className="text-xs font-bold">
//                         {result.paymentMethod}
//                       </span>
//                     </div>

//                     <div className="flex justify-between items-center">
//                       <span className="text-xs text-gray-500">
//                         Payment Status
//                       </span>

//                       <span
//                         className={`text-[10px] px-3 py-1 rounded-full font-black ${
//                           result.status === "PAID"
//                             ? "bg-green-50 text-green-700"
//                             : "bg-yellow-50 text-yellow-700"
//                         }`}
//                       >
//                         {result.status}
//                       </span>
//                     </div>

//                     <div className="flex justify-between">
//                       <span className="text-xs text-gray-500">
//                         Date & Time
//                       </span>

//                       <span className="text-xs font-bold">
//                         {new Date().toLocaleString("en-IN")}
//                       </span>
//                     </div>

//                   </div>
//                 </div>
//               </div>

//               {/* ORDER CONFIRMATION */}
//               <div className="px-6 mt-5">
//                 <div className="bg-orange-50 border border-orange-100 rounded-2xl p-4">

//                   <div className="flex items-center gap-3">

//                     <div className="bg-orange-100 p-3 rounded-xl text-orange-600">
//                       <Utensils size={22} />
//                     </div>

//                     <div>
//                       <p className="font-black text-sm text-gray-900">
//                         {result.status === "PAID"
//                           ? "Demo Order Confirmed!"
//                           : "Awaiting Cash Verification"}
//                       </p>

//                       <p className="text-xs text-gray-500 mt-1">
//                         {result.status === "PAID"
//                           ? "Your order is awaiting restaurant processing."
//                           : "Staff will verify your payment at the counter."}
//                       </p>
//                     </div>

//                   </div>

//                   <div className="flex items-center gap-2 mt-4 text-xs font-bold text-orange-700">
//                     <Clock size={15} />
//                     Track your order for live updates
//                   </div>
//                 </div>
//               </div>

//               {/* ACTION BUTTONS */}
//               <div className="p-6 space-y-3">

//                 <button
//                   onClick={handleViewOrder}
//                   className="w-full bg-gray-900 hover:bg-black text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition"
//                 >
//                   <ShoppingBag size={19} />
//                   View My Order
//                   <ArrowRight size={18} />
//                 </button>

//                 <button
//                   onClick={handleContinue}
//                   className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition"
//                 >
//                   <Home size={18} />
//                   Continue Shopping
//                 </button>

//                 <div className="text-center pt-2">
//                   <p className="text-[10px] text-gray-400 flex justify-center items-center gap-2">
//                     <ShieldCheck size={14} />
//                     CampusBite Demo Checkout
//                   </p>
//                 </div>

//               </div>
//             </motion.div>
//           </div>
//         </motion.div>
//       )}

//     </AnimatePresence>
//   );
// };



  // ----------------------------------------------------------
  // MAIN LAYOUT
  // ----------------------------------------------------------

  const navigation = role === "staff" ? navStaff : navStudent;

  const pageTitles = {
    dashboard: "Dashboard",
    menu: "Explore Menu",
    cart: "My Cart",
    orders: "Orders",
    profile: "My Profile",
    billing: "Billing Counter",
    preparation: "Preparation Counter",
    inventory: "Inventory",
    analytics: "Analytics",
    tables: "Tables & QR",
  };

  return (
    <div className="min-h-screen bg-[#f8f9fc] text-gray-900 flex">
      {/* MOBILE SIDEBAR OVERLAY */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`fixed z-50 inset-y-0 left-0 w-[265px] bg-[#171923] text-white flex flex-col transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="h-20 px-6 flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-500 flex items-center justify-center">
              <Utensils size={22} />
            </div>
            <div>
              <h1 className="font-black text-xl tracking-tight">CampusBite</h1>
              <p className="text-[10px] text-gray-400 tracking-widest">
                SMART CANTEEN
              </p>
            </div>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-gray-400"
          >
            <X />
          </button>
        </div>

        <div className="p-5">
          <div className="bg-white/5 rounded-xl p-3 flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-500/20 text-orange-400 rounded-xl flex items-center justify-center font-bold">
              {currentUser.name.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="font-semibold text-sm truncate">
                {currentUser.name}
              </p>
              <p className="text-xs text-gray-400 capitalize">{role} account</p>
            </div>
          </div>
        </div>

        <div className="px-6 text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-3">
          Workspace
        </div>
        <nav className="px-3 space-y-1 flex-1 overflow-y-auto">
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.page}
                onClick={() => {
                  setPage(item.page);
                  setSelectedOrder(null);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm transition ${page === item.page ? "bg-orange-500 text-white shadow-lg shadow-orange-900/20" : "text-gray-400 hover:text-white hover:bg-white/5"}`}
              >
                <span className="flex items-center gap-3">
                  <Icon size={18} />
                  {item.name}
                </span>
                {item.count > 0 && (
                  <span className="bg-white text-orange-600 text-[10px] rounded-full px-2 py-0.5 font-bold">
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10 space-y-2">
          <button
            onClick={() => {
              if (role === "student") {
                setAuthForm({ name: "", email: "", password: "", phone: "" });
                setStaffLoginError("");
                setStaffLoginOpen(true);
                setSidebarOpen(false);
                return;
              }
              setRole("student");
              setPage("dashboard");
              setSelectedOrder(null);
            }}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs text-orange-300 bg-orange-500/10 hover:bg-orange-500/20"
          >
            <RefreshCw size={16} /> Switch to{" "}
            {role === "student" ? "Staff" : "Student"} demo
          </button>
          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-gray-400 hover:text-red-400 hover:bg-red-500/10"
          >
            <LogOut size={17} /> Sign out
          </button>
          <p className="text-center text-[10px] text-gray-600 pt-2">
            CampusBite Demo v1.0
          </p>
        </div>
      </aside>

      {/* MAIN */}
      <main className="flex-1 min-w-0 lg:ml-[265px]">
        {/* TOPBAR */}
        <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-xl border-b border-gray-100 h-20 px-4 md:px-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl bg-gray-100"
            >
              <Menu size={20} />
            </button>
            <div>
              <p className="text-xs text-gray-400">CampusBite / {role}</p>
              <h2 className="font-bold text-lg">
                {pageTitles[page] || "Dashboard"}
              </h2>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="w-10 h-10 rounded-xl border border-gray-200 bg-white text-gray-600 flex items-center justify-center"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? "☀" : "◐"}
            </button>
            <div className="relative">
              <button
                onClick={() => setNotificationOpen((value) => !value)}
                className="w-10 h-10 rounded-xl border border-gray-200 bg-white text-gray-600 flex items-center justify-center relative"
                aria-label="Notifications"
              >
                <Bell size={18} />
                <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-orange-500" />
              </button>
              {notificationOpen && (
                <div className="absolute right-0 mt-3 w-80 max-w-[calc(100vw-2rem)] bg-white rounded-2xl border border-gray-100 shadow-xl p-3 z-50">
                  <p className="font-bold px-2 py-2">Demo notifications</p>
                  {[
                    ["Your latest order status was updated", "2 min ago"],
                    ["A new menu item is available", "1 hour ago"],
                    ["Weekly canteen activity report is ready", "Yesterday"],
                  ].map(([text, time]) => (
                    <button
                      key={text}
                      onClick={() => setNotificationOpen(false)}
                      className="w-full text-left p-3 rounded-xl hover:bg-orange-50"
                    >
                      <p className="text-sm font-semibold text-gray-800">
                        {text}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">{time}</p>
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="hidden sm:block text-right">
              <p className="text-sm font-bold">{currentUser.name}</p>
              <p className="text-[10px] text-gray-400 capitalize">{role}</p>
            </div>
            <button
              onClick={() => setPage("profile")}
              className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 font-black flex items-center justify-center"
            >
              {currentUser.name.charAt(0).toUpperCase()}
            </button>
          </div>
        </header>

        <div className="p-4 md:p-7 xl:p-9 max-w-[1600px] mx-auto">
          {page === "dashboard" &&
            (role === "staff" ? <StaffDashboard /> : <StudentDashboard />)}
          {page === "menu" && role === "student" && <MenuPage />}
          {page === "cart" && role === "student" && <CartPage />}
          {page === "orders" && <OrdersPage />}
          {page === "profile" && <ProfilePage />}
          {page === "billing" && role === "staff" && <BillingPage />}
          {page === "preparation" && role === "staff" && <PreparationPage />}
          {page === "inventory" && role === "staff" && <InventoryPage />}
          {page === "analytics" && role === "staff" && <AnalyticsPage />}
          {page === "tables" && role === "staff" && <TablesPage />}
          {page !== "dashboard" && !navigation.some((n) => n.page === page) && (
            <Empty
              title="Page not found"
              desc="Choose a page from the sidebar."
            />
          )}
        </div>

        <footer className="px-7 py-6 border-t border-gray-100 text-center text-xs text-gray-400">
          © {new Date().getFullYear()} CampusBite · Smart College Canteen
          Management · Demo Version
        </footer>
      </main>

      {selectedFood && <FoodDetailsModal />}
      <TableQrModal />
      <InventoryFormModal />
      <ConfirmModal />

      {/* PAYMENT */}
      {showPayment && (
        <PaymentModal
          total={total}
          money={money}
          setShowPayment={setShowPayment}
          processPayment={processPayment}
          onViewOrder={() => setPage("orders")}
          onContinue={() => {
            setSelectedOrder(null);
            setPage("menu");
          }}
        />
      )}

      {/* TOAST */}
      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-[200] max-w-sm px-5 py-4 rounded-2xl shadow-2xl text-white flex items-center gap-3 animate-in slide-in-from-bottom-4 ${toast.type === "error" ? "bg-red-600" : "bg-gray-900"}`}
        >
          {toast.type === "error" ? (
            <AlertCircle size={20} />
          ) : (
            <CheckCircle2 size={20} />
          )}
          <p className="text-sm font-semibold">{toast.message}</p>
          <button onClick={() => setToast(null)}>
            <X size={16} />
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
