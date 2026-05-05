// src/app/page.js
export default function Home() {
  const subjects = [
    { 
      id: 1, 
      title: "الإطار الجغرافي والزمني", 
      path: "/subject1", 
      color: "from-amber-100 to-orange-200", 
      icon: "🌍",
      desc: "استكشف عوامل قيام الحضارة والنيل[cite: 1]" 
    },
    { 
      id: 2, 
      title: "ملامح الدولة المصرية", 
      path: "/subject2", 
      color: "from-blue-100 to-cyan-200", 
      icon: "🏛️",
      desc: "رحلة عبر بناء الأهرامات وعصور الرخاء[cite: 1]" 
    },
    { 
      id: 3, 
      title: "الجوانب الحضارية", 
      path: "/subject3", 
      color: "from-emerald-100 to-teal-200", 
      icon: "📜",
      desc: "تعرف على العلوم، الطب، ونظام الحكم[cite: 1]" 
    },
  ];

  return (
    // الخلفية العامة للصفحة بتدرج لوني ناعم
    <div className="min-h-[80vh] flex flex-col items-center justify-center py-10">
      
      {/* عنوان الصفحة مع تأثير لوني */}
      <div className="text-center mb-16 space-y-4">
        <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-l from-blue-900 to-blue-600 pb-2">
          مرحباً بك في رحلة عبر التاريخ المصري
        </h1>
        <p className="text-slate-600 text-xl font-medium">
          اختر أحد الأبواب لتبدأ مغامرتك التعليمية
        </p>
      </div>

      {/* الكروت التعليمية */}
      <div className="grid md:grid-cols-3 gap-8 w-full max-w-6xl">
        {subjects.map((sub) => (
          <a 
            key={sub.id} 
            href={sub.path} 
            className={`
              group relative overflow-hidden bg-gradient-to-br ${sub.color} 
              p-1 rounded-3xl transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-blue-100
            `}
          >
            <div className="bg-white/60 backdrop-blur-sm p-8 rounded-[1.4rem] h-full flex flex-col items-center text-center">
              <span className="text-5xl mb-4 group-hover:animate-bounce transition-all">
                {sub.icon}
              </span>
              <h2 className="text-2xl font-bold text-slate-800 mb-3">
                {sub.title}
              </h2>
              <p className="text-slate-700 text-sm leading-relaxed">
                {sub.desc}
              </p>
              
              <div className="mt-6 font-bold text-blue-700 flex items-center gap-2 group-hover:gap-4 transition-all">
                ابدأ الدرس 
                <span>←</span>
              </div>
            </div>
          </a>
        ))}
      </div>

      {/* ديكور إضافي في الخلفية (اختياري) */}
      <div className="fixed top-20 right-10 w-64 h-64 bg-blue-100/50 rounded-full blur-3xl -z-10 animate-pulse"></div>
      <div className="fixed bottom-10 left-10 w-72 h-72 bg-amber-100/50 rounded-full blur-3xl -z-10"></div>
    </div>
  );
}