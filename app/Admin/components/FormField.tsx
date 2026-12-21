import { ReactNode } from "react";

// غلاف الحقل: العنوان + الحقل نفسه + رسالة الخطأ
interface FormFieldProps {
  label: string;
  required?: boolean;
  fullWidth?: boolean; // ياخد عرض الفورم كله
  error?: string[]; // لارافيل بيرجع الأخطاء كمصفوفة ["..."]
  children: ReactNode;
}

export default function FormField({
  label,
  required,
  fullWidth,
  error,
  children,
}: FormFieldProps) {
  return (
    <div className={`form-group ${fullWidth ? "full-width" : ""}`}>
      <label>
        <span className="label-text">
          {label} {required && <span className="required">*</span>}
        </span>
        {children}
      </label>
      {error && <div className="field-error">{error[0]}</div>}
    </div>
  );
}
