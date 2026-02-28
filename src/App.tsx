import React, { useState, useEffect } from 'react';
import { 
  Calculator, Scale, FileText, ChevronRight, CheckCircle2, 
  AlertCircle, DollarSign, Download, Upload, User, 
  Clock, Mail, MapPin, Truck, Shield, LogIn, Menu, Loader2
} from 'lucide-react';

// Firebase Imports
import { initializeApp } from "firebase/app";
import { getFirestore, collection, onSnapshot, addDoc, updateDoc, doc, query, orderBy } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC0glWkM8VJgLQJpBDY5DhIl8qCM8bym4k",
  authDomain: "travel-4b894.firebaseapp.com",
  projectId: "travel-4b894",
  storageBucket: "travel-4b894.firebasestorage.app",
  messagingSenderId: "720636986328",
  appId: "1:720636986328:web:93f1caf9a4e204b56ee8ad",
  measurementId: "G-60FSVH9ZEY"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// --- 常數 ---
const MOCK_USER = { id: 'u123', name: '王大明', email: 'ming@example.com' };
const BASE_PRICE = 2000;
const UPSELL_PRICE = 500;

export default function App() {
  const [view, setView] = useState('home'); 
  const [user, setUser] = useState<any>(null);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [orders, setOrders] = useState<any[]>([]);

  // 實時同步訂單資料
  useEffect(() => {
    const q = query(collection(db, "lawsuit_orders"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, (snapshot) => {
      const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setOrders(list);
    });
    return () => unsub();
  }, []);

  const handleLogin = () => {
    setUser(MOCK_USER);
    setShowLoginModal(false);
  };

  const Navbar = () => (
    <nav className="bg-slate-900 text-white p-4 sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="font-bold text-xl flex items-center gap-2 cursor-pointer" onClick={() => setView('home')}>
          <Scale className="text-amber-400" /> 
          <span>法律得來訴 <span className="text-slate-400 text-sm font-normal hidden md:inline">| 車禍訴狀得來速</span></span>
        </div>
        <div className="flex gap-4 text-sm font-medium items-center">
          <button onClick={() => setView('form')} className="hover:text-amber-400 transition">開始製作</button>
          {user ? (
            <>
              <button onClick={() => setView('dashboard')} className={`hover:text-amber-400 ${view === 'dashboard' ? 'text-amber-400' : ''}`}>會員中心</button>
              <button onClick={() => setView('admin')} className={`hover:text-amber-400 text-slate-400`}>律師後台</button>
              <div className="hidden md:flex items-center gap-2 bg-slate-800 px-3 py-1 rounded-full border border-slate-700">
                <User size={14} /> {user.name}
              </div>
            </>
          ) : (
            <button onClick={() => setShowLoginModal(true)} className="flex items-center gap-2 bg-amber-500 text-slate-900 px-4 py-1.5 rounded-full font-bold hover:bg-amber-400 transition">
              <LogIn size={16} /> 登入
            </button>
          )}
        </div>
      </div>
    </nav>
  );

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 pb-20">
      <Navbar />
      {view === 'home' && <HomeView setView={setView} />}
      {view === 'form' && <ClaimCalculatorForm user={user} setShowLoginModal={setShowLoginModal} setView={setView} />}
      {view === 'dashboard' && <UserDashboard orders={orders} />}
      {view === 'admin' && <AdminDashboard orders={orders} />}

      {showLoginModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-[100]">
          <div className="bg-white p-8 rounded-2xl shadow-2xl max-w-sm w-full animate-in zoom-in-95">
            <h2 className="text-2xl font-bold text-center mb-6">快速登入 / 註冊</h2>
            <div className="space-y-3">
              <button onClick={handleLogin} className="w-full flex items-center justify-center gap-3 bg-white border-2 border-slate-200 text-slate-700 p-3 rounded-xl font-bold hover:bg-slate-50 transition">
                <img src="https://upload.wikimedia.org/wikipedia/commons/archive/5/53/20210618182605%21Google_%22G%22_Logo.svg" alt="Google" className="w-5 h-5" />
                使用 Google 繼續
              </button>
              <button onClick={handleLogin} className="w-full flex items-center justify-center gap-3 bg-[#00C300] text-white p-3 rounded-xl font-bold hover:bg-[#00B300] transition">
                <img src="https://upload.wikimedia.org/wikipedia/commons/4/41/LINE_logo.svg" alt="LINE" className="w-5 h-5 filter brightness-0 invert" />
                使用 LINE 繼續
              </button>
            </div>
            <button onClick={() => setShowLoginModal(false)} className="mt-6 w-full text-sm text-slate-500 hover:text-slate-700">稍後再說</button>
          </div>
        </div>
      )}
    </div>
  );
}

