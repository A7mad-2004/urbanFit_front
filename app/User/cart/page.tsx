"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import CartItem from "./components/CartItem";
import CartSummary from "./components/CartSummary";
import EmptyCart from "./components/EmptyCart";
import "./cart.css";

export default function CartPage() {
  const router = useRouter();
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [couponCode, setCouponCode] = useState("");
  const [recommendations, setRecommendations] = useState(0);

  // المجموع بينحسب من المنتجات نفسها، فبيتحدث لحاله بعد الحذف
  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  // جلب السلة من الباك إند
  useEffect(() => {
    const fetchCart = async () => {
      try {
        const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/cart`, {
          withCredentials: true,
        });
        setItems(res.data.data.items || []);
        setRecommendations(res.data.data.recommendations || []);
      } catch (error) {
        console.error("خطأ في جلب السلة", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCart();
  }, []);

  // حذف منتج من السلة
  const handleRemove = async (itemId: number) => {
    try {
      await axios.delete(`${process.env.NEXT_PUBLIC_API_URL}/cart/${itemId}/remove`, {
        withCredentials: true,
      });
     
      setItems(items.filter((item) => item.id !== itemId));
    } catch (error) {
      console.error("خطأ في الحذف", error);
    }
  };

  // إتمام الطلب
  const handleCheckout = async (address: string, couponCode: string) => {
    if (!address) {
      alert("الرجاء إدخال عنوان التوصيل");
      return;
    }
    
    try {
      // المجموع بينحسب بالباك إند من السلة، ما بنبعته من هون
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/orders`,
        {
          address,
          coupon_code: couponCode || null,
        },
        {
         withCredentials : true
        },
      );
      alert("تم إتمام الطلب بنجاح!");
      router.push("/User/orders"); // توجيه لصفحة الطلبات
    } catch (error: any) {
      alert(error.response?.data?.message || "حدث خطأ أثناء إتمام الطلب");
    }
  };

  if (loading)
    return (
      <div className="cart-page">
        <div className="container">جاري التحميل...</div>
      </div>
    );

  return (
    <div className="cart-page">
      <div className="container">
        <nav className="breadcrumb">
          <a href="/User/landing">الرئيسية</a>
          <i className="fas fa-chevron-left"></i>
          <a href="/User/shop">المتجر</a>
          <i className="fas fa-chevron-left"></i>
          <span>سلة التسوق</span>
        </nav>

        <div className="cart-header">
          <h1>🛒 سلة التسوق</h1>
          <p className="cart-subtitle">مراجعة المنتجات التي اخترتها</p>
        </div>

        {items.length > 0 ? (
          <>
            <div className="cart-items-grid">
              {items.map((item) => (
                <CartItem key={item.id} item={item} onRemove={handleRemove} />
              ))}
            </div>
            <CartSummary
              itemsCount={items.length}
              total={total}
              onCheckout={handleCheckout}
            />
          </>
        ) : (
          <EmptyCart />
        )}
      </div>
    </div>
  );
}
