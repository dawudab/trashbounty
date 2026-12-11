import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { X, Printer, BookOpen } from 'lucide-react';

interface ProspectusModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ProspectusModal: React.FC<ProspectusModalProps> = ({ isOpen, onClose }) => {
  const { language, t } = useLanguage();
  const [activePage, setActivePage] = useState<number>(1);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6">
      <div 
        className="bg-stone-900 border border-stone-800 rounded-2xl sm:rounded-3xl w-full max-w-4xl max-h-[92vh] sm:max-h-[90vh] flex flex-col shadow-2xl text-stone-100 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div className="p-3.5 sm:p-5 border-b border-stone-800 flex items-center justify-between bg-stone-950">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-emerald-600/20 text-emerald-400 flex items-center justify-center shrink-0">
              <BookOpen className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div>
              <div className="text-[10px] sm:text-xs font-mono text-emerald-400 font-semibold uppercase">
                {t.prospectus.officialBadge}
              </div>
              <h3 className="font-bold text-sm sm:text-lg text-white font-['Outfit'] truncate max-w-[220px] sm:max-w-none">
                {t.prospectus.title}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              onClick={() => window.print()}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-stone-300 bg-stone-800 hover:bg-stone-700 rounded-lg transition-colors border border-stone-700"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{t.prospectus.printBtn}</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 sm:p-2 text-stone-400 hover:text-white rounded-lg hover:bg-stone-800 transition-colors"
              aria-label="Close Prospectus"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Page Switcher Tabs */}
        <div className="bg-stone-950/80 px-3 sm:px-6 py-2 border-b border-stone-800 flex items-center gap-1 overflow-x-auto no-scrollbar text-xs">
          {[1, 2, 3, 4, 5, 6].map((p) => (
            <button
              key={p}
              onClick={() => setActivePage(p)}
              className={`px-3 py-1.5 rounded-lg font-mono font-medium whitespace-nowrap transition-all ${
                activePage === p
                  ? 'bg-emerald-600 text-white font-bold'
                  : 'text-stone-400 hover:text-stone-200 hover:bg-stone-800'
              }`}
            >
              {t.prospectus.pageLabel} {p}
            </button>
          ))}
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-4 sm:p-8 lg:p-10 overflow-y-auto flex-1 font-sans text-stone-300 leading-relaxed text-xs sm:text-sm space-y-6">
          
          {/* ===================== ARABIC PROSPECTUS ===================== */}
          {language === 'ar' && (
            <>
              {activePage === 1 && (
                <div className="space-y-6">
                  <div className="border-b border-stone-800 pb-4">
                    <span className="text-xs font-mono text-emerald-400 block mb-1">وثيقة المشروع الرسمية · الصفحة 1</span>
                    <h2 className="text-xl sm:text-3xl font-bold text-white font-['Outfit']">
                      منصة مكافآت تنظيف نواكشوط
                    </h2>
                  </div>
                  <div>
                    <h4 className="text-base sm:text-lg font-bold text-white mb-2 font-['Outfit']">الملخص التنفيذي</h4>
                    <p className="mb-4">
                      تواجه نواكشوط، كغيرها من المدن سريعة التوسع، أزمة نظافة بيئية حادة ناجمة عن الضغط المتزايد على البنية التحتية البلدية وانتشار المكبات العشوائية، مما يؤثر على الصحة العامة وجمال المدينة. تقدم المنصة سوقاً تشاركياً لامركزياً يحول تنظيف الشوارع إلى فرصة عمل مربحة وممولة بشفافية كاملة.
                    </p>
                    <p>
                      من خلال هندسة حساب ضمان ذكي مدعوم بالتحقق الملاحي عبر الهاتف، نربط أموال الصدقات والزكاة العالمية ورعاية الشركات المحلية بالطاقة البشرية الهائلة والجاهزة لشباب وسكان العاصمة.
                    </p>
                  </div>
                  <div className="pt-4 border-t border-stone-800 space-y-3">
                    <h4 className="text-base sm:text-lg font-bold text-white mb-2 font-['Outfit']">الركائز الأساسية الثلاث</h4>
                    <div className="p-3.5 bg-stone-950 rounded-xl border border-stone-800">
                      <strong className="text-white block mb-1">🌍 1. بنية تحتية مدنية ذاتية</strong>
                      معالجة الأزمة بتحفيز المواطنين مباشرة. بدلاً من الانتظار لأسابيع، توضع مكافآت على المكبات لتحويل السكان إلى قوة تدخل سريع تحافظ على نظافة الشوارع.
                    </div>
                    <div className="p-3.5 bg-stone-950 rounded-xl border border-stone-800">
                      <strong className="text-white block mb-1">💵 2. تمكين اقتصادي وكرامة يومية</strong>
                      خلق فرص عمل يومية فورية لمن لا يمتلكون حسابات بنكية تقليدية، مع ضمان دفع فوري في نفس اليوم عبر تطبيقي بنكيلي ومصرفي.
                    </div>
                    <div className="p-3.5 bg-stone-950 rounded-xl border border-stone-800">
                      <strong className="text-white block mb-1">🤝 3. صدقة وزكاة عصرية فائقة الشفافية</strong>
                      قناة مباشرة للمتبرعين حول العالم؛ يُصدر النظام "إيصال أثر" يثبت الموقع المنظف والمبالغ المودعة في محافظ العمال بدقة ودون أي هدر إداري.
                    </div>
                  </div>
                </div>
              )}

              {activePage === 2 && (
                <div className="space-y-6">
                  <div className="border-b border-stone-800 pb-4">
                    <span className="text-xs font-mono text-emerald-400 block mb-1">وثيقة المشروع الرسمية · الصفحة 2</span>
                    <h2 className="text-xl sm:text-2xl font-bold text-white font-['Outfit']">
                      أدوار المنظومة ونموذج الفرز متعدد المستويات
                    </h2>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-right text-xs border border-stone-800">
                      <thead className="bg-stone-950 text-stone-200 border-b border-stone-800 font-mono">
                        <tr>
                          <th className="p-3">الدور</th>
                          <th className="p-3">المسؤولية الميدانية</th>
                          <th className="p-3">شروط التحقق والأمان</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-800">
                        <tr>
                          <td className="p-3 font-bold text-white">المموّل / المتبرع</td>
                          <td className="p-3">تمويل المكافأة (متبرع دولي، تجار محليون، هيئات خيرية)</td>
                          <td className="p-3 text-emerald-400">إجراءات فورية: بريد، رمز OTP، بوابات دفع قياسية</td>
                        </tr>
                        <tr>
                          <td className="p-3 font-bold text-white">عامل النظافة</td>
                          <td className="p-3">الجهد البدني في جمع القمامة وتعبئتها داخل الموقع</td>
                          <td className="p-3 text-blue-400">إجراءات ميسرة: رقم هاتف مربوط ببنكيلي أو مصرفي، سيلفي حي، ربط IMEI</td>
                        </tr>
                        <tr>
                          <td className="p-3 font-bold text-white">سائق الشاحنة</td>
                          <td className="p-3">نقل الأكياس مباشرة إلى مركز الطمر الفني بتفرغ زينة</td>
                          <td className="p-3 text-amber-400">إجراءات متوسطة: رخصة قيادة صالحة، بطاقة رمادية، صور لصندوق الشاحنة</td>
                        </tr>
                        <tr>
                          <td className="p-3 font-bold text-white">المدقق الميداني</td>
                          <td className="p-3">رصد المكبات، فحص نظافة الموقع، وإصدار رمز QR لصرف المكافأة</td>
                          <td className="p-3 text-purple-400">إجراءات مشددة: الرقم الوطني NNI، مقابلة شخصية، عقد قانوني، تجربة لـ 10 مهام</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className="pt-4 border-t border-stone-800 space-y-2">
                    <h4 className="text-base font-bold text-white font-['Outfit']">مراحل سير العمل التشغيلية</h4>
                    <ol className="list-decimal list-inside space-y-1 text-stone-300">
                      <li><strong>الرصد والحجز:</strong> تحديد المكب وحجز المكافأة في الضمان الذكي لتظهر على الخارطة.</li>
                      <li><strong>الجمع والتعبئة:</strong> قبول العمال للمهمة والتواجد داخل النطاق وتجهيز الأكياس.</li>
                      <li><strong>النقل للمكب:</strong> شحن الشاحنة والتوجه لمركز الطمر الفني (CET) بتفرغ زينة.</li>
                      <li><strong>المعاينة:</strong> فحص المدقق للموقع والتأكد من خلوه التام من المخلفات.</li>
                      <li><strong>الدفع الفوري:</strong> مسح رمز QR لصرف الحصص المالية فوريًا في محافظ العمال.</li>
                    </ol>
                  </div>
                </div>
              )}

              {activePage === 3 && (
                <div className="space-y-6">
                  <div className="border-b border-stone-800 pb-4">
                    <span className="text-xs font-mono text-emerald-400 block mb-1">وثيقة المشروع الرسمية · الصفحة 3</span>
                    <h2 className="text-xl sm:text-2xl font-bold text-white font-['Outfit']">
                      الضمان الذكي والعدالة الحسابية للتوزيع
                    </h2>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-right text-xs border border-stone-800">
                      <thead className="bg-stone-950 text-stone-200 border-b border-stone-800 font-mono">
                        <tr>
                          <th className="p-3">الطرف المستفيد</th>
                          <th className="p-3">النسبة</th>
                          <th className="p-3">معايير التوزيع</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-800">
                        <tr>
                          <td className="p-3 font-bold text-white">رسوم المنصة</td>
                          <td className="p-3 font-mono">4%</td>
                          <td className="p-3">رسوم ثابتة لتغطية السيرفرات والخرائط والرسائل وتطوير النظام.</td>
                        </tr>
                        <tr>
                          <td className="p-3 font-bold text-white">المدقق الميداني</td>
                          <td className="p-3 font-mono text-purple-400">10% - 20%</td>
                          <td className="p-3">10% للمعاينة فقط، أو 20% إذا قام برصد الموقع ونشره وتأكيد نظافته.</td>
                        </tr>
                        <tr>
                          <td className="p-3 font-bold text-white">السائقون</td>
                          <td className="p-3 font-mono text-amber-400">15% - 25%</td>
                          <td className="p-3">15% أساسية + 5% لكل حمولة إضافية منقولة إلى مكب النفايات الرسمي.</td>
                        </tr>
                        <tr>
                          <td className="p-3 font-bold text-white">عمال النظافة</td>
                          <td className="p-3 font-mono text-emerald-400">51% - 71%</td>
                          <td className="p-3">نصيب الأسد، يُقسم بالتساوي بين العمال المتواجدين داخل النطاق الجغرافي.</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className="pt-4 border-t border-stone-800">
                    <h4 className="text-base font-bold text-white mb-2 font-['Outfit']">مستويات المهام وعدد العمال</h4>
                    <ul className="space-y-1.5 text-xs text-stone-300">
                      <li>• <strong>مستوى 1 (صغير):</strong> 1-5 أكياس (زاوية شارع). عاملان إلى 3، وسائق واحد. مكافأة: ~15$.</li>
                      <li>• <strong>مستوى 2 (متوسط):</strong> 5-15 كيساً (زقاق). حتى 5 عمال، وسائقان. مكافأة: ~45$.</li>
                      <li>• <strong>مستوى 3 (كبير):</strong> أكثر من 15 كيساً (ساحة فارغة). حتى 10 عمال، و3 سائقين. مكافأة: ~100$ فما فوق.</li>
                    </ul>
                  </div>
                </div>
              )}

              {activePage === 4 && (
                <div className="space-y-6">
                  <div className="border-b border-stone-800 pb-4">
                    <span className="text-xs font-mono text-emerald-400 block mb-1">وثيقة المشروع الرسمية · الصفحة 4</span>
                    <h2 className="text-xl sm:text-2xl font-bold text-white font-['Outfit']">
                      منطقة التبرعات وإيصال الأثر الشفاف
                    </h2>
                  </div>
                  <p>
                    أحد التحديات الرئيسية هو تأمين التمويل عندما يكون المتبرع بعيداً عن نواكشوط. تحل المنصة ذلك بتحويل المدققين إلى راصدين يوثقون المكبات بصور ذات إحداثيات ويعرضونها على المتبرعين في أي مكان في العالم.
                  </p>
                  <div className="p-4 sm:p-6 bg-stone-950 border border-stone-800 rounded-2xl space-y-3">
                    <h4 className="text-base sm:text-lg font-bold text-white font-['Outfit']">إيصال الأثر وشفافية المصارف</h4>
                    <p className="text-xs text-stone-300">
                      عند تمويل مهمة بقيمة 50$، يستلم المتبرع إشعاراً فورياً يتضمن سلسلة الأدلة المصورة الأربعة وبيان الصرف الدقيق:
                    </p>
                    <div className="font-mono text-xs text-emerald-400 space-y-1 bg-stone-900 p-3 rounded-lg border border-stone-800">
                      <div>2.00$ (4%) – تشغيل المنصة والبنية التحتية</div>
                      <div>10.00$ (20%) – المدققة (فاطمة ت. - رصد ومعاينة)</div>
                      <div>11.00$ (22%) – السائق (عمر س. - حمولتان للمكب)</div>
                      <div>27.00$ (54%) – عمال النظافة (مقسومة على 3 عمال)</div>
                    </div>
                  </div>
                </div>
              )}

              {activePage === 5 && (
                <div className="space-y-6">
                  <div className="border-b border-stone-800 pb-4">
                    <span className="text-xs font-mono text-emerald-400 block mb-1">وثيقة المشروع الرسمية · الصفحة 5</span>
                    <h2 className="text-xl sm:text-2xl font-bold text-white font-['Outfit']">
                      هندسة الأمان ومنع الاحتيال
                    </h2>
                  </div>
                  <div className="space-y-3">
                    <div className="p-3.5 bg-stone-950 rounded-xl border border-stone-800">
                      <h4 className="font-bold text-white text-sm mb-1">1. منع العامل الوهمي (القفل الزمكاني)</h4>
                      <p className="text-xs text-stone-400">إلزامية البقاء الميداني ومسح رمز QR في ختام العمل؛ مغادرة الموقع مبكراً تسقط الحصة المالية وتمنح لبقية العمال.</p>
                    </div>
                    <div className="p-3.5 bg-stone-950 rounded-xl border border-stone-800">
                      <h4 className="font-bold text-white text-sm mb-1">2. منع الرمي العشوائي (التحقق المزدوج)</h4>
                      <p className="text-xs text-stone-400">قفل زر استلام أجرة النقل حتى تطابق إحداثيات السائق مكب مركز الطمر الفني بتفرغ زينة وتصوير الشاحنة فارغة هناك.</p>
                    </div>
                    <div className="p-3.5 bg-stone-950 rounded-xl border border-stone-800">
                      <h4 className="font-bold text-white text-sm mb-1">3. منع تواطؤ المدققين</h4>
                      <p className="text-xs text-stone-400">توزيع عشوائي للمهام عبر خوارزمية ذكية، مع نشر صور التدقيق للعلن وتجميد حساب أي مخالف فوراً.</p>
                    </div>
                    <div className="p-3.5 bg-stone-950 rounded-xl border border-stone-800">
                      <h4 className="font-bold text-white text-sm mb-1">مهلة الـ 15 دقيقة لانقطاع التغطية</h4>
                      <p className="text-xs text-stone-400">تخزين بيانات التواجد مشفرة محلياً أثناء ضعف الشبكة لضمان عدم حرمان أي عامل من مستحقاته دون ذنب.</p>
                    </div>
                  </div>
                </div>
              )}

              {activePage === 6 && (
                <div className="space-y-6">
                  <div className="border-b border-stone-800 pb-4">
                    <span className="text-xs font-mono text-emerald-400 block mb-1">وثيقة المشروع الرسمية · الصفحة 6</span>
                    <h2 className="text-xl sm:text-2xl font-bold text-white font-['Outfit']">
                      خطة الإطلاق والنمو الميداني
                    </h2>
                  </div>
                  <div className="space-y-3">
                    <div className="p-3.5 bg-stone-950 rounded-xl border border-stone-800">
                      <strong className="text-emerald-400 block mb-1">المرحلة 1: التجربة المصغرة (الأسبوعان 1-2)</strong>
                      تمويل ذاتي تأسيسي (300$) لتنظيف 15-20 مكباً في تفرغ زينة والقصر وتوثيق النتائج بالفيديو والتأكد من سرعة بنكيلي.
                    </div>
                    <div className="p-3.5 bg-stone-950 rounded-xl border border-stone-800">
                      <strong className="text-amber-400 block mb-1">المرحلة 2: السيولة والمصداقية المحلية (الأسبوعان 3-4)</strong>
                      جذب أكثر من 50 عاملاً وسائقاً نتيجة الدفع المباشر في نفس اليوم وبناء ثقة شعبية واسعة.
                    </div>
                    <div className="p-3.5 bg-stone-950 rounded-xl border border-stone-800">
                      <strong className="text-blue-400 block mb-1">المرحلة 3: التوسع العالمي والرعاية المؤسسية (الشهر الثاني فصاعداً)</strong>
                      إطلاق حملات تمويل إسلامية عالمية ورعاية شركات الاتصالات والبنوك لنظافة محيط فروعها في نواكشوط.
                    </div>
                  </div>
                  <div className="p-4 bg-stone-950 border border-stone-800 rounded-xl">
                    <h4 className="font-bold text-white mb-1">خاتمة</h4>
                    <p className="text-xs text-stone-300">
                      هذا المشروع ليس مجرد تطبيق، بل هو نموذج اقتصادي متكامل يعيد الاعتبار لكرامة العمل، ويمنح المتبرعين حول العالم وسيلة ثورية لتغيير واقع نواكشوط البيئي زقاقاً تلو الآخر.
                    </p>
                  </div>
                </div>
              )}
            </>
          )}

          {/* ===================== FRENCH / ENGLISH PROSPECTUS ===================== */}
          {language !== 'ar' && (
            <>
              {activePage === 1 && (
                <div className="space-y-6">
                  <div className="border-b border-stone-800 pb-4">
                    <span className="text-xs font-mono text-emerald-400 block mb-1">
                      {language === 'fr' ? 'PROSPECTUS DU PROJET · PAGE 1' : 'PROJECT PROSPECTUS · PAGE 1'}
                    </span>
                    <h2 className="text-xl sm:text-3xl font-bold text-white font-['Outfit']">
                      {language === 'fr' ? 'Plateforme de Primes de Salubrité de Nouakchott' : 'Nouakchott Trash Bounty Platform'}
                    </h2>
                  </div>

                  <div>
                    <h4 className="text-base sm:text-lg font-bold text-white mb-2 font-['Outfit']">
                      {language === 'fr' ? 'Résumé Exécutif' : 'Executive Summary'}
                    </h4>
                    <p className="mb-4">
                      {language === 'fr'
                        ? "Nouakchott, comme de nombreuses métropoles en expansion rapide, fait face à une crise de salubrité due aux limites des infrastructures publiques et aux dépôts sauvages. Cette plateforme introduit un marché gig-economy décentralisé qui transforme l'assainissement urbain en opportunité économique rentable et transparente."
                        : "Nouakchott, like many rapidly expanding cities, faces a severe sanitation crisis driven by a combination of governmental infrastructure strain and localized civic apathy regarding waste disposal. The result is illegal dumping and heavy littering that impacts public health and city aesthetics. The Nouakchott Trash Bounty Platform introduces a decentralized, gig-economy marketplace that turns urban cleanup into a profitable and transparently funded endeavor."}
                    </p>
                    <p>
                      {language === 'fr'
                        ? "En associant un séquestre intelligent à une vérification mobile stricte, nous connectons les capitaux de la charité mondiale (Sadaqah / Zakat) et des entreprises locales au vivier de travailleurs de la ville."
                        : "By engineering a smart escrow system paired with strict mobile verification, we align the capital of global charity and local business with the massive, untapped labor pool of the city's everyday citizens."}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-stone-800 space-y-3">
                    <h4 className="text-base sm:text-lg font-bold text-white mb-2 font-['Outfit']">
                      {language === 'fr' ? 'Les Trois Piliers Fondamentaux' : 'Three Core Pillars'}
                    </h4>
                    <div className="p-3.5 bg-stone-950 rounded-xl border border-stone-800">
                      <strong className="text-white block mb-1">🌍 1. {language === 'fr' ? 'Infrastructure Civique' : 'Civic Infrastructure'}</strong>
                      {language === 'fr'
                        ? "Résoudre la crise en incitant directement les citoyens. Plutôt que d'attendre l'action municipale, la plateforme place des primes sur les points noirs, transformant les résidents en brigade d'intervention rapide."
                        : "Solving the crisis by directly incentivizing citizens. Instead of waiting for municipal intervention, the platform places cash bounties on problem areas, transforming residents into a rapid-response sanitation fleet to create cleaner, safer urban spaces."}
                    </div>
                    <div className="p-3.5 bg-stone-950 rounded-xl border border-stone-800">
                      <strong className="text-white block mb-1">💵 2. {language === 'fr' ? 'Autonomisation Économique' : 'Economic Empowerment'}</strong>
                      {language === 'fr'
                        ? "Créer des emplois quotidiens accessibles sans compte bancaire formel. L'intégration de Bankily et Masrvi garantit un versement direct le jour même."
                        : "Creating immediate, accessible daily jobs for citizens who lack formal work experience. By integrating with local mobile money APIs (Bankily and Masrvi), the platform guarantees same-day payouts."}
                    </div>
                    <div className="p-3.5 bg-stone-950 rounded-xl border border-stone-800">
                      <strong className="text-white block mb-1">🤝 3. {language === 'fr' ? 'Sadaqah & Zakat Modernes' : 'Modern Charity (Sadaqah / Zakat)'}</strong>
                      {language === 'fr'
                        ? "Fournir un canal 100% transparent pour les donateurs mondiaux avec un reçu d'impact photographique prouvant la zone nettoyée et le versement reçu par chaque travailleur."
                        : "Providing a hyper-transparent pipeline for global donors. The platform issues a precise Impact Receipt proving exactly which zone was cleaned, and exactly which local workers received the funds."}
                    </div>
                  </div>
                </div>
              )}

              {activePage === 2 && (
                <div className="space-y-6">
                  <div className="border-b border-stone-800 pb-4">
                    <span className="text-xs font-mono text-emerald-400 block mb-1">
                      {language === 'fr' ? 'PROSPECTUS DU PROJET · PAGE 2' : 'PROJECT PROSPECTUS · PAGE 2'}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-bold text-white font-['Outfit']">
                      {language === 'fr' ? 'Rôles & Niveaux de Contrôle' : 'Marketplace Roles & Tiered Vetting'}
                    </h2>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border border-stone-800">
                      <thead className="bg-stone-950 text-stone-200 border-b border-stone-800 font-mono">
                        <tr>
                          <th className="p-3">Role</th>
                          <th className="p-3">Responsibility</th>
                          <th className="p-3">Vetting & Security Lock</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-800">
                        <tr>
                          <td className="p-3 font-bold text-white">The Poster (Donor)</td>
                          <td className="p-3">Funds the bounty (international donor, local merchant, civic entity).</td>
                          <td className="p-3 text-emerald-400">Zero Friction. Email, OTP, and standard payment gateway AML.</td>
                        </tr>
                        <tr>
                          <td className="p-3 font-bold text-white">The Cleaner</td>
                          <td className="p-3">Performs bagging and staging trash on site within geofence.</td>
                          <td className="p-3 text-blue-400">Low Friction. Phone number linked to Bankily/Masrvi ID, liveness selfie, IMEI lock.</td>
                        </tr>
                        <tr>
                          <td className="p-3 font-bold text-white">The Driver</td>
                          <td className="p-3">Transports staged bags directly to municipal dump (CET de Tevragh Zeina).</td>
                          <td className="p-3 text-amber-400">Medium Friction. Valid Driver’s License, carte grise, vehicle bed photo verification.</td>
                        </tr>
                        <tr>
                          <td className="p-3 font-bold text-white">The Validator</td>
                          <td className="p-3">Scouts jobs, inspects cleanups on-site, authorizes release of escrow funds.</td>
                          <td className="p-3 text-purple-400">High Friction. National ID (NNI), interview, legal agreement, probationary period.</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activePage === 3 && (
                <div className="space-y-6">
                  <div className="border-b border-stone-800 pb-4">
                    <span className="text-xs font-mono text-emerald-400 block mb-1">
                      {language === 'fr' ? 'PROSPECTUS DU PROJET · PAGE 3' : 'PROJECT PROSPECTUS · PAGE 3'}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-bold text-white font-['Outfit']">
                      {language === 'fr' ? 'Séquestre Intelligent & Économie Dynamique' : 'Smart Escrow & Dynamic Economics'}
                    </h2>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border border-stone-800">
                      <thead className="bg-stone-950 text-stone-200 border-b border-stone-800 font-mono">
                        <tr>
                          <th className="p-3">Stakeholder</th>
                          <th className="p-3">Percentage</th>
                          <th className="p-3">Distribution Logic</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-800">
                        <tr>
                          <td className="p-3 font-bold text-white">Platform Fee</td>
                          <td className="p-3 font-mono">4%</td>
                          <td className="p-3">Fixed fee to cover server costs, Maps APIs, SMS OTP, dev upkeep.</td>
                        </tr>
                        <tr>
                          <td className="p-3 font-bold text-white">The Validator</td>
                          <td className="p-3 font-mono text-purple-400">10% - 20%</td>
                          <td className="p-3">10% if verification only; 20% if actively scouted, posted & verified.</td>
                        </tr>
                        <tr>
                          <td className="p-3 font-bold text-white">The Drivers</td>
                          <td className="p-3 font-mono text-amber-400">15% - 25%</td>
                          <td className="p-3">15% base pool + 5% per extra required truckload to CET landfill.</td>
                        </tr>
                        <tr>
                          <td className="p-3 font-bold text-white">The Cleaners</td>
                          <td className="p-3 font-mono text-emerald-400">51% - 71%</td>
                          <td className="p-3">Largest share. Divided equally among Cleaners in geofence scanning final QR.</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activePage === 4 && (
                <div className="space-y-6">
                  <div className="border-b border-stone-800 pb-4">
                    <span className="text-xs font-mono text-emerald-400 block mb-1">
                      {language === 'fr' ? 'PROSPECTUS DU PROJET · PAGE 4' : 'PROJECT PROSPECTUS · PAGE 4'}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-bold text-white font-['Outfit']">
                      {language === 'fr' ? 'Zone de Dons & Reçu d\'Impact' : 'The "Donation Zone" & Remote Funding'}
                    </h2>
                  </div>
                  <p>
                    {language === 'fr'
                      ? "Les validateurs arpentent les quartiers, localisent les dépôts sauvages et prennent des photos horodatées avec coordonnées GPS. Les donateurs internationaux parcourent le flux d'opportunités et financent un nettoyage en quelques clics."
                      : "Validators walk through neighborhoods, locate dump sites, and take GPS-stamped Before photos. International donors browse the live feed of pending jobs, funding specific cleanups from anywhere in the world."}
                  </p>
                  <div className="p-4 sm:p-6 bg-stone-950 border border-stone-800 rounded-2xl space-y-3 font-mono text-xs text-emerald-400">
                    <div className="text-white font-bold font-sans text-sm">Impact Receipt Breakdown:</div>
                    <div>$2.00 (4%) – Platform Operations</div>
                    <div>$10.00 (20%) – Validator (Fatima T. - Scouted)</div>
                    <div>$11.00 (22%) – Driver (Omar S. - 2 loads)</div>
                    <div>$27.00 (54%) – Cleaners (Divided among 3 workers)</div>
                  </div>
                </div>
              )}

              {activePage === 5 && (
                <div className="space-y-6">
                  <div className="border-b border-stone-800 pb-4">
                    <span className="text-xs font-mono text-emerald-400 block mb-1">
                      {language === 'fr' ? 'PROSPECTUS DU PROJET · PAGE 5' : 'PROJECT PROSPECTUS · PAGE 5'}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-bold text-white font-['Outfit']">
                      {language === 'fr' ? 'Architecture de Sécurité' : 'Security & Fraud Prevention'}
                    </h2>
                  </div>
                  <div className="space-y-3 text-xs">
                    <div className="p-3.5 bg-stone-950 rounded-xl border border-stone-800">
                      <strong className="text-white block mb-1">1. The Ghost Worker Fix:</strong>
                      GPS presence inside 30m radius required + physical scan of Validator on-site QR code. Leaving early forfeits pay.
                    </div>
                    <div className="p-3.5 bg-stone-950 rounded-xl border border-stone-800">
                      <strong className="text-white block mb-1">2. The Dump & Run Fix:</strong>
                      Double checkpoint: Photo loaded at staging site + Photo empty inside CET de Tevragh Zeina municipal landfill polygon.
                    </div>
                    <div className="p-3.5 bg-stone-950 rounded-xl border border-stone-800">
                      <strong className="text-white block mb-1">3. Validator Collusion Prevention:</strong>
                      Algorithmic Blind Dispatch assigns auditors randomly; public photo logs allow immediate donor verification.
                    </div>
                    <div className="p-3.5 bg-stone-950 rounded-xl border border-stone-800">
                      <strong className="text-white block mb-1">15-Minute Offline Grace Period:</strong>
                      Protects workers against Mauritanian mobile network drops via encrypted local location timestamping.
                    </div>
                  </div>
                </div>
              )}

              {activePage === 6 && (
                <div className="space-y-6">
                  <div className="border-b border-stone-800 pb-4">
                    <span className="text-xs font-mono text-emerald-400 block mb-1">
                      {language === 'fr' ? 'PROSPECTUS DU PROJET · PAGE 6' : 'PROJECT PROSPECTUS · PAGE 6'}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-bold text-white font-['Outfit']">
                      {language === 'fr' ? 'Plan de Déploiement & Conclusion' : 'Go-To-Market & Rollout Strategy'}
                    </h2>
                  </div>
                  <div className="space-y-3 text-xs">
                    <div className="p-3.5 bg-stone-950 rounded-xl border border-stone-800">
                      <strong className="text-emerald-400 block mb-0.5">Phase 1: Micro-Pilot (Weeks 1–2)</strong>
                      $300 initial seed for 15–20 bounties in Tevragh-Zeina and Ksar to test GPS tracking and Bankily APIs.
                    </div>
                    <div className="p-3.5 bg-stone-950 rounded-xl border border-stone-800">
                      <strong className="text-amber-400 block mb-0.5">Phase 2: Local Credibility (Weeks 3–4)</strong>
                      Guaranteed same-day mobile payouts trigger viral adoption among local youth and truck drivers.
                    </div>
                    <div className="p-3.5 bg-stone-950 rounded-xl border border-stone-800">
                      <strong className="text-blue-400 block mb-0.5">Phase 3: Global Scaling (Month 2+)</strong>
                      Crowdfunding on global Islamic platforms and corporate CSR cleanups with telecom and banks.
                    </div>
                  </div>
                  <div className="p-4 bg-stone-950 border border-stone-800 rounded-xl text-xs text-stone-300">
                    <strong className="text-white block mb-1">Conclusion:</strong>
                    The platform empowers citizens of Nouakchott to take ownership of their streets, while giving global donors a revolutionary, transparent way to physically change the world.
                  </div>
                </div>
              )}
            </>
          )}

        </div>

        {/* Modal Bottom Pagination */}
        <div className="p-3.5 sm:p-5 bg-stone-950 border-t border-stone-800 flex items-center justify-between text-xs">
          <button
            disabled={activePage === 1}
            onClick={() => setActivePage((p) => Math.max(1, p - 1))}
            className="px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-lg bg-stone-800 hover:bg-stone-700 disabled:opacity-40 text-stone-200 transition-colors"
          >
            {t.prospectus.prevBtn}
          </button>
          <span className="font-mono text-stone-400 text-[11px] sm:text-xs">
            {t.prospectus.pageLabel} {activePage} / 6
          </span>
          <button
            disabled={activePage === 6}
            onClick={() => setActivePage((p) => Math.min(6, p + 1))}
            className="px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white font-semibold transition-colors"
          >
            {t.prospectus.nextBtn}
          </button>
        </div>

      </div>
    </div>
  );
};
