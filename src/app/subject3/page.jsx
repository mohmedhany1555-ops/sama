export default function Subject3() {
  return (
    <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100">
      <h1 className="text-3xl font-bold mb-6">الجوانب الحضارية (أعمدة الحضارة)</h1>
      
      <div className="grid md:grid-cols-2 gap-8">
        <section>
          <h2 className="text-xl font-bold mb-4 text-blue-900 border-b-2 border-blue-100 pb-2">نظام الحكم</h2>
          <ul className="list-disc list-inside space-y-2 text-slate-700">
            <li>دور الفرعون كحاكم مطلق</li>
            <li>أهمية "ماعت" (العدالة والنظام)</li>
            <li>تقسيم الإدارة إلى أقاليم</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-4 text-emerald-900 border-b-2 border-emerald-100 pb-2">العلوم والابتكار</h2>
          <ul className="list-disc list-inside space-y-2 text-slate-700">
            <li>الطب والحساب والهندسة</li>
            <li>الفلك والتقويم الشمسي</li>
            <li>بناء المعجزات المعمارية</li>
          </ul>
        </section>
      </div>

      <div className="mt-10 p-6 bg-slate-900 text-white rounded-xl">
        <h3 className="text-lg font-bold mb-2">الهدف المهاري:</h3>
        <p>أن يتمكن الطالب من تحديد مواقع أهم المدن والمشاريع التاريخية على خريطة مصر القديمة.</p>
      </div>
    </div>
  );
}