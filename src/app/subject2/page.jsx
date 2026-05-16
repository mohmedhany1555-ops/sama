// src/app/subject2/page.jsx
export default function Subject2() {
  return (
    <div className="bg-white/70 backdrop-blur-md p-8 rounded-3xl shadow-xl shadow-amber-900/5 border border-white">
      <h1 className="text-3xl font-bold mb-6 text-amber-900">ملامح الدولة المصرية (أهم المحطات)</h1>
      
      {/* قسم الفيديو التعليمي */}
      <div className="mb-10 overflow-hidden rounded-2xl shadow-lg border-4 border-amber-200">
        <div className="aspect-video">
          <iframe
            className="w-full h-full"
            src="https://www.youtube.com/embed/cMEktMrIgak"
            title="التاريخ المصرى القديم"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          ></iframe>
        </div>
        <div className="bg-amber-100 p-3 text-center">
          <p className="text-amber-800 font-bold text-sm">📺 فيديو تعليمي: أهم ملوك العصر الفرعوني</p>
        </div>
      </div>

      <div className="mb-8 grid md:grid-cols-2 gap-4">
        <div className="p-4 bg-orange-50 rounded-lg border-r-4 border-orange-400">
          <h2 className="font-bold text-orange-800 mb-1">الهدف الوجداني:</h2>
          <p className="text-sm text-slate-700">أن يعبر الطالب عن فخره واعتزازه بالحضارة المصرية القديمة كجزء لا يتجزأ من هويته وتاريخه.</p>
        </div>
        <div className="p-4 bg-amber-50 rounded-lg border-r-4 border-amber-400">
          <h2 className="font-bold text-amber-800 mb-1">نقاط للنقاش:</h2>
          <p className="text-sm text-slate-700 italic">"لماذا بنيت الأهرامات؟" - رمز لقوة الدولة وتنظيمها.</p>
        </div>
      </div>

      <div className="pr-6 space-y-8 border-r-2 border-amber-200">
        <div className="relative">
          <div className="absolute -right-[33px] top-1 w-4 h-4 bg-amber-600 rounded-full border-2 border-white shadow-sm"></div>
          <h3 className="text-lg font-bold text-amber-900">عصر الدولة القديمة (عصر بناة الأهرامات)</h3>
          <p className="text-slate-700">التركيز على الاستقرار، بناء الأهرامات الكبرى، وتوطيد دعائم الدولة.</p>
        </div>
        
        <div className="relative">
          <div className="absolute -right-[33px] top-1 w-4 h-4 bg-amber-800 rounded-full border-2 border-white shadow-sm"></div>
          <h3 className="text-lg font-bold text-amber-900">عصر الدولة الوسطى (عصر الرخاء الاقتصادي)</h3>
          <p className="text-slate-700">التركيز على المشروعات الزراعية والمشاريع القومية الكبرى.</p>
        </div>
      </div>
    </div>
  );
}