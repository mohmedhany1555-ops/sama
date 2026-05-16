// src/app/subject1/page.jsx
export default function Subject1() {
  return (
    <div className="bg-white/70 backdrop-blur-md p-8 rounded-3xl shadow-xl shadow-amber-900/5 border border-white">
      <span className="text-amber-700 font-bold mb-2 block text-sm">الموضوع الأول</span>
      <h1 className="text-3xl font-bold mb-6 text-amber-900">الإطار الجغرافي والزمني</h1>
      
      {/* قسم الصورة المضافة */}
      <div className="mb-8 group relative overflow-hidden rounded-2xl border-4 border-amber-200 shadow-lg">
        <img 
          src="https://i.ibb.co/RXG3Cpt/image.png" 
          alt="الأهرامات والحضارة المصرية" 
          className="w-full h-[400px] object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
          <p className="text-white font-medium text-lg">عظمة الهندسة المصرية القديمة - الأهرامات</p>
        </div>
      </div>

      <section className="mb-8 p-6 bg-amber-50 rounded-xl border-r-4 border-amber-500">
        <h2 className="font-bold mb-2 text-amber-900 text-lg">الهدف المعرفي:</h2>
        <p className="text-amber-800 leading-relaxed">
          أن يحدد الطالب أهم العوامل الطبيعية والبشرية التي ساعدت على قيام الحضارة المصرية القديمة (النيل، الموقع، المناخ، الوحدة). 
        </p>
      </section>

      <div className="space-y-8">
        <div className="p-4 rounded-xl hover:bg-amber-100/50 transition-colors">
          <h3 className="text-xl font-bold text-amber-800 mb-3 flex items-center gap-2">
            <span className="text-2xl">🌊</span> 1. نهر النيل
          </h3>
          <p className="text-slate-700 leading-relaxed">
            الشريان الرئيسي للحياة، حيث وفر المياه اللازمة للزراعة، والتجارة، والمواصلات. 
          </p>
        </div>

        <div className="p-4 rounded-xl hover:bg-amber-100/50 transition-colors">
          <h3 className="text-xl font-bold text-amber-800 mb-3 flex items-center gap-2">
            <span className="text-2xl">📍</span> 2. الموقع الجغرافي
          </h3>
          <p className="text-slate-700 leading-relaxed">
            موقع متميز وفر الحماية والتبادل التجاري، حيث نشأت الحضارة في وادي النيل والدلتا. 
          </p>
        </div>
      </div>
    </div>
  );
}