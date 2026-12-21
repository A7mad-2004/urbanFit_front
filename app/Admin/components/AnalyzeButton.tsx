// زر التحليل: وهو بيحلل بيطلع عليه أعمدة بتتحرك
// (بنستعمله بتوقع المبيعات وتحليل العملاء)
interface AnalyzeButtonProps {
  loading: boolean;
  onClick: () => void;
  text: string;
}

export default function AnalyzeButton({ loading, onClick, text }: AnalyzeButtonProps) {
  return (
    <button className={`btn-analyze ${loading ? "loading" : ""}`} onClick={onClick} disabled={loading}>
      {loading ? (
        <>
          <span className="analyze-bars">
            <span></span>
            <span></span>
            <span></span>
            <span></span>
          </span>
          جاري التحليل...
        </>
      ) : (
        <>
          <i className="fas fa-chart-line"></i> {text}
        </>
      )}
    </button>
  );
}
