import RfmRow from "./RfmRow";

// جدول نتائج التحليل
interface RfmCustomer {
  id: number;
  user_id: number;
  recency: number; // أيام من آخر طلب
  frequency: number; // عدد الطلبات
  monetary: string; // المبلغ، بيوصل نص "350.00"
  r_score: number;
  f_score: number;
  m_score: number;
  rfm_score: number; // من 15
  segment: string;
  user: { id: number; name: string; email: string } | null;
}

interface RfmTableProps {
  customers: RfmCustomer[];
}

export default function RfmTable({ customers }: RfmTableProps) {
  return (
    <>
      <p className="table-note">
        <i className="fas fa-info-circle"></i>
        قيمة العميل هي مجموع درجاته. أما الفئة فبتعتمد على سلوكه، مش على المجموع: مثلاً عميل
        قيمته عالية بس صارله فترة ما طلب بيطلع &quot;معرض للخسارة&quot;.
      </p>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>العميل</th>
              <th>آخر طلب</th>
              <th>الطلبات المقبولة</th>
              <th>إجمالي المشتريات</th>
              <th>قيمة العميل</th>
              <th>الفئة</th>
              <th>إجراءات</th>
            </tr>
          </thead>
          <tbody>
            {customers.length > 0 ? (
              customers.map((customer) => <RfmRow key={customer.id} customer={customer} />)
            ) : (
              <tr>
                <td colSpan={7} className="table-empty">
                  لا يوجد عملاء بهالفئة
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