const HomeView = ({ setView }: any) => (
  <div className="animate-in fade-in duration-500">
    <div className="bg-slate-900 text-white py-20 px-4 text-center">
      <h1 className="text-4xl md:text-5xl font-bold mb-6">AI 車禍理賠估算 & 訴狀自動生成</h1>
      <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">精準試算理賠金額，結合 AI 技術與律師審核，自動生成法院標準訴狀。</p>
      <button onClick={() => setView('form')} className="bg-amber-500 text-slate-900 px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:bg-amber-400 hover:scale-105 transition-all">免費試算與開始製作</button>
    </div>
    <div className="max-w-5xl mx-auto py-16 px-4 grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
      {[{ step: 1, title: '填寫損失數據', desc: '自動換算薪資與折舊' }, { step: 2, title: 'AI 估算生成', desc: '即時評估金額與初稿' }, { step: 3, title: '律師專業審核', desc: '確保法理正確性' }, { step: 4, title: '下載或郵寄', desc: '取得最終法律書狀' }].map((item) => (
        <div key={item.step} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100"><div className="w-10 h-10 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center font-bold mx-auto mb-4">{item.step}</div><h3 className="font-bold mb-2">{item.title}</h3><p className="text-sm text-slate-500">{item.desc}</p></div>
      ))}
    </div>
  </div>
);

const ClaimCalculatorForm = ({ user, setShowLoginModal, setView }: any) => {
  const [formData, setFormData] = useState({ medical: { amount: '' }, living: { transport: '', equipment: '', careDays: '' }, work: { leaveDays: '', monthlySalary: '' }, vehicle: { parts: '', labor: '', yearsOld: '0' }, mental: { amount: '' } });
  const [calc, setCalc] = useState({ medical: 0, living: 0, work: 0, vehicle: 0, mental: 0, total: 0 });
  const [hasUpsell, setHasUpsell] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const med = Number(formData.medical.amount) || 0;
    const liv = (Number(formData.living.transport) || 0) + (Number(formData.living.equipment) || 0) + ((Number(formData.living.careDays) || 0) * 2000);
    const dailySalary = (Number(formData.work.monthlySalary) || 0) / 30;
    const wrk = Math.round(dailySalary * (Number(formData.work.leaveDays) || 0));
    const parts = Number(formData.vehicle.parts) || 0;
    const labor = Number(formData.vehicle.labor) || 0;
    const years = Number(formData.vehicle.yearsOld) || 0;
    const veh = Math.round(parts * (1 - Math.min(years * 0.15, 0.90)) + labor);
    const men = Number(formData.mental.amount) || 0;
    setCalc({ medical: med, living: liv, work: wrk, vehicle: veh, mental: men, total: med + liv + wrk + veh + men });
  }, [formData]);

  const handleSubmit = async () => {
    if (!user) { setShowLoginModal(true); return; }
    setIsSubmitting(true);
    try {
      await addDoc(collection(db, "lawsuit_orders"), { 
        userId: user.id, 
        userName: user.name,
        date: new Date().toISOString().slice(0,10),
        createdAt: new Date().toISOString(),
        status: 'processing',
        total: BASE_PRICE + (hasUpsell ? UPSELL_PRICE : 0),
        claimAmount: calc.total,
        hasUpsell,
        formData
      });
      alert("訂單已建立！已為您自動生成書狀並發送給律師。");
      setView('dashboard');
    } catch (e) { console.error(e); } finally { setIsSubmitting(false); }
  };

  const updateField = (cat: string, field: string, val: string) => setFormData(p => ({ ...p, [cat]: { ...p[cat as keyof typeof p], [field]: val } }));

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-8 space-y-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2"><Calculator className="text-amber-500" /> 損害賠償試算</h2>
          <div className="space-y-6">
            <section>
              <h3 className="font-bold text-slate-700 border-b pb-2 mb-4">1. 醫療費用 (元)</h3>
              <input type="number" className="w-full p-3 border rounded-lg" value={formData.medical.amount} onChange={e => updateField('medical', 'amount', e.target.value)} />
            </section>
            <section>
              <h3 className="font-bold text-slate-700 border-b pb-2 mb-4">2. 工作損失 (月薪/請假天數)</h3>
              <div className="grid grid-cols-2 gap-4">
                <input type="number" placeholder="月薪" className="p-3 border rounded-lg" value={formData.work.monthlySalary} onChange={e => updateField('work', 'monthlySalary', e.target.value)} />
                <input type="number" placeholder="休養天數" className="p-3 border rounded-lg" value={formData.work.leaveDays} onChange={e => updateField('work', 'leaveDays', e.target.value)} />
              </div>
            </section>
            <section>
              <h3 className="font-bold text-slate-700 border-b pb-2 mb-4">3. 車輛維修 (零件/工資/年分)</h3>
              <div className="grid grid-cols-3 gap-4">
                <input type="number" placeholder="零件費" className="p-3 border rounded-lg" value={formData.vehicle.parts} onChange={e => updateField('vehicle', 'parts', e.target.value)} />
                <input type="number" placeholder="工資" className="p-3 border rounded-lg" value={formData.vehicle.labor} onChange={e => updateField('vehicle', 'labor', e.target.value)} />
                <select className="p-3 border rounded-lg" value={formData.vehicle.yearsOld} onChange={e => updateField('vehicle', 'yearsOld', e.target.value)}>
                  {[0,1,2,3,4,5,6].map(y => <option key={y} value={y}>{y === 6 ? '6年以上' : `${y}年`}</option>)}
                </select>
              </div>
            </section>
          </div>
        </div>
      </div>
      <div className="lg:col-span-4"><div className="sticky top-24 space-y-6">
        <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-xl">
          <h3 className="text-slate-400 text-xs uppercase tracking-widest mb-2">預估合理求償總額</h3>
          <div className="text-4xl font-bold mb-6 flex items-baseline gap-1"><DollarSign className="text-amber-400" />{calc.total.toLocaleString()}</div>
          <div className="space-y-2 text-sm text-slate-300 border-t border-slate-700 pt-4">
            <div className="flex justify-between"><span>醫療</span><span>${calc.medical.toLocaleString()}</span></div>
            <div className="flex justify-between"><span>工作損失</span><span>${calc.work.toLocaleString()}</span></div>
            <div className="flex justify-between text-amber-200"><span>車損(折舊後)</span><span>${calc.vehicle.toLocaleString()}</span></div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="font-bold mb-4">法律服務結帳</h3>
          <div className="flex justify-between text-sm mb-4"><span>訴狀生成 + 律師審核</span><span className="font-bold">NT$ {BASE_PRICE.toLocaleString()}</span></div>
          <label className="flex items-start gap-3 p-3 bg-amber-50 rounded-xl cursor-pointer mb-6 border border-amber-100">
            <input type="checkbox" className="mt-1" checked={hasUpsell} onChange={e => setHasUpsell(e.target.checked)} />
            <div className="text-xs"><b>加購：律師代印郵寄 (+500)</b><p className="text-slate-500">免出門，專人掛號寄交法院。</p></div>
          </label>
          <button onClick={handleSubmit} disabled={isSubmitting} className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2">
            {isSubmitting ? <Loader2 className="animate-spin" /> : <CheckCircle2 size={20} />} 送出並付款
          </button>
        </div>
      </div></div>
    </div>
  );
};

