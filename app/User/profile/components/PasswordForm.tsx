import { useState, FormEvent } from "react";
import axios from "axios";
import FormField from "./FormField";

// كرت تغيير كلمة المرور
interface PasswordFormProps {
  onSuccess: (message: string) => void; // الرسالة الخضرا فوق الصفحة
}

const emptyPasswords = { current_password: "", password: "", password_confirmation: "" };

export default function PasswordForm({ onSuccess }: PasswordFormProps) {
  const [passwords, setPasswords] = useState(emptyPasswords);
  const [errors, setErrors] = useState<Record<string, string | string[]>>({});
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    onSuccess("");
    setErrors({});

    if (passwords.password !== passwords.password_confirmation) {
      setErrors({ password: "كلمات المرور غير متطابقة" });
      return;
    }

    setSaving(true);
    try {
      const res = await axios.put(`${process.env.NEXT_PUBLIC_API_URL}/profile/password`, passwords, {
        withCredentials: true,
      });
      onSuccess(res.data.message || "تم تغيير كلمة المرور بنجاح");
      setPasswords(emptyPasswords); // نفضي الحقول بعد النجاح
    } catch (error: any) {
      setErrors(
        error.response?.data?.errors || {
          general: error.response?.data?.message || "حدث خطأ، حاول مرة أخرى",
        },
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="profile-card">
      <h3>
        <i className="fas fa-lock"></i> تغيير كلمة المرور
      </h3>
      {errors.general && <div className="field-error general">{errors.general}</div>}

      <form onSubmit={handleSubmit}>
        <FormField
          label="كلمة المرور الحالية"
          type="password"
          autoComplete="current-password"
          value={passwords.current_password}
          onChange={(value) => setPasswords({ ...passwords, current_password: value })}
          error={errors.current_password}
        />
        <FormField
          label="كلمة المرور الجديدة"
          type="password"
          autoComplete="new-password"
          value={passwords.password}
          onChange={(value) => setPasswords({ ...passwords, password: value })}
          error={errors.password}
        />
        <FormField
          label="تأكيد كلمة المرور الجديدة"
          type="password"
          autoComplete="new-password"
          value={passwords.password_confirmation}
          onChange={(value) => setPasswords({ ...passwords, password_confirmation: value })}
        />

        <button type="submit" className="btn-save" disabled={saving}>
          <i className="fas fa-key"></i>
          {saving ? "جاري التغيير..." : "تغيير كلمة المرور"}
        </button>
      </form>
    </div>
  );
}
