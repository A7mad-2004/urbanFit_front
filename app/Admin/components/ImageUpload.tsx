import { useState, ChangeEvent } from "react";

// رفع صورة مع معاينة (للمنتجات والتصنيفات)
interface ImageUploadProps {
  name: string; // اسم الحقل اللي بيستناه الباك إند
  currentImage?: string | null; // الصورة الحالية (بالتعديل بس)
  required?: boolean;
}

const MAX_SIZE = 2 * 1024 * 1024; // 2 ميجا، نفس حد الباك إند

export default function ImageUpload({ name, currentImage, required }: ImageUploadProps) {
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (preview) URL.revokeObjectURL(preview); // تنظيف المعاينة القديمة
    setPreview("");
    setError("");
    if (!file) return;

    if (file.size > MAX_SIZE) {
      setError("حجم الصورة لازم يكون أقل من 2 ميجا");
      e.target.value = ""; // عشان ما تنبعت مع الفورم
      return;
    }
    setPreview(URL.createObjectURL(file));
  };

  const image = preview || currentImage;

  return (
    <div className="image-upload">
      {image && (
        <div className="image-preview">
          <img src={image} alt="معاينة الصورة" />
          <span>{preview ? "الصورة الجديدة" : "الصورة الحالية"}</span>
        </div>
      )}

      <div className="upload-box">
        <i className="fas fa-cloud-upload-alt"></i>
        <p>اسحب الصورة هنا أو اضغط للاختيار</p>
        <small>
          {currentImage === undefined
            ? "JPG أو PNG أو WEBP، أقل من 2 ميجا"
            : "اتركه فارغاً إذا ما بدك تغير الصورة"}
        </small>
        {/* الـ input شفاف وفوق المربع كله، عشان السحب والضغط يشتغلوا عليه */}
        <input
          type="file"
          name={name}
          accept="image/jpeg,image/png,image/webp,image/gif"
          aria-label="اختيار صورة"
          onChange={handleChange}
          required={required}
        />
      </div>
      {error && <div className="field-error">{error}</div>}
    </div>
  );
}
