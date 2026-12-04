
import React, { useState } from "react";
import {
  X,
  Wallet,
  Smartphone,
  CreditCard,
  Banknote,
  ShieldCheck,
  CheckCircle2,
  ArrowLeft,
  Copy,
  ShoppingBag,
  Receipt,
  Clock,
  ArrowRight,
  Home,
  Utensils,
  AlertCircle,
  LockKeyhole,
} from "lucide-react";

import { motion, AnimatePresence } from "framer-motion";

const PaymentModal = ({
  total,
  money,
  setShowPayment,
  processPayment,
  loadingPayment = false,
  onViewOrder,
  onContinue,
}) => {
  const safeTotal = Number(total);
  const validTotal = Number.isFinite(safeTotal) && safeTotal >= 0
    ? safeTotal
    : 0;

  const displayMoney = (value) => {
    const amount = Number(value);
    return `₹${(Number.isFinite(amount) ? amount : 0).toFixed(2)}`;
  };

  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [paymentMode, setPaymentMode] = useState("success");

  const [upiId, setUpiId] = useState("");
  const [selectedApp, setSelectedApp] = useState("Google Pay");

  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");

  const [otp, setOtp] = useState("");
  const [step, setStep] = useState("checkout");

  const [error, setError] = useState("");
  const [processing, setProcessing] = useState(false);
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState(false);

  const apps = ["Google Pay", "PhonePe", "Paytm", "BHIM"];

  const formatCard = (value) =>
    value
      .replace(/\D/g, "")
      .slice(0, 16)
      .replace(/(.{4})/g, "$1 ")
      .trim();

  const formatExpiry = (value) => {
    const digits = value.replace(/\D/g, "").slice(0, 4);

    return digits.length > 2
      ? `${digits.slice(0, 2)}/${digits.slice(2)}`
      : digits;
  };

  const closeModal = () => {
    if (processing || loadingPayment) return;
    setShowPayment(false);
  };

  const validateCheckout = () => {
    setError("");

    if (!Number.isFinite(safeTotal) || validTotal <= 0) {
      setError("Invalid order amount. Please check your cart.");
      return;
    }

    if (paymentMethod === "UPI") {
      if (!/^[\w.-]+@[\w.-]+$/.test(upiId.trim())) {
        setError("Please enter a valid demo UPI ID.");
        return;
      }

      startPayment();
      return;
    }

    if (paymentMethod === "Card") {
      if (!cardName.trim()) {
        setError("Enter cardholder name.");
        return;
      }

      if (cardNumber.replace(/\s/g, "").length !== 16) {
        setError("Enter a valid 16-digit fictional card number.");
        return;
      }

      const [month, year] = expiry.split("/");

      if (
        !month ||
        !year ||
        Number(month) < 1 ||
        Number(month) > 12 ||
        year.length !== 2
      ) {
        setError("Enter a valid expiry date.");
        return;
      }

      if (!/^\d{3,4}$/.test(cvv)) {
        setError("Enter a valid demo CVV.");
        return;
      }

      setStep("otp");
      return;
    }

    if (paymentMethod === "Cash") {
      startPayment();
    }
  };

  const startPayment = async () => {
    if (processing || loadingPayment) return;

    setError("");
    setProcessing(true);
    setStep("processing");

    try {
      // Demo simulation only. No real payment transaction.
      await new Promise((resolve) => setTimeout(resolve, 1800));

      if (paymentMode === "cancel") {
        setStep("checkout");
        setError("Payment was cancelled. You can try again.");
        return;
      }

      if (paymentMode === "failure") {
        setStep("failed");
        return;
      }

      const transactionId = "TXN" + Date.now().toString().slice(-10);
      const orderId = "CB" + Date.now().toString().slice(-10);

      if (typeof processPayment === "function") {
        const response = await processPayment({
          paymentMethod,
          paymentStatus:
            paymentMethod === "Cash" ? "PAYMENT_PENDING" : "PAID",
          transactionId:
            paymentMethod === "Cash" ? null : transactionId,
          orderId,
          amount: validTotal,
          demo: true,
        });

        if (response === false || response?.success === false) {
          throw new Error("Order could not be confirmed.");
        }
      }

      setResult({
        amount: validTotal,
        orderId,
        transactionId:
          paymentMethod === "Cash"
            ? "Pending Verification"
            : transactionId,
        paymentMethod,
        status:
          paymentMethod === "Cash" ? "PAYMENT_PENDING" : "PAID",
      });

      setStep("success");
    } catch (err) {
      setError(err.message || "Something went wrong.");
      setStep("failed");
    } finally {
      setProcessing(false);
    }
  };

  const verifyOtp = () => {
    setError("");

    // Fictional OTP for local UI testing only.
    if (otp !== "123456") {
      setError("Invalid demo OTP. Please use 123456.");
      return;
    }

    startPayment();
  };

  const copyTransaction = async () => {
    if (
      !result?.transactionId ||
      result.transactionId === "Pending Verification"
    ) return;

    try {
      await navigator.clipboard.writeText(result.transactionId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError("Unable to copy transaction ID.");
    }
  };

  const resetPayment = () => {
    setStep("checkout");
    setError("");
    setOtp("");
    setProcessing(false);
  };

  const handleContinue = () => {
    setShowPayment(false);
    if (onContinue) onContinue(result);
  };

  const handleViewOrder = () => {
    setShowPayment(false);
    if (onViewOrder) onViewOrder(result);
  };

  const methods = [
    {
      name: "UPI",
      icon: Smartphone,
      description: "Instant payment",
    },
    {
      name: "Card",
      icon: CreditCard,
      description: "Debit / Credit",
    },
    {
      name: "Cash",
      icon: Banknote,
      description: "At billing counter",
    },
  ];

  return (
    <AnimatePresence mode="wait">

      {/* CHECKOUT */}
      {step === "checkout" && (
        <motion.div
          key="checkout"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-md flex items-center justify-center p-3 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 25 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            className="bg-white w-full max-w-lg rounded-[28px] shadow-2xl overflow-hidden my-auto"
          >
            {/* Header */}
            <div className="p-6 flex items-center justify-between border-b">
              <div>
                <p className="text-orange-600 text-[10px] font-black uppercase tracking-[2px]">
                  CampusBite Checkout
                </p>
                <h2 className="text-2xl font-black text-gray-900 mt-1">
                  Payment Method
                </h2>
                <p className="text-xs text-gray-400 mt-1">
                  Choose your preferred payment option
                </p>
              </div>

              <button
                onClick={closeModal}
                className="p-3 rounded-xl bg-gray-100 hover:bg-gray-200"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6">
              {/* Amount */}
              <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl p-5 text-white shadow-lg">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-orange-100 text-xs font-medium">
                      Total Amount Payable
                    </p>
                    <h1 className="text-4xl font-black mt-2">
                      {displayMoney(validTotal)}
                    </h1>
                  </div>
                  <div className="bg-white/20 p-4 rounded-2xl">
                    <Wallet size={30} />
                  </div>
                </div>

                <div className="border-t border-white/20 mt-5 pt-3 flex justify-between text-xs">
                  <span>CampusBite Order</span>
                  <span>Secure Demo Checkout</span>
                </div>
              </div>

              {/* Methods */}
              <h3 className="font-black text-gray-800 mt-7 mb-3">
                Select Payment Method
              </h3>

              <div className="grid grid-cols-3 gap-3">
                {methods.map(({ name, icon: Icon, description }) => (
                  <button
                    key={name}
                    onClick={() => {
                      setPaymentMethod(name);
                      setError("");
                    }}
                    className={`p-4 rounded-2xl border-2 transition-all ${
                      paymentMethod === name
                        ? "border-orange-500 bg-orange-50 shadow-sm"
                        : "border-gray-100 hover:border-orange-200"
                    }`}
                  >
                    <Icon
                      size={27}
                      className={`mx-auto ${
                        paymentMethod === name
                          ? "text-orange-600"
                          : "text-gray-400"
                      }`}
                    />
                    <p className="font-black text-sm mt-3">{name}</p>
                    <p className="text-[9px] text-gray-400 mt-1">
                      {description}
                    </p>
                  </button>
                ))}
              </div>

              {/* UPI */}
              {paymentMethod === "UPI" && (
                <div className="mt-6 space-y-4">
                  <div>
                    <p className="font-black text-sm text-gray-800 mb-3">
                      Pay using UPI
                    </p>

                    <div className="grid grid-cols-4 gap-2">
                      {apps.map((app) => (
                        <button
                          key={app}
                          onClick={() => setSelectedApp(app)}
                          className={`rounded-xl border p-3 text-center ${
                            selectedApp === app
                              ? "border-orange-500 bg-orange-50"
                              : "border-gray-100"
                          }`}
                        >
                          <Smartphone
                            size={22}
                            className="mx-auto text-orange-500"
                          />
                          <p className="text-[10px] font-bold mt-2">
                            {app}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-600">
                      Demo UPI ID
                    </label>
                    <input
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="username@upi"
                      className="w-full mt-2 p-4 border border-gray-200 rounded-xl outline-none focus:border-orange-500 text-sm"
                    />
                  </div>

                  <div className="bg-orange-50 rounded-xl p-4">
                    <p className="text-xs font-black text-orange-800">
                      Payment Simulation
                    </p>

                    <select
                      value={paymentMode}
                      onChange={(e) => setPaymentMode(e.target.value)}
                      className="w-full mt-3 p-3 rounded-lg bg-white border text-sm"
                    >
                      <option value="success">Successful Payment</option>
                      <option value="failure">Failed Payment</option>
                      <option value="cancel">Cancel Payment</option>
                    </select>
                  </div>
                </div>
              )}

              {/* CARD */}
              {paymentMethod === "Card" && (
                <div className="mt-6 space-y-3">
                  <p className="font-black text-sm text-gray-800">
                    Card Information
                  </p>

                  <div className="bg-gradient-to-br from-gray-900 to-gray-700 rounded-2xl p-5 text-white">
                    <div className="flex justify-between">
                      <CreditCard size={27} />
                      <span className="font-black text-lg">CARD</span>
                    </div>

                    <p className="text-xl tracking-widest mt-7">
                      {cardNumber || "•••• •••• •••• ••••"}
                    </p>

                    <div className="flex justify-between mt-5 text-xs">
                      <span>{cardName || "CARDHOLDER NAME"}</span>
                      <span>{expiry || "MM/YY"}</span>
                    </div>
                  </div>

                  <input
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                    placeholder="Cardholder Name"
                    className="w-full p-3 border rounded-xl text-sm"
                  />

                  <input
                    value={cardNumber}
                    onChange={(e) =>
                      setCardNumber(formatCard(e.target.value))
                    }
                    placeholder="4242 4242 4242 4242"
                    inputMode="numeric"
                    className="w-full p-3 border rounded-xl text-sm"
                  />

                  <div className="grid grid-cols-2 gap-3">
                    <input
                      value={expiry}
                      onChange={(e) =>
                        setExpiry(formatExpiry(e.target.value))
                      }
                      placeholder="MM/YY"
                      className="p-3 border rounded-xl text-sm"
                    />

                    <input
                      value={cvv}
                      onChange={(e) =>
                        setCvv(e.target.value.replace(/\D/g, "").slice(0, 4))
                      }
                      placeholder="CVV"
                      type="password"
                      className="p-3 border rounded-xl text-sm"
                    />
                  </div>

                  <p className="text-[10px] text-gray-400">
                    Fictional card details only. Never enter real card details.
                  </p>
                </div>
              )}

              {/* CASH */}
              {paymentMethod === "Cash" && (
                <div className="mt-6 p-5 bg-blue-50 rounded-2xl border border-blue-100">
                  <Banknote size={32} className="text-blue-600" />
                  <h3 className="font-black text-blue-900 mt-3">
                    Cash at Billing Counter
                  </h3>
                  <p className="text-xs text-blue-700 mt-2 leading-relaxed">
                    Your order will be created with payment pending status.
                    Staff must verify cash collection before marking it paid.
                  </p>
                </div>
              )}

              {/* Error */}
              {error && (
                <div className="mt-4 p-3 bg-red-50 text-red-600 rounded-xl text-xs font-bold flex gap-2 items-center">
                  <AlertCircle size={17} />
                  {error}
                </div>
              )}

              {/* Pay Button */}
              <button
                onClick={validateCheckout}
                disabled={processing || loadingPayment}
                className="w-full mt-6 py-4 bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white rounded-xl font-black flex items-center justify-center gap-2 shadow-lg shadow-orange-100 transition"
              >
                <ShieldCheck size={19} />
                {paymentMethod === "Cash"
                  ? "Place Cash Order"
                  : `Pay ${displayMoney(validTotal)}`}
              </button>

              <div className="flex justify-center items-center gap-2 mt-4 text-gray-400">
                <LockKeyhole size={13} />
                <p className="text-[9px]">
                  DEMO ONLY · No actual payment transaction
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* OTP */}
      {step === "otp" && (
        <motion.div
          key="otp"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="fixed inset-0 z-[110] bg-black/70 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-3xl p-7 w-full max-w-md text-center">
            <button
              onClick={resetPayment}
              className="flex items-center gap-2 text-gray-500 text-sm font-bold"
            >
              <ArrowLeft size={17} /> Back
            </button>

            <div className="bg-orange-50 p-5 rounded-full w-fit mx-auto mt-7">
              <ShieldCheck size={42} className="text-orange-500" />
            </div>

            <h2 className="text-2xl font-black mt-5">Verify Demo OTP</h2>
            <p className="text-sm text-gray-500 mt-2">
              Enter the fictional verification code.
            </p>

            <p className="text-orange-600 font-black mt-5">
              Demo OTP: 123456
            </p>

            <input
              value={otp}
              onChange={(e) =>
                setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
              }
              placeholder="Enter 6-digit OTP"
              maxLength={6}
              className="w-full p-4 mt-5 border rounded-xl text-center text-2xl tracking-[10px]"
            />

            {error && (
              <p className="text-red-500 text-xs mt-3">{error}</p>
            )}

            <button
              onClick={verifyOtp}
              disabled={processing || loadingPayment}
              className="w-full mt-5 py-4 bg-orange-500 text-white rounded-xl font-black disabled:opacity-60"
            >
              Verify & Continue
            </button>
          </div>
        </motion.div>
      )}

      {/* PROCESSING */}
      {step === "processing" && (
        <motion.div
          key="processing"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-[120] bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-3xl p-10 text-center w-full max-w-sm">
            <div className="relative w-24 h-24 mx-auto">
              <div className="absolute inset-0 border-4 border-orange-100 rounded-full" />
              <div className="absolute inset-0 border-4 border-orange-500 border-t-transparent rounded-full animate-spin" />
              <Wallet size={35} className="absolute inset-0 m-auto text-orange-500" />
            </div>

            <h2 className="text-2xl font-black mt-7">
              Processing Payment
            </h2>
            <p className="text-sm text-gray-500 mt-3">
              Please wait while we process your demo checkout.
            </p>
            <p className="text-xs text-orange-600 font-bold mt-6">
              Please don't close this window.
            </p>
          </div>
        </motion.div>
      )}

      {/* FAILED */}
      {step === "failed" && (
        <motion.div
          key="failed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-[130] bg-black/70 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div className="bg-white p-8 rounded-3xl text-center w-full max-w-sm">
            <div className="bg-red-50 p-5 rounded-full w-fit mx-auto">
              <AlertCircle size={45} className="text-red-500" />
            </div>

            <h2 className="text-2xl font-black mt-5">Payment Failed</h2>
            <p className="text-sm text-gray-500 mt-2">
              Your demo payment could not be completed. No payment was collected.
            </p>

            {error && (
              <p className="text-red-500 text-xs mt-3">{error}</p>
            )}

            <button
              onClick={resetPayment}
              className="w-full mt-7 bg-orange-500 text-white rounded-xl py-4 font-black"
            >
              Try Again
            </button>

            <button
              onClick={closeModal}
              className="mt-4 text-gray-500 text-sm font-bold"
            >
              Cancel Checkout
            </button>
          </div>
        </motion.div>
      )}

      {/* SUCCESS */}
      {step === "success" && result && (
        <motion.div
          key="success"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-[140] bg-[#f8fafc] overflow-y-auto"
        >
          <div className="min-h-screen flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: "spring", duration: 0.7 }}
              className="w-full max-w-md bg-white rounded-[32px] shadow-2xl overflow-hidden my-auto"
            >
              {/* Success Header */}
              <div
                className={`px-6 pt-12 pb-16 text-center text-white relative overflow-hidden ${
                  result.status === "PAID"
                    ? "bg-gradient-to-br from-green-500 to-emerald-600"
                    : "bg-gradient-to-br from-blue-500 to-blue-700"
                }`}
              >
                <div className="absolute w-64 h-64 bg-white/10 rounded-full -top-32 -right-20" />
                <div className="absolute w-48 h-48 bg-white/10 rounded-full -bottom-24 -left-16" />

                <motion.div
                  initial={{ scale: 0, rotate: -30 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", delay: 0.2 }}
                  className="relative mx-auto w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-xl"
                >
                  {result.status === "PAID" ? (
                    <CheckCircle2 size={65} className="text-green-500" />
                  ) : (
                    <Clock size={55} className="text-blue-500" />
                  )}
                </motion.div>

                <h1 className="text-3xl font-black mt-6 relative">
                  {result.status === "PAID"
                    ? "Payment Successful!"
                    : "Order Placed!"}
                </h1>

                <p className="text-white/80 text-sm mt-2 relative">
                  {result.status === "PAID"
                    ? "Your demo payment has been confirmed."
                    : "Your cash payment is pending verification."}
                </p>

                <p className="text-white/80 text-xs mt-6">
                  {result.status === "PAID" ? "Demo Amount" : "Order Amount"}
                </p>

                <h2 className="text-4xl font-black mt-2">
                  {displayMoney(result.amount)}
                </h2>
              </div>

              {/* Transaction Details */}
              <div className="px-6 -mt-8 relative">
                <div className="bg-white rounded-2xl shadow-lg border p-5">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-xs text-gray-400">Order Reference</p>
                      <p className="font-black mt-1">#{result.orderId}</p>
                    </div>

                    <div className="bg-green-50 text-green-600 p-3 rounded-xl">
                      <Receipt size={23} />
                    </div>
                  </div>

                  <div className="border-t border-dashed my-5" />

                  <div className="space-y-4">
                    <div className="flex justify-between gap-3 items-center">
                      <span className="text-xs text-gray-500">
                        Transaction ID
                      </span>

                      <button
                        onClick={copyTransaction}
                        className="text-xs font-bold flex gap-1 items-center text-gray-800"
                      >
                        <span className="truncate max-w-[145px]">
                          {result.transactionId}
                        </span>
                        <Copy size={13} />
                        {copied && <span className="text-green-600">Copied</span>}
                      </button>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-xs text-gray-500">Payment Method</span>
                      <span className="text-xs font-bold">
                        {result.paymentMethod}
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-xs text-gray-500">Payment Status</span>
                      <span
                        className={`text-[10px] px-3 py-1 rounded-full font-black ${
                          result.status === "PAID"
                            ? "bg-green-50 text-green-700"
                            : "bg-yellow-50 text-yellow-700"
                        }`}
                      >
                        {result.status}
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-xs text-gray-500">Date & Time</span>
                      <span className="text-xs font-bold">
                        {new Date().toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Order Confirmation */}
              <div className="px-6 mt-6">
                <div className="bg-orange-50 border border-orange-100 rounded-2xl p-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-orange-100 p-3 rounded-xl text-orange-600">
                      <Utensils size={24} />
                    </div>

                    <div>
                      <p className="font-black text-sm text-gray-900">
                        {result.status === "PAID"
                          ? "Demo Order Confirmed!"
                          : "Awaiting Cash Verification"}
                      </p>

                      <p className="text-xs text-gray-500 mt-1">
                        {result.status === "PAID"
                          ? "Your order is awaiting restaurant processing."
                          : "Staff will verify your payment at the counter."}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mt-4 text-xs font-bold text-orange-700">
                    <Clock size={15} />
                    Track your order for live updates
                  </div>
                </div>
              </div>

              {/* Buttons */}
              <div className="p-6 space-y-3">
                <button
                  onClick={handleViewOrder}
                  className="w-full bg-gray-900 hover:bg-black text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2"
                >
                  <ShoppingBag size={19} />
                  View My Order
                  <ArrowRight size={18} />
                </button>

                <button
                  onClick={handleContinue}
                  className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 py-4 rounded-xl font-bold flex items-center justify-center gap-2"
                >
                  <Home size={18} />
                  Continue Shopping
                </button>

                <div className="text-center pt-3">
                  <p className="text-[10px] text-gray-400 flex justify-center items-center gap-2">
                    <ShieldCheck size={14} />
                    CampusBite Demo Checkout
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}

    </AnimatePresence>
  );
};

export default PaymentModal;
