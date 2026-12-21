// حقل واحد بالفورم: العنوان + الـ input + رسالة الخطأ
interface FormFieldProps {
  label: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  error?: string | string[]; // لارافيل بيرجع الأخطاء كمصفوفة ["..."]
  autoComplete?: string;
}

export default function FormField({
  label,
  type = "text",
  value,
  onChange,
  error,
  autoComplete,
}: FormFieldProps) {
  return (
    <div className="form-group">
      <label>{label}</label>
      <input
        type={type}
        placeholder={type === "password" ? "••••••••" : undefined}
        autoComplete={autoComplete}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required
      />
      {error && <div className="field-error">{Array.isArray(error) ? error[0] : error}</div>}
    </div>
  );
}
