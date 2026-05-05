// src/app/layout.js
import "./globals.css";

export const metadata = {
  title: "منصة سما التعليمية",
  description: "تعلم الحضارة المصرية القديمة",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      {/* أضفنا تدرج لوني ناعم يبدأ من الأزرق السماوي إلى الأبيض في جسم الصفحة بالكامل */}
      <body className="antialiased min-h-screen bg-gradient-to-b from-blue-50 via-indigo-50 to-white">
        <nav className="p-4 bg-white/80 backdrop-blur-md sticky top-0 z-50 shadow-sm flex justify-between items-center px-8 border-b border-blue-100">
          <h1 className="text-2xl font-bold text-blue-900 tracking-tight">سما</h1>
          
          <div className="flex items-center gap-8 font-medium">
            <a href="/" className="hover:text-blue-600 transition-all hover:scale-105">الرئيسية</a>
            <a href="/exam" className="hover:text-blue-600 transition-all hover:scale-105">الاختبارات</a>
            <a href="/about" className="hover:text-blue-600 transition-all hover:scale-105">عن المنصة</a>
            <a href="/contact" className="hover:text-blue-600 transition-all hover:scale-105">تواصل معنا</a>
          </div>
        </nav>

        {/* الحاوية الرئيسية للمحتوى مع إضافة بعض الحيوية */}
        <main className="relative max-w-5xl mx-auto py-10 px-4">
          {/* دوائر لونية خفيفة جداً تتحرك في الخلفية تعطي شكلاً جمالياً */}
          <div className="absolute top-0 -left-20 w-72 h-72 bg-blue-200/30 rounded-full blur-3xl -z-10"></div>
          <div className="absolute bottom-0 -right-20 w-72 h-72 bg-amber-200/20 rounded-full blur-3xl -z-10"></div>
          
          {children}
        </main>
      </body>
    </html>
  );
}