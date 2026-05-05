"use client";
import { useState } from "react";

export default function ExamPage() {
  const [score, setScore] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    // منطق بسيط للتصحيح كمثال
    setScore(100);
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
      <h1 className="text-3xl font-bold text-slate-900 mb-6 text-center">اختبار الحضارة المصرية القديمة</h1>
      
      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="p-6 bg-slate-50 rounded-xl border border-slate-200">
          <p className="text-lg font-bold mb-4">1. ما هو الشريان الرئيسي للحياة في مصر القديمة؟</p>
          <div className="space-y-3">
            {["نهر النيل", "البحر الأحمر", "البحر المتوسط"].map((option, i) => (
              <label key={i} className="flex items-center space-x-reverse space-x-3 p-3 bg-white rounded-lg border cursor-pointer hover:bg-blue-50 transition-colors">
                <input type="radio" name="q1" className="w-4 h-4 text-blue-600" />
                <span>{option}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="p-6 bg-slate-50 rounded-xl border border-slate-200">
          <p className="text-lg font-bold mb-4">2. ما هو الرمز الذي يعبر عن العدالة والنظام في الحكم؟</p>
          <div className="space-y-3">
            {["الأهرامات", "ماعت", "التقويم الشمسي"].map((option, i) => (
              <label key={i} className="flex items-center space-x-reverse space-x-3 p-3 bg-white rounded-lg border cursor-pointer hover:bg-blue-50 transition-colors">
                <input type="radio" name="q2" className="w-4 h-4 text-blue-600" />
                <span>{option}</span>
              </label>
            ))}
          </div>
        </div>

        <button type="submit" className="w-full py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-200">
          إرسال الإجابات
        </button>
      </form>

      {score !== null && (
        <div className="mt-8 p-6 bg-green-100 text-green-800 rounded-xl text-center animate-bounce">
          <h2 className="text-2xl font-bold">أحسنت! درجتك هي: {score}%</h2>
        </div>
      )}
    </div>
  );
}