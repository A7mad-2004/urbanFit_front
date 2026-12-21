import Link from "next/link";
import { segments } from "./SegmentCards";

// سطر عميل واحد بجدول التحليل
interface RfmRowProps {
  customer: {
    user_id: number;
    recency: number;
    frequency: number;
    monetary: string;
    r_score: number;
    f_score: number;
    m_score: number;
    rfm_score: number;
    segment: string;
    user: { name: string; email: string } | null;
  };
}

export default function RfmRow({ customer }: RfmRowProps) {
  const segment = segments.find((s) => s.value === customer.segment);
  const lastOrder = customer.recency === 0 ? "اليوم" : `قبل ${customer.recency} يوم`;

  return (
    <tr>
      <td>
        <strong>{customer.user?.name ?? "عميل محذوف"}</strong>
        <small className="cell-sub">{customer.user?.email}</small>
      </td>
      <td>{lastOrder}</td>
      <td>{customer.frequency}</td>
      <td>{Number(customer.monetary).toLocaleString("en-US", { minimumFractionDigits: 2 })} شيكل</td>
      <td>
        <strong>{customer.rfm_score}</strong> / 15
        {/* تفصيل الدرجة، كل وحدة من 5 */}
        <small className="cell-sub">
          آخر طلب {customer.r_score} · الطلبات {customer.f_score} · المبلغ {customer.m_score}
        </small>
      </td>
      <td>
        {/* لما يقرب الماوس بيطلع شرح الفئة */}
        <span className={`segment-badge ${customer.segment.replace(" ", "-")}`} title={segment?.desc}>
          {segment?.label ?? customer.segment}
        </span>
      </td>
      <td>
        <Link href={`/Admin/customers/${customer.user_id}`} className="btn-view">
          <i className="fas fa-eye"></i> عرض
        </Link>
      </td>
    </tr>
  );
}
