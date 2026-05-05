export default function Subject2() {
  return (
    <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100">
      <h1 className="text-3xl font-bold mb-6">ملامح الدولة المصرية (أهم المحطات)</h1>
      
      <div className="mb-8 grid md:grid-cols-2 gap-4">
        <div className="p-4 bg-green-50 rounded-lg">
          <h2 className="font-bold text-green-800 mb-1 italic">الهدف الوجداني:</h2>
          <p className="text-sm">أن يعبر الطالب عن فخره واعتزازه بالحضارة المصرية القديمة كجزء لا يتجزأ من هويته.</p>
        </div>
        <div className="p-4 bg-purple-50 rounded-lg">
          <h2 className="font-bold text-purple-800 mb-1 italic">مهارات التفكير النقدي:</h2>
          <p className="text-sm text-slate-700 italic">"لماذا بنيت الأهرامات؟" - رمز لقوة الدولة وتنظيمها وليس مجرد مقابر.</p>
        </div>
      </div>

      <div className="border-r-2 border-slate-200 pr-6 space-y-8">
        <div className="relative">
          <div className="absolute -right-[33px] top-1 w-4 h-4 bg-blue-600 rounded-full"></div>
          <h3 className="text-lg font-bold">عصر الدولة القديمة</h3>
          <p className="text-slate-600">عصر بناة الأهرامات والتركيز على الاستقرار وتوطيد دعائم الدولة.</p>
        </div>
        <div className="relative">
          <div className="absolute -right-[33px] top-1 w-4 h-4 bg-emerald-600 rounded-full"></div>
          <h3 className="text-lg font-bold">عصر الدولة الوسطى</h3>
          <p className="text-slate-600">عصر الرخاء الاقتصادي والمشاريع الزراعية القومية.</p>
        </div>
      </div>
    </div>
  );
}