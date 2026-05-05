export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-12">
      <div className="text-center">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-4">عن منصة سـمـا</h1>
        <p className="text-slate-600 leading-relaxed">
          منصة تعليمية متخصصة تهدف إلى ربط الطالب بهويته وتاريخه المصري القديم بأسلوب تفاعلي حديث.
        </p>
      </div>

      <div className="grid gap-6">
        <div className="flex gap-6 p-6 bg-white rounded-2xl shadow-sm border border-slate-100 items-start">
          <div className="bg-amber-100 p-3 rounded-lg text-2xl">🎯</div>
          <div>
            <h3 className="font-bold text-xl mb-2 text-slate-800">أهدافنا المعرفية</h3>
            <p className="text-slate-600 text-sm">تمكين الطالب من تحديد العوامل الطبيعية والبشرية التي ساهمت في بناء أعظم حضارات العالم.</p>
          </div>
        </div>

        <div className="flex gap-6 p-6 bg-white rounded-2xl shadow-sm border border-slate-100 items-start">
          <div className="bg-blue-100 p-3 rounded-lg text-2xl">❤️</div>
          <div>
            <h3 className="font-bold text-xl mb-2 text-slate-800">القيم الوجدانية</h3>
            <p className="text-slate-600 text-sm">تعزيز الفخر والاعتزاز بالحضارة المصرية كجزء لا يتجزأ من الهوية الشخصية والوطنية للطالب.</p>
          </div>
        </div>

        <div className="flex gap-6 p-6 bg-white rounded-2xl shadow-sm border border-slate-100 items-start">
          <div className="bg-emerald-100 p-3 rounded-lg text-2xl">🛠️</div>
          <div>
            <h3 className="font-bold text-xl mb-2 text-slate-800">تطوير المهارات</h3>
            <p className="text-slate-600 text-sm">تنمية مهارات التفكير النقدي والقدرة على قراءة الخرائط التاريخية وفهم المتغيرات الزمنية.</p>
          </div>
        </div>
      </div>
    </div>
  );
}