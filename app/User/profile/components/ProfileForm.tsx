import { useState, FormEvent } from "react";
import axios from "axios";
import FormField from "./FormField";

// كرت البيانات الشخصية (الاسم، الإيميل، الهاتف)
interface ProfileFormProps {
  user: { name: string; email: string; phone: string };
  onSuccess: (message: string) => void; // الرسالة الخضرا فوق الصفحة
}

export default function ProfileForm({ user, onSuccess }: ProfileFormProps) {
  const [profile, setProfile] = useState(user);
  const [errors, setErrors] = useState<Record<string, string | string[]>>({});
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    onSuccess("");
    setErrors({});
    setSaving(true);
    try {
      const res = await axios.put(`${process.env.NEXT_PUBLIC_API_URL}/profile`, profile, {
        withCredentials: true,
      });
      onSuccess(res.data.message || "تم تحديث بياناتك بنجاح");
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
        <i className="fas fa-id-card"></i> البيانات الشخصية
      </h3>
      {errors.general && <div className="field-error general">{errors.general}</div>}

      <form onSubmit={handleSubmit}>
        <FormField
          label="الاسم الكامل"
          value={profile.name}
          onChange={(value) => setProfile({ ...profile, name: value })}
          error={errors.name}
        />
        <FormField
          label="البريد الإلكتروني"
          type="email"
          value={profile.email}
          onChange={(value) => setProfile({ ...profile, email: value })}
          error={errors.email}
        />
        <FormField
          label="رقم الهاتف"
          value={profile.phone}
          onChange={(value) => setProfile({ ...profile, phone: value })}
          error={errors.phone}
        />

        <button type="submit" className="btn-save" disabled={saving}>
          <i className="fas fa-check"></i>
          {saving ? "جاري الحفظ..." : "حفظ التعديلات"}
        </button>
      </form>
    </div>
  );
}
