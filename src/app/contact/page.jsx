export default function ContactPage() {
  return (
    <div className="max-w-2xl mx-auto bg-white p-10 rounded-3xl shadow-sm border border-slate-100">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-slate-900">تواصل معنا</h1>
        <p className="text-slate-500 mt-2">نحن هنا للإجابة على استفساراتك حول المنصة</p>
      </div>

      <form className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">الاسم الكامل</label>
          <input 
            type="text" 
            placeholder="أدخل اسمك هنا" 
            className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">البريد الإلكتروني</label>
          <input 
            type="email" 
            placeholder="example@mail.com" 
            className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">رسالتك</label>
          <textarea 
            rows="4" 
            placeholder="كيف يمكننا مساعدتك؟" 
            className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
          ></textarea>
        </div>

        <button className="w-full py-4 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-colors shadow-lg">
          إرسال الرسالة
        </button>
      </form>
    </div>
  );
}