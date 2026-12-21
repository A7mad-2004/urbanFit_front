// منتجات الطلب مع المجموع
interface OrderItemsProps {
  order: {
    total_amount: number;
    discount: number;
    coupon: { code: string; discount_amount: number } | null;
    items: {
      id: number;
      quantity: number;
      size: string | null;
      product: { id: number; name: string; price: number; image_url: string | null } | null;
    }[];
  };
}

// 1234.5 → "1,234.50 شيكل"
const money = (value: number) =>
  `${value.toLocaleString("en-US", { minimumFractionDigits: 2 })} شيكل`;

export default function OrderItems({ order }: OrderItemsProps) {
  // الباك إند بيحسب الخصم من أسعار المنتجات الموجودة، فإذا في منتج محذوف بيطلع الرقم ناقص وما بنعرضه
  const hasDeleted = order.items.some((item) => !item.product);

  return (
    <div className="orders-card">
      <h3 className="card-title">منتجات الطلب</h3>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>المنتج</th>
              <th>المقاس</th>
              <th>الكمية</th>
              <th>سعر الوحدة</th>
              <th>الإجمالي</th>
            </tr>
          </thead>
          <tbody>
            {order.items.length > 0 ? (
              order.items.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div className="item-product">
                      {item.product?.image_url ? (
                        <img src={item.product.image_url} alt={item.product.name} />
                      ) : (
                        <span className="item-noimage">
                          <i className="fas fa-image"></i>
                        </span>
                      )}
                      {item.product?.name ?? "منتج محذوف"}
                    </div>
                  </td>
                  <td>{item.size || "—"}</td>
                  <td>{item.quantity}</td>
                  <td>{item.product ? money(item.product.price) : "—"}</td>
                  <td>{item.product ? money(item.product.price * item.quantity) : "—"}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="table-empty">
                  لا توجد منتجات في هذا الطلب
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="order-totals">
        {order.coupon && (
          <div>
            <span>
              كوبون الخصم ({order.coupon.code}) {order.coupon.discount_amount}%
            </span>
            {!hasDeleted && <strong>- {money(order.discount)}</strong>}
          </div>
        )}
        <div className="total">
          <span>الإجمالي النهائي</span>
          <strong>{money(order.total_amount)}</strong>
        </div>
      </div>
    </div>
  );
}
