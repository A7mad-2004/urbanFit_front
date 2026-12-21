import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import axios from "axios";

// فورم الإضافة للسلة: المقاس والكمية والزر ورسالة النتيجة
interface AddToCartFormProps {
  product: {
    id: number;
    size: string | null; // المقاسات مفصولة بفاصلة "S,M,L"
    quantity: number;
  };
}

// شكل الرسالة حسب نوعها
const alertStyles = {
  success: { icon: "fa-check-circle", title: "تم!" },
  warning: { icon: "fa-exclamation-triangle", title: "تنبيه!" },
  error: { icon: "fa-times-circle", title: "خطأ!" },
};

export default function AddToCartForm({ product }: AddToCartFormProps) {
  const router = useRouter();
  const sizes = product.size ? product.size.split(",").map((item) => item.trim()) : [];

  const [size, setSize] = useState(sizes[0] || ""); // أول مقاس هو الافتراضي
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);
  const [alert, setAlert] = useState<{ type: keyof typeof alertStyles; text: string } | null>(null);

  const handleAddToCart = async (e: FormEvent) => {
    e.preventDefault();
    setAlert(null);

    if (quantity < 1 || quantity > product.quantity) {
      setAlert({ type: "error", text: `الكمية لازم تكون بين 1 و ${product.quantity}` });
      return;
    }

    setAdding(true);
    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/cart/${product.id}/add`,
        { size: size || null, quantity },
        { withCredentials: true },
      );
      setAlert({ type: "success", text: "تم إضافة المنتج إلى السلة بنجاح." });
      // بنخبر الهيدر عشان يحدّث رقم السلة
      window.dispatchEvent(new Event("cart-updated"));
    } catch (error: any) {
      if (error.response?.status === 401) {
        // لازم يسجل دخول قبل ما يضيف للسلة
        router.push("/login");
      } else if (error.response?.status === 409) {
        setAlert({ type: "warning", text: "هذا المنتج موجود بالفعل في السلة." });
      } else {
        setAlert({
          type: "error",
          text: error.response?.data?.message || "حدث خطأ أثناء الإضافة للسلة",
        });
      }
    } finally {
      setAdding(false);
    }
  };

  // المنتج خالص من المخزون
  if (product.quantity <= 0) {
    return (
      <div className="product-actions-detail">
        <button className="btn-add-cart disabled" disabled>
          <i className="fas fa-times"></i> غير متوفر
        </button>
      </div>
    );
  }

  return (
    <div className="product-actions-detail">
      {alert && (
        <div className={`alert-box ${alert.type}`}>
          <span>
            <i className={`fas ${alertStyles[alert.type].icon}`}></i>{" "}
            <strong>{alertStyles[alert.type].title}</strong> {alert.text}
          </span>
          <button onClick={() => setAlert(null)}>×</button>
        </div>
      )}

      <form onSubmit={handleAddToCart}>
        <div className="form-row">
          {/* المقاس */}
          <div>
            {sizes.length > 0 && (
              <>
                <label htmlFor="size" className="form-label">
                  المقاس
                </label>
                <select
                  id="size"
                  className="size-select"
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                >
                  {sizes.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </>
            )}
          </div>

          {/* الكمية */}
          <div>
            <label htmlFor="quantity" className="form-label">
              الكمية
            </label>
            <div className="quantity-selector">
              <button type="button" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                −
              </button>
              <input
                id="quantity"
                type="number"
                min={1}
                max={product.quantity}
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
              />
              <button
                type="button"
                onClick={() => setQuantity(Math.min(product.quantity, quantity + 1))}
              >
                +
              </button>
            </div>
          </div>
        </div>

        <div className="cart-actions-row">
          <button type="submit" className="btn-add-cart" disabled={adding}>
            <i className="fas fa-shopping-cart"></i>
            {adding ? "جاري الإضافة..." : "أضف إلى السلة"}
          </button>
          <Link href="/User/cart" className="btn-view-cart" title="عرض السلة">
            <i className="fas fa-shopping-cart"></i>
          </Link>
        </div>
      </form>
    </div>
  );
}
