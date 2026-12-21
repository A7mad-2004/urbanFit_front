import AnalyzeButton from "./AnalyzeButton";

// أول ما تفتح صفحة التحليل: أيقونة + عنوان + شرح + زر التحليل
interface AnalyzeStartProps {
  icon: string;
  title: string;
  text: string;
  buttonText: string;
  loading: boolean;
  error: string;
  onAnalyze: () => void;
}

export default function AnalyzeStart({ icon, title, text, buttonText, loading, error, onAnalyze }: AnalyzeStartProps) {
  return (
    <div className="analyze-start">
      <i className={`fas ${icon} start-icon ${loading ? "pulse" : ""}`}></i>
      <h3>{title}</h3>
      <p>
        {text}
        <br />
        اضغط على الزر عشان تبلش التحليل.
      </p>

      {error && (
        <div className="analyze-error">
          <i className="fas fa-exclamation-circle"></i> {error}
        </div>
      )}

      <AnalyzeButton loading={loading} onClick={onAnalyze} text={error ? "جرّب مرة ثانية" : buttonText} />
    </div>
  );
}
