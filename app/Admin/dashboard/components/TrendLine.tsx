// خط صعود ثابت للشكل بس (مش مربوط بأي بيانات)، بياخد عرض الكرت كامل
export default function TrendLine() {
  return (
    <svg className="trend-line" viewBox="0 0 300 60" aria-hidden="true">
      <polyline points="4,52 50,43 95,47 145,31 190,36 240,17 294,7" />
      <circle cx={294} cy={7} r={3.5} />
    </svg>
  );
}