const UserDashboard = ({ orders }: any) => (
  <div className="max-w-5xl mx-auto p-4 md:p-8">
    <h1 className="text-2xl font-bold mb-6 flex items-center gap-2"><User /> 會員中心</h1>
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      <table className="w-full text-left">
        <thead className="bg-slate-50 border-b text-xs text-slate-500"><tr><th className="p-4">訂單編號</th><th className="p-4">理賠預估</th><th className="p-4">訂單總額</th><th className="p-4">狀態</th></tr></thead>
        <tbody className="divide-y divide-slate-100">
          {orders.map((o: any) => (
            <tr key={o.id} className="text-sm">
              <td className="p-4 font-mono">{o.id.slice(0,8)}</td>
              <td className="p-4 font-bold">${o.claimAmount.toLocaleString()}</td>
              <td className="p-4">${o.total.toLocaleString()}</td>
              <td className="p-4"><span className="px-2 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-bold">{o.status}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const AdminDashboard = ({ orders }: any) => {
  const updateStatus = async (id: string, s: string) => await updateDoc(doc(db, "lawsuit_orders", id), { status: s });
  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8">
      <h1 className="text-2xl font-bold mb-6 flex items-center gap-2 text-indigo-900"><Shield /> 律師後台</h1>
      <div className="bg-white rounded-2xl shadow-sm border border-indigo-100 overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-indigo-50 border-b"><tr><th className="p-4">案件</th><th className="p-4">客戶</th><th className="p-4">狀態管理</th></tr></thead>
          <tbody className="divide-y divide-slate-100">
            {orders.map((o: any) => (
              <tr key={o.id}>
                <td className="p-4 font-mono">{o.id.slice(0,8)}</td>
                <td className="p-4">{o.userName}</td>
                <td className="p-4">
                  <select className="border rounded p-1" value={o.status} onChange={e => updateStatus(o.id, e.target.value)}>
                    <option value="processing">處理中</option>
                    <option value="completed">已結案</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
