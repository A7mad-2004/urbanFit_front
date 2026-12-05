"use client";
import { useState } from "react";
import Link from "next/link";
import axios from "axios";

interface CartSummaryProps {
  itemsCount: number;
  total: number;
  onCheckout: (address: string, couponCode: string) => void;
}

export default function CartSummary({
  itemsCount,
  total,
  onCheckout,
}: CartSummaryProps) {
  const [address, setAddress] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [couponCode, setCouponCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [newTotal, setNewTotal] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  const applyCoupon = async () => {
    setError("");
    setSuccess("");
    setDiscount(0);
    setNewTotal(null);

    if (!couponCode.trim()) {
      setError("يرجى إدخال كود الخصم");
      return;
    }

   

    setLoading(true);

    try {
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/applycoupon`,
        {
          coupon_code: couponCode.trim(),
          total: total,
        },
        {
         withCredentials : true
        },
      );

      if (res.data.valid) {
        setSuccess(res.data.message);
        setDiscount(res.data.discount);
        setNewTotal(res.data.new_total);
      }
    } catch (error: any) {
      const message =
        error.response?.data?.message ||
        "حدث خطأ، حاول مرة أخرى";

      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="cart-summary">
      <div className="summary-left">
        <div className="summary-item">
          <span>عدد المنتجات:</span>
          <strong>{itemsCount}</strong>
        </div>

        <div className="summary-item">
          <span>الإجمالي الفرعي:</span>
          <strong>{total.toFixed(2)} شيكل</strong>
        </div>

        <div className="summary-item">
          <span>الشحن:</span>
          <strong style={{ color: "#059669" }}>مجاني</strong>
        </div>

        {discount > 0 && (
          <div className="summary-item">
            <span>الخصم:</span>
            <strong style={{ color: "#059669" }}>
              -{discount.toFixed(2)} شيكل
            </strong>
          </div>
        )}

        <div className="summary-total">
          <span>الإجمالي الكلي:</span>
          <strong>
            {(newTotal !== null ? newTotal : total).toFixed(2)} شيكل
          </strong>
        </div>
        {error && (
          <div
            style={{
              marginTop: "10px",
              color: "#f5576c",
              fontSize: "0.85rem",
              fontWeight: "bold",
            }}
          >
            <i className="fas fa-exclamation-circle"></i> {error}
          </div>
        )}

        {success && (
          <div
            style={{
              marginTop: "10px",
              color: "#059669",
              fontSize: "0.85rem",
              fontWeight: "bold",
            }}
          >
            <i className="fas fa-check-circle"></i> {success}
          </div>
        )}
      </div>

      <div className="summary-right">
        <Link href="/User/landing" className="btn-continue">
          <i className="fas fa-arrow-right"></i> متابعة التسوق
        </Link>

        <div className="coupon-box">
          <textarea
            className="address-input"
            placeholder="ادخل عنوانك بالتفصيل (المدينة، الحي، الشارع...)"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />

          <input
            type="text"
            className="coupon-input"
            placeholder="كود الخصم"
            value={couponCode}
            onChange={(e) => {
              setCouponCode(e.target.value);
              setError("");
              setSuccess("");
              setDiscount(0);
              setNewTotal(null);
            }}
          />

          <button
            type="button"
            className="btn-apply-coupon"
            onClick={applyCoupon}
            disabled={loading}
          >
            <i className="fas fa-tag"></i>
            {loading ? "جاري التحقق..." : "تطبيق الكوبون"}
          </button>

          {/* عرض رسالة النجاح أو الخطأ */}
          {/* رسالة الخطأ */}

          <button
            type="button"
            className="btn-checkout"
            onClick={() => onCheckout(address, couponCode)}
          >
            <i className="fas fa-credit-card"></i>
            إتمام الطلب
            <i className="fas fa-arrow-left"></i>
          </button>
        </div>
      </div>
    </div>
  );
}
