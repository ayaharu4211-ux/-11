
import React, { useState, useEffect } from 'react';
import { 
  Heart, 
  ShieldCheck, 
  Search, 
  CheckCircle2, 
  ArrowRight, 
  Star, 
  MessageCircle,
  Clock,
  Laptop,
  Users,
  Quote
} from 'lucide-react';

// --- Constants ---
const NOTE_URL = "https://note.com/ouchi_work5416";

// --- Components ---

const SectionTitle: React.FC<{ title: string; subtitle?: string; light?: boolean }> = ({ title, subtitle, light }) => (
  <div className="text-center mb-10 px-4">
    <h2 className={`text-2xl md:text-3xl font-bold mb-3 font-serif ${light ? 'text-white' : 'text-[#8D6E63]'}`}>
      {title}
    </h2>
    {subtitle && <p className={`text-sm md:text-base leading-relaxed ${light ? 'text-white/80' : 'text-gray-500'}`}>{subtitle}</p>}
    <div className={`w-10 h-1 mx-auto mt-4 rounded-full ${light ? 'bg-white' : 'bg-[#D7CCC8]'}`}></div>
  </div>
);

const Header: React.FC = () => (
  <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-[#F0F0F0]">
    <div className="container mx-auto px-4 py-4 flex justify-between items-center">
      <h1 className="text-lg md:text-xl font-bold text-[#8D6E63] font-serif tracking-tight">
        女性向け在宅ワーク求人ナビ
      </h1>
      <a 
        href={NOTE_URL} 
        target="_blank" 
        rel="noopener noreferrer"
        className="hidden sm:flex items-center gap-2 bg-[#8D6E63] text-white px-5 py-2 rounded-full text-xs font-bold hover:bg-[#6D4C41] transition-colors"
      >
        求人ガイド <ArrowRight size={14} />
      </a>
    </div>
  </header>
);

const Hero: React.FC = () => (
  <section className="relative overflow-hidden bg-[#FDF2F5] pt-16 pb-20 md:pt-24 md:pb-32">
    <div className="container mx-auto px-6 relative z-10 max-w-4xl text-center">
      <div className="inline-block bg-white text-[#EC407A] px-4 py-1.5 rounded-full text-xs font-bold mb-8 shadow-sm border border-[#FCE4EC]">
        30代〜50代・在宅ワーク初心者さん向け
      </div>
      <h2 className="text-3xl md:text-5xl font-bold leading-[1.4] md:leading-[1.3] mb-8 font-serif text-[#4E342E]">
        家事や育児の合間に、<br />
        <span className="text-[#EC407A] relative inline-block">
          自分らしく
          <span className="absolute bottom-1 left-0 w-full h-2 bg-[#F8BBD0]/40 -z-10"></span>
        </span>働ける場所を。
      </h2>
      <p className="text-gray-600 text-base md:text-lg mb-10 leading-relaxed max-w-2xl mx-auto">
        「スキルがないから」「怪しい求人が多そう」と諦めていませんか？<br className="hidden md:block" />
        厳選された安全な情報だけをお届けし、<br className="hidden md:block" />
        あなたの「おうち時間」を価値あるものに変えるお手伝いをします。
      </p>
      <div className="flex flex-col items-center gap-4">
        <a 
          href={NOTE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto bg-[#EC407A] text-white px-10 py-5 rounded-full text-lg font-bold shadow-lg hover:shadow-xl hover:bg-[#D81B60] transition-all flex items-center justify-center gap-2"
        >
          無料ガイドを今すぐ読む <ArrowRight />
        </a>
        <p className="text-xs text-gray-400 mt-4 flex items-center gap-1">
          <CheckCircle2 size={14} className="text-[#4DB6AC]" /> 満足度 4.8 / 5.0 （利用者1,200名突破）
        </p>
      </div>
    </div>
    {/* Decorative Elements */}
    <div className="absolute top-10 right-[10%] w-32 h-32 bg-[#F8BBD0] rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
    <div className="absolute bottom-10 left-[10%] w-40 h-40 bg-[#B2EBF2] rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse delay-700"></div>
  </section>
);

const Features: React.FC = () => (
  <section className="py-20 bg-white">
    <div className="container mx-auto px-6">
      <SectionTitle 
        title="選ばれる3つの特徴" 
        subtitle="在宅ワーク初心者でも安心してステップアップできる環境を整えています" 
      />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {[
          {
            icon: <Heart className="text-[#EC407A]" size={32} />,
            title: "女性に特化した厳選求人",
            desc: "家事・育児と両立しやすい時間設定や、ブランクがある方も歓迎の求人を中心にセレクトしています。"
          },
          {
            icon: <ShieldCheck className="text-[#4DB6AC]" size={32} />,
            title: "安全性を徹底調査",
            desc: "不透明な登録料や高額教材の販売などがない、信頼できる企業・サービスのみをご紹介。初心者でも安心です。"
          },
          {
            icon: <MessageCircle className="text-[#BA68C8]" size={32} />,
            title: "実践的なガイド記事",
            desc: "単なる求人紹介だけでなく、履歴書の書き方や面接対策、効率的な働き方のコツまでnoteで完全公開中。"
          }
        ].map((item, idx) => (
          <div key={idx} className="bg-[#FAF7F2] p-8 rounded-2xl border border-transparent hover:border-[#FCE4EC] transition-all text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white mb-6 shadow-sm">
              {item.icon}
            </div>
            <h3 className="text-lg font-bold mb-4 text-[#4E342E] font-serif">{item.title}</h3>
            <p className="text-gray-600 leading-relaxed text-sm">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Safety: React.FC = () => (
  <section className="py-20 bg-[#F0F7F7]">
    <div className="container mx-auto px-6">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl overflow-hidden shadow-sm flex flex-col md:flex-row border border-[#E0F2F1]">
        <div className="md:w-2/5 p-10 bg-[#4DB6AC] text-white flex flex-col justify-center text-center md:text-left">
          <div className="mx-auto md:mx-0 w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-6">
            <ShieldCheck size={36} className="text-white" />
          </div>
          <h2 className="text-2xl font-bold mb-6 font-serif">安全へのこだわり</h2>
          <p className="text-sm text-white/90 leading-relaxed">
            ネット上の求人には、残念ながら悪質なものも含まれています。私たちは「自分が家族に勧められるかどうか」を基準に全ての案件をスクリーニングしています。
          </p>
        </div>
        <div className="md:w-3/5 p-8 md:p-12">
          <ul className="space-y-5">
            {[
              "登録費用・教材費用は一切かかりません",
              "運営元の身元が確かな企業のみ掲載",
              "実際の利用者からの口コミを独自調査",
              "プライバシーマーク取得企業を優先"
            ].map((text, idx) => (
              <li key={idx} className="flex items-start gap-4">
                <CheckCircle2 className="text-[#4DB6AC] mt-1 shrink-0" size={18} />
                <span className="text-sm md:text-base font-medium text-gray-700 leading-tight">{text}</span>
              </li>
            ))}
          </ul>
          <div className="mt-10 p-4 bg-gray-50 rounded-xl border border-dashed border-gray-200">
            <p className="text-[11px] md:text-xs text-gray-500 leading-relaxed">
              ※万が一、紹介先で不審な勧誘（高額な商材販売や説明と異なる契約など）を受けた場合は、すぐに公式noteのお問い合わせ窓口へご連絡ください。
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const IdealCandidate: React.FC = () => (
  <section className="py-20 bg-white">
    <div className="container mx-auto px-6 max-w-4xl">
      <SectionTitle title="こんな方に向いています" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[
          "子育て中で外に働きに出るのが難しい",
          "隙間時間を有効活用してお小遣いを稼ぎたい",
          "50代からでも新しいことに挑戦したい",
          "将来のために在宅スキルを身につけたい",
          "人間関係のストレスなく働きたい",
          "地方在住で近所に良い求人がない"
        ].map((text, idx) => (
          <div key={idx} className="bg-[#FAF7F2] px-6 py-5 rounded-xl border border-[#F0F0F0] text-[#8D6E63] text-sm md:text-base font-medium flex items-center gap-3">
            <span className="text-[#EC407A]">✦</span> {text}
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Testimonials: React.FC = () => (
  <section className="py-20 bg-[#FAF7F2]">
    <div className="container mx-auto px-6">
      <SectionTitle title="利用者の声" subtitle="実際に在宅ワークを始めた方々からのメッセージ" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {[
          {
            age: "40代・主婦",
            text: "子供の急な熱でも休みやすく、精神的に本当に楽になりました。月5万円の収入があるだけで心に余裕が生まれます。最初の一歩をここで踏み出して良かったです。",
          },
          {
            age: "30代・副業初心者",
            text: "怪しいサイトが多い中で、ここは本当に安全なものだけを教えてくれるので信頼しています。ガイド通りに準備を進めたら、未経験でも採用いただけました！",
          }
        ].map((item, idx) => (
          <div key={idx} className="bg-white p-8 rounded-2xl relative shadow-sm border border-[#F0F0F0]">
            <Quote className="absolute top-6 right-8 text-[#FCE4EC]" size={40} />
            <div className="mb-4">
              <div className="flex text-[#FFB300] mb-2">
                {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="#FFB300" strokeWidth={0} />)}
              </div>
              <p className="text-xs font-bold text-[#EC407A] bg-[#FDF2F5] px-2 py-0.5 rounded inline-block">{item.age}</p>
            </div>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed font-medium">「{item.text}」</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const CTA: React.FC = () => (
  <section className="py-20 bg-[#8D6E63]">
    <div className="container mx-auto px-6 text-center text-white">
      <h2 className="text-3xl md:text-4xl font-bold mb-8 font-serif leading-tight">
        あなたの「働きたい」を、<br />今すぐカタチに。
      </h2>
      <p className="text-base md:text-lg text-white/80 mb-10 max-w-xl mx-auto leading-relaxed">
        まずは、在宅ワークの「いろは」が詰まった無料ガイドから始めてみませんか？一歩踏み出すだけで、1ヶ月後の景色が変わります。
      </p>
      <div className="flex flex-col items-center gap-6">
        <a 
          href={NOTE_URL} 
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-white text-[#8D6E63] px-12 py-5 rounded-full text-xl font-bold shadow-2xl hover:bg-[#FBE9E7] transition-all transform hover:scale-[1.02]"
        >
          公式noteを無料で読む <ArrowRight />
        </a>
        <p className="text-sm text-white/60">
          会員登録不要・完全無料で全ての記事をチェックできます
        </p>
      </div>
    </div>
  </section>
);

const Footer: React.FC = () => (
  <footer className="bg-white border-t border-gray-100 py-16">
    <div className="container mx-auto px-6 text-center">
      <h2 className="text-lg font-bold text-[#8D6E63] mb-8 font-serif tracking-widest">女性向け在宅ワーク求人ナビ</h2>
      <nav className="flex flex-wrap justify-center gap-x-10 gap-y-4 mb-10 text-sm text-gray-400 font-medium">
        <a href="#" className="hover:text-[#EC407A] transition-colors">トップ</a>
        <a href={NOTE_URL} target="_blank" rel="noopener noreferrer" className="hover:text-[#EC407A] transition-colors">最新の求人ガイド</a>
        <a href="#" className="hover:text-[#EC407A] transition-colors">利用規約</a>
        <a href="#" className="hover:text-[#EC407A] transition-colors">プライバシーポリシー</a>
      </nav>
      <p className="text-[10px] text-gray-300 tracking-wider">
        © 2024 女性向け在宅ワーク求人ナビ. <br className="sm:hidden" /> Empowering Women's Careers from Home.
      </p>
    </div>
  </footer>
);

const MobileStickyCTA: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-8 left-0 right-0 z-50 px-6 sm:hidden pointer-events-none">
      <div className="max-w-md mx-auto pointer-events-auto">
        <a 
          href={NOTE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#EC407A] text-white py-4 px-6 rounded-full shadow-[0_10px_30px_rgba(236,64,122,0.4)] flex items-center justify-between font-bold text-base transition-transform active:scale-95"
        >
          <span>無料で求人ガイドを読む</span>
          <ArrowRight size={18} />
        </a>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-[#FCE4EC] selection:text-[#EC407A]">
      <Header />
      <main>
        <Hero />
        <Features />
        <Safety />
        <IdealCandidate />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
      <MobileStickyCTA />
    </div>
  );
}
