// src/app/subject3/page.jsx
export default function Subject3() {
  return (
    <div className="bg-white/70 backdrop-blur-md p-8 rounded-3xl shadow-xl shadow-amber-900/5 border border-white">
      <h1 className="text-3xl font-bold mb-6 text-amber-900 text-center">الجوانب الحضارية (أعمدة الحضارة)</h1>
      
      {/* قسم الصورة الجديدة - الكتابة والعلوم */}
      <div className="mb-10 group relative overflow-hidden rounded-2xl border-4 border-amber-200 shadow-lg">
        <img 
          src="https://i.ibb.co/WW2Cr9LH/image.png" 
          alt="الكتابة والعلوم في مصر القديمة" 
          className="w-full h-[450px] object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-amber-900/60 to-transparent flex items-end p-6">
          <p className="text-white text-xl font-bold italic">الإرث العلمي والكتابة الهيروغليفية </p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <section className="p-6 bg-orange-50/50 rounded-2xl border border-orange-100">
          <h2 className="text-xl font-bold mb-4 text-amber-900 border-b-2 border-amber-200 pb-2">⚖️ نظام الحكم والإدارة</h2>
          <ul className="list-disc list-inside space-y-3 text-slate-700">
            <li>دور الفرعون كحاكم مطلق.</li>
            <li>أهمية "ماعت" التي ترمز للعدالة والنظام.</li>
            <li>تقسيم الإدارة المركزية إلى أقاليم لضمان النظام.</li>
          </ul>
        </section>

        <section className="p-6 bg-amber-50/50 rounded-2xl border border-amber-100">
          <h2 className="text-xl font-bold mb-4 text-amber-900 border-b-2 border-amber-200 pb-2">🔬 العلوم والابتكار</h2>
          <ul className="list-disc list-inside space-y-3 text-slate-700">
            <li>التفوق في الطب، الحساب، والهندسة المعمارية.</li>
            <li>براعة الفلك وابتكار التقويم الشمسي.</li>
            <li>استخدام الكتابة لتدوين أسرار الحضارة والعلوم.</li>
          </ul>
        </section>
      </div>

      <div className="mt-10 p-6 bg-gradient-to-r from-amber-800 to-amber-600 text-white rounded-2xl shadow-md">
        <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
          <span>🏆</span> الهدف المهاري:
        </h3>
        <p className="opacity-90">
          أن يتمكن الطالب من تحديد مواقع أهم المدن والمشاريع التاريخية على خريطة مصر القديمة.
        </p>
      </div>
    </div>
  );
}