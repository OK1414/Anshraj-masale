'use client';

import React from 'react';
import Image from 'next/image';
import {
  Flame,
  Sparkles,
  ShieldCheck,
  Wheat,
  UtensilsCrossed,
  HeartHandshake,
  CheckCircle2,
  Package,
  Heart,
  Soup,
} from 'lucide-react';

export function MarathiHeritageSection() {
  const marathiPoints = [
    {
      icon: Flame,
      titleMarathi: 'लोखंडी कढईत मंद आचेवर स्वतंत्र भाजणी',
      titleEnglish: 'Slow Roasting in Cast-Iron Kadhais',
      descMarathi:
        'प्रत्येक मसाला घटक (धने, जिरे, दगडफूल, खसखस, सुके खोबरे, लवंग, दालचिनी) स्वतंत्रपणे मंद आचेवर भाजला जातो. त्यामुळे मसाल्याचा नैसर्गिक घमघमाट आणि खमंग चव कायम राहते.',
      highlight: 'मंद भाजणी',
    },
    {
      icon: Sparkles,
      titleMarathi: 'दगडी पाटा-वरवंटा व कमी गतीचे शीत दळण',
      titleEnglish: 'Cold Stone-Ground Pulverising (Below 40°C)',
      descMarathi:
        'अतिवेगाने चालणाऱ्या आधुनिक मिक्सरमुळे मसाले तापतात व त्यांचे नैसर्गिक तेल नष्ट होते. आम्ही तापमान ४०°C च्या आत ठेवून दळतो, ज्यामुळे वाष्पशील सुगंधी तेले सुरक्षित राहतात.',
      highlight: '४०°C खाली दळण',
    },
    {
      icon: ShieldCheck,
      titleMarathi: '१००% शुद्ध व भेसळमुक्त हमी',
      titleEnglish: '100% Pure & Chemical-Free',
      descMarathi:
        'कोणताही कृत्रिम लाल रंग (Rhodamine B) नाही, केमिकल प्रिजर्व्हेटिव्ह नाही, आणि लाकडी भुसा किंवा स्टार्चची भेसळ नाही. घरातील लहान मुलांपासून वृद्धांपर्यंत १००% सुरक्षित.',
      highlight: 'शून्य भेसळ',
    },
    {
      icon: Wheat,
      titleMarathi: 'शेतकऱ्यांकडून थेट निवडक खरेदी',
      titleEnglish: 'Direct Regional Farmer Sourcing',
      descMarathi:
        'सांगलीची ५.२%+ करक्युमिनयुक्त राजापुरी हळद, ब्याडगी व संकेश्वरी लाल मिरच्या, राजस्थानचे कोवळे धने आणि सोलापूरचे खमंग शेंगदाणे थेट शेतकऱ्यांकडून स्वच्छ करून घेतले जातात.',
      highlight: 'शेतकरी भागीदारी',
    },
    {
      icon: UtensilsCrossed,
      titleMarathi: 'अस्सल गावरान तर्री आणि ठसका',
      titleEnglish: 'Authentic Maharashtrian Tarri & Thaska',
      descMarathi:
        'कोल्हापुरी मिसळ, तांबडा-पांढरा रस्सा, भरली वांगी, शेवभाजी किंवा कटाची आमटी—प्रत्येक पारंपरिक जेवणाला देतो नैसर्गिक लालभडक रंग, दाटपणा आणि अस्सल घरगुती स्वाद.',
      highlight: 'अस्सल स्वाद',
    },
    {
      icon: HeartHandshake,
      titleMarathi: 'करवीर-कोल्हापूरची घरगुती परंपरा',
      titleEnglish: 'Heirloom Kolhapur Recipe by Radhika Patil',
      descMarathi:
        'खुपिरे (करवीर, कोल्हापूर) येथील सौ. राधिका सुशांत पाटील यांच्या मार्गदर्शनाखाली आजींच्या जुन्या हिशोबाने तयार केलेले मसाले व चटण्या. हजारो गृहिणींचा अतूट विश्वास.',
      highlight: 'कोल्हापुरी वारसा',
    },
    {
      icon: Package,
      titleMarathi: 'हवाबंद काचेच्या बरणीतील पॅकिंग',
      titleEnglish: 'Fresh Glass-Jar Packaging for Chutneys & Pickles',
      descMarathi:
        'आमची खमंग शेंगदाणा चटणी आणि पाचक गोड लिंबू लोणचे २०० ग्रॅमच्या प्रीमियम काचेच्या बरणीत हवाबंद पॅक केले जाते, ज्यामुळे प्लास्टिकचा संपर्क टाळला जातो व चव ६ महिने ताजी राहते.',
      highlight: 'काचेची बरणी',
    },
    {
      icon: Heart,
      titleMarathi: 'पाचक व आरोग्यदायी आयुर्वेदिक घटक',
      titleEnglish: 'Digestive & Gut-Friendly Natural Ingredients',
      descMarathi:
        'जिरे, धने, हिंग, सुंठ आणि पारंपरिक दगडफूल पचनक्रिया सुधारण्यास मदत करतात. आमचे मसाले छातीत जळजळ किंवा पित्त होऊ न देता जेवणाची पचनक्षमता वाढवतात.',
      highlight: 'पाचक गुणधर्म',
    },
  ];

  const popularDishes = [
    { marathi: 'कटाची आमटी', english: 'Katachi Amti', masala: 'अंशराज गोडा मसाला' },
    { marathi: 'झणझणीत कोल्हापुरी मिसळ', english: 'Kolhapuri Misal', masala: 'कांदा लसूण मसाला' },
    { marathi: 'गावरान तांबडा रस्सा', english: 'Tambda Rassa', masala: 'कोल्हापुरी स्पेशल मसाला' },
    { marathi: 'पारंपरिक भरली वांगी', english: 'Bharli Vangi', masala: 'गोडा + शेंगदाणा कूट' },
    { marathi: 'सुगंधी मसाले भात', english: 'Masale Bhaat', masala: 'शाही गरम मसाला' },
    { marathi: 'ज्वारी भाकरी व शेंगदाणा चटणी', english: 'Bhakri & Chutney', masala: 'काचेच्या बरणीतील चटणी' },
  ];

  const cookingTips = [
    {
      tipMarathi: 'फोडणी करताना गॅस मंद ठेवावा व मसाला टाकल्यानंतर लगेच २ चमचे कोमट पाणी किंवा टोमॅटो प्युरी घालावी, ज्यामुळे मसाल्याचा सुगंध जळत नाही.',
      title: 'सुगंध टिकवण्याची युक्ती',
    },
    {
      tipMarathi: 'आमटी किंवा रस्सा उतरवण्याच्या २ मिनिटे आधी चिमूटभर अंशराज गोडा मसाला वरून घातल्यास आमटीला केवढ्याचा व दगडफुलाचा मंद घमघमाट येतो.',
      title: 'गोडा मसाल्याची खास टीप',
    },
    {
      tipMarathi: 'लोणच्यात ओला चमचा वापरू नये. कोरड्या लाकडी किंवा स्टीलच्या चमच्यानेच वाढल्यास लिंबू लोणचे वर्षभर उत्तम टिकते.',
      title: 'लोणचे टिकवण्याची पद्धत',
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-[#F7F2E8] via-[#FAF7F2] to-[#F7F2E8] border-b border-[#EBE4D8] relative overflow-hidden">
      {/* Decorative Warm Indian Paisley Accent Background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-600/5 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#991B1B]/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header with Authentic Marathi Title */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-[#991B1B]/10 text-[#991B1B] rounded-full text-xs font-bold tracking-wide uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>अस्सल महाराष्ट्रीयन परंपरा · Maharashtrian Heritage & Marathi Quality Points</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#1C1917] tracking-tight leading-tight">
            अंशराज परंपरेचे ८ खास पैलू
          </h2>

          <p className="font-serif text-base sm:text-xl text-[#991B1B] font-bold mt-2">
            “कोल्हापुरी चवीचा वारसा — पारंपरिक चव आणि घरचा अस्सल स्वाद”
          </p>

          <p className="text-xs sm:text-sm text-[#57534E] mt-3 leading-relaxed">
            घरोघरी अन्नपूर्णा प्रसन्न करणारी पारंपरिक चव, नैसर्गिक सुगंध आणि शुद्धतेची त्रिसूत्री. आमचे मसाले केवळ तिखटपणा देत नाहीत, तर जेवणाचा आत्मा जागवतात.
          </p>
        </div>

        {/* 8 Key Marathi Points Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {marathiPoints.map((pt, idx) => {
            const Icon = pt.icon;
            return (
              <div
                key={idx}
                className="bg-white p-5 rounded-2xl border border-[#EBE4D8] hover:border-[#991B1B]/40 hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-3.5">
                    <div className="w-11 h-11 rounded-xl bg-amber-100 text-[#991B1B] flex items-center justify-center group-hover:bg-[#991B1B] group-hover:text-amber-100 transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-bold text-[#991B1B] bg-red-50 border border-red-100 px-2 py-0.5 rounded-full">
                      {pt.highlight}
                    </span>
                  </div>

                  {/* Marathi Main Title */}
                  <h3 className="font-serif text-base font-bold text-[#1C1917] group-hover:text-[#991B1B] transition-colors leading-snug">
                    {pt.titleMarathi}
                  </h3>

                  {/* English Subtitle */}
                  <div className="text-[11px] font-medium text-[#78716C] mb-2.5">
                    {pt.titleEnglish}
                  </div>

                  {/* Description in Marathi */}
                  <p className="text-xs text-[#57534E] leading-relaxed">
                    {pt.descMarathi}
                  </p>
                </div>

                <div className="pt-3 mt-3 border-t border-[#F2EDE4] flex items-center gap-1.5 text-[11px] text-emerald-800 font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>प्रमाणित पारंपरिक पद्धत</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Traditional Dish Pairing Showcase */}
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#EBE4D8] shadow-xs mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
            <div>
              <span className="text-xs uppercase font-bold text-[#991B1B] tracking-wider block">
                पारंपरिक मेजवानी व चव
              </span>
              <h4 className="font-serif text-xl sm:text-2xl font-bold text-[#1C1917]">
                अंशराज मसाल्यांसोबत खुलणारी अस्सल महाराष्ट्रीयन पक्वान्ने
              </h4>
            </div>
            <div className="text-xs text-[#78716C]">
              कटाची आमटीपासून ते गावरान तांबडा रस्सा व भाकरीपर्यंत
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {popularDishes.map((dish, i) => (
              <div
                key={i}
                className="p-3.5 bg-[#FAF7F2] rounded-xl border border-[#EBE4D8] text-center hover:bg-amber-50 hover:border-amber-300 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="font-serif font-bold text-xs sm:text-sm text-[#1C1917]">
                    {dish.marathi}
                  </div>
                  <div className="text-[10px] text-[#78716C] mt-0.5">
                    {dish.english}
                  </div>
                </div>
                <div className="mt-2 text-[10px] font-semibold text-[#991B1B] bg-white border border-[#EAE2D5] rounded py-0.5 px-1">
                  {dish.masala}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Marathi Traditional Cooking Tips Card */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {cookingTips.map((tip, idx) => (
            <div
              key={idx}
              className="p-4 bg-amber-50/70 rounded-xl border border-amber-200/80 text-xs text-[#44403C] space-y-1.5"
            >
              <div className="flex items-center gap-2 text-[#991B1B] font-bold">
                <Soup className="w-4 h-4" />
                <span>{tip.title}</span>
              </div>
              <p className="leading-relaxed text-[#57534E]">
                {tip.tipMarathi}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
