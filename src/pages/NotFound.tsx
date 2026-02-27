import { Link } from "react-router-dom";
export default function NotFound() {
  return (
    <div className="min-h-screen bg-bg flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-8xl font-bold text-primary mb-4">404</h1>
        <p className="text-2xl mb-2">الصفحة غير موجودة</p>
        <Link to="/" className="text-primary hover:underline">العودة للرئيسية</Link>
      </div>
    </div>
  );
}
