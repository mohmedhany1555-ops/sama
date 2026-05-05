export default function Subject1() {
  return (
    <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100">
      <span className="text-blue-600 font-bold mb-2 block text-sm">الموضوع الأول</span>
      <h1 className="text-3xl font-bold mb-6 text-slate-900">الإطار الجغرافي والزمني</h1>
      
      <section className="mb-8 p-4 bg-slate-50 rounded-lg border-r-4 border-blue-500">
        <h2 className="font-bold mb-2">الهدف المعرفي:</h2>
        <p>أن يحدد الطالب أهم العوامل الطبيعية والبشرية التي ساعدت على قيام الحضارة المصرية القديمة (النيل، الموقع، المناخ، الوحدة).</p>
      </section>

      <div className="space-y-6">
        <div>
          <h3 className="text-xl font-bold text-amber-700 mb-2">1. نهر النيل</h3>
          <p className="text-slate-700 leading-relaxed">الشريان الرئيسي للحياة، حيث وفر المياه اللازمة للزراعة، والتجارة، والمواصلات.</p>
        </div>
        <div>
          <h3 className="text-xl font-bold text-amber-700 mb-2">2. الموقع الجغرافي</h3>
          <p className="text-slate-700 leading-relaxed">نشأت الحضارة في وادي النيل والدلتا، مما وفر الحماية والتبادل التجاري مع العالم.</p>
        </div>
      </div>
    </div>
  );
}