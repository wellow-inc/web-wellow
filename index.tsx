
import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';

// --- ИНТЕРФЕЙСЫ ---
interface Order {
  id: number;
  nick: string;
  amount: string;
  weapon: string;
  phone: string;
  date: string;
  status: 'pending' | 'completed' | 'cancelled';
}

interface Achievement {
  nick: string;
  org: string;
  rank: string;
}

interface LeadershipMember {
  n: string;
  r: string;
  p: string;
  icon: string;
}

// --- ВСЕ КОМПОНЕНТЫ В ОДНОМ ФАЙЛЕ ---

const Navbar: React.FC<{
  currentUser: string | null;
  onLogout: () => void;
  onOpenAuth: () => void;
  onOpenMarket: () => void;
}> = ({ currentUser, onLogout, onOpenAuth, onOpenMarket }) => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const isAdmin = currentUser === 'Oliver_Wellow';

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'py-4 glass-panel shadow-2xl' : 'py-8 bg-transparent'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
          <div className="w-10 h-10 bg-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-purple-900/40">
            <span className="font-black text-xl text-white">W</span>
          </div>
          <div className="flex flex-col text-left">
            <span className="text-xl font-black text-white font-montserrat uppercase leading-none tracking-tighter">Wellow <span className="text-purple-500">Inc</span></span>
            <span className="text-[9px] uppercase tracking-widest text-purple-400 font-bold opacity-80">Nevada #3</span>
          </div>
        </div>
        
        <div className="hidden xl:flex items-center gap-6">
          {[
            { name: 'О семье', id: '#about' },
            { name: 'Руководство', id: '#leadership' },
            { name: 'Достижения', id: '#achievements' },
            { name: 'Пожертвования', id: '#donations' },
            { name: 'Дипломатия', id: '#allies' },
            { name: 'Вступить', id: '#join' }
          ].map((item) => (
            <a key={item.name} href={item.id} onClick={(e) => scrollTo(e, item.id)} className="text-[10px] font-bold text-gray-400 hover:text-white uppercase tracking-[0.2em] transition-all whitespace-nowrap">{item.name}</a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button onClick={onOpenMarket} className={`flex items-center justify-center p-2 px-4 rounded-xl transition-all duration-300 ${isAdmin ? 'bg-red-600/20 border-red-600/40 text-red-400' : 'bg-purple-600/10 border-purple-600/20 text-purple-400'} border`}>
            <i className={`fas ${isAdmin ? 'fa-user-shield' : 'fa-shopping-cart'} mr-2`}></i>
            <span className="text-[10px] font-black uppercase tracking-widest hidden md:inline">{isAdmin ? 'Admin Market' : 'Market'}</span>
          </button>
          
          {currentUser ? (
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center p-2 px-4 rounded-xl bg-white/5 border border-white/10 text-white">
                <i className={`fas fa-user-check mr-2 ${isAdmin ? 'text-yellow-400' : 'text-green-400'}`}></i>
                <span className="text-[10px] font-black uppercase tracking-widest">{currentUser}</span>
              </div>
              <button onClick={onLogout} className="flex items-center justify-center p-2 rounded-xl bg-red-600/10 border border-red-600/20 text-red-400 hover:bg-red-600/20">
                <i className="fas fa-sign-out-alt"></i>
              </button>
            </div>
          ) : (
            <button onClick={onOpenAuth} className="flex items-center justify-center p-2 px-4 rounded-xl bg-purple-600/10 border border-purple-600/20 text-purple-400 hover:bg-purple-600/20">
              <i className="fas fa-user-circle mr-2"></i>
              <span className="text-[10px] font-black uppercase tracking-widest hidden md:inline">Войти</span>
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

const Hero: React.FC = () => (
  <section className="min-h-screen flex items-center justify-center relative pt-20 text-center">
    <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(88,28,135,0.12),transparent_70%)]"></div>
    <div className="container mx-auto px-6 relative z-10">
      <div className="inline-block px-5 py-2 rounded-full border border-purple-500/20 bg-purple-500/5 text-purple-400 text-[11px] font-bold uppercase tracking-[0.3em] mb-10">Online Role-Play • Nevada</div>
      <h1 className="text-6xl md:text-[110px] font-black font-montserrat mb-10 leading-[0.85] tracking-tighter uppercase">СЕМЬЯ <br/><span className="bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-purple-600">WELLOW INC</span></h1>
      <p className="max-w-2xl mx-auto text-gray-400 text-lg mb-14 leading-relaxed font-light">Премиальное сообщество Nevada Server #3. Единство целей, безупречная репутация и абсолютная дисциплина.</p>
      <div className="flex justify-center">
        <div className="glass-panel px-10 py-5 rounded-[2rem] flex items-center gap-5 border-purple-500/10">
          <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse"></div>
          <span className="font-bold text-xs uppercase tracking-[0.2em] text-white/90">330+ Активных участников</span>
        </div>
      </div>
    </div>
  </section>
);

const About: React.FC = () => (
  <section id="about" className="py-40 scroll-mt-20 relative overflow-hidden">
    <div className="container mx-auto px-6 relative z-10">
      <div className="flex flex-col lg:flex-row items-center gap-20">
        <div className="lg:w-1/2 text-left">
          <h2 className="text-5xl font-black font-montserrat uppercase mb-10 leading-none">Принципы<br/><span className="text-purple-600">Семьи</span></h2>
          <div className="space-y-8">
            <div className="glass-panel p-10 rounded-[2.5rem] border-l-4 border-l-purple-600">
              <h4 className="text-xl font-black uppercase mb-3 text-white">Взаимовыручка</h4>
              <p className="text-gray-400 text-sm leading-relaxed font-light">Мы никогда не оставляем своих в беде. Любой участник Wellow Inc может рассчитывать на полную поддержку руководства и состава в любых игровых ситуациях.</p>
            </div>
            <div className="glass-panel p-10 rounded-[2.5rem] border-l-4 border-l-purple-900">
              <h4 className="text-xl font-black uppercase mb-3 text-white">Влияние</h4>
              <p className="text-gray-400 text-sm leading-relaxed font-light">Наша семья контролирует ключевые бизнес-процессы и поддерживает порядок на улицах штата Nevada, обеспечивая стабильность нашим союзникам.</p>
            </div>
          </div>
        </div>
        <div className="lg:w-1/2">
          <div className="relative p-4 glass-panel rounded-[4rem]">
            <img src="https://picsum.photos/800/600?grayscale" className="rounded-[3rem] opacity-60" alt="Family Legacy" />
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Leadership: React.FC = () => {
  const leaders: LeadershipMember[] = [
    { n: 'Oliver_Wellow', r: '[VII] President', p: '+1(333)888-835', icon: 'fa-crown' },
    { n: 'Pablo_Desparo', r: '[VI] Vice-President', p: '+1(333)286-666', icon: 'fa-user-shield' }
  ];
  return (
    <section id="leadership" className="py-40 bg-[#07020d] scroll-mt-20">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-5xl font-black font-montserrat uppercase mb-20 text-white tracking-tighter">Верховный Совет</h2>
        <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {leaders.map((l, i) => (
            <div key={i} className="glass-panel p-16 rounded-[4rem] text-center border-white/5 relative group overflow-hidden transition-all hover:scale-[1.02] hover:border-purple-500/30">
              <div className="w-24 h-24 bg-purple-600/10 rounded-3xl flex items-center justify-center mx-auto mb-10 border border-purple-500/20">
                <i className={`fas ${l.icon} text-3xl text-purple-500`}></i>
              </div>
              <h4 className="text-3xl font-black text-white font-montserrat mb-3">{l.n}</h4>
              <p className="text-purple-500 text-[11px] font-black uppercase tracking-[0.4em] mb-12">{l.r}</p>
              <div className="pt-10 border-t border-white/5">
                <div className="text-2xl font-mono text-white tracking-widest">{l.p}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Achievements: React.FC = () => {
  const list: Achievement[] = [
    { nick: "Oliver_Wellow", org: "Правительство", rank: "Губернатор x2" },
    { nick: "Pablo Desparo", org: "Правительство", rank: "Губернатор" },
    { nick: "Wesley Evers", org: "Правительство", rank: "Губернатор" },
    { nick: "Geo_Escalante", org: "Правительство", rank: "Губернатор" },
    { nick: "Oliver_Wellow", org: "Правительство", rank: "Министр Юстиции x5" },
    { nick: "Pablo Desparo", org: "Правительство", rank: "Министр Здравоохранения x3" },
    { nick: "Leonardo_Dumbledore", org: "Правительство", rank: "Министр Здравоохранения" },
    { nick: "Wesley Evers", org: "Правительство", rank: "Министр Обороны" },
    { nick: "Anastasia_Wellow", org: "Правительство", rank: "Министр Юстиции" },
    { nick: "Michael Carrington", org: "Правительство", rank: "Министр Юстиции" },
    { nick: "Choppy Kennedy", org: "Medical Center of SF", rank: "Главный Врач" },
    { nick: "Jackson Russell", org: "Medical Center of SF", rank: "Главный Врач" },
    { nick: "Ivan Bennet", org: "Groove Street", rank: "Mad Dog (Лидер)" },
    { nick: "Sweet Smaxwood", org: "Varios Los Actecas", rank: "Padre (Лидер)" },
    { nick: "Oliver_Wellow", org: "Admins Team", rank: "Администратор сервера" },
    { nick: "Mitchel Gold", org: "Admins Team", rank: "Администратор сервера" },
    { nick: "Night_Kvinton", org: "LVPD", rank: "Шеф Департамента" },
    { nick: "Vova Grimshade", org: "LSPD", rank: "Шеф Департамента" },
    { nick: "Mitchel Gold", org: "LSPD", rank: "Шеф Департамента" },
    { nick: "Richard_Opium", org: "LSPD", rank: "Шеф Департамента" }
  ];
  return (
    <section id="achievements" className="py-40 bg-[#07020d] scroll-mt-20">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-5xl font-black font-montserrat uppercase mb-6 text-white tracking-tight">Достижения членов семьи</h2>
        <p className="text-purple-500 uppercase text-[11px] tracking-[0.5em] font-black mb-20">Hall of Fame • Career Milestones</p>
        <div className="max-w-6xl mx-auto glass-panel rounded-[3.5rem] overflow-hidden border-white/5 shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-white/5 text-[11px] uppercase font-black text-purple-500 tracking-[0.3em]">
                  <th className="px-12 py-8">Nick_Name</th>
                  <th className="px-12 py-8">Организация</th>
                  <th className="px-12 py-8">Должность</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-sm">
                {list.map((item, i) => (
                  <tr key={i} className="hover:bg-white/[0.03] transition-colors group">
                    <td className="px-12 py-6 font-black text-white text-base tracking-tight font-montserrat group-hover:text-purple-400 transition-colors">{item.nick}</td>
                    <td className="px-12 py-6"><span className="text-purple-500/80 font-bold uppercase text-[11px] tracking-widest">{item.org}</span></td>
                    <td className="px-12 py-6"><span className="text-gray-300 font-medium italic opacity-90 group-hover:opacity-100 transition-opacity">{item.rank}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

const Donations: React.FC = () => (
  <section id="donations" className="py-40 scroll-mt-20 relative overflow-hidden">
    <div className="container mx-auto px-6 text-center">
      <h2 className="text-5xl font-black font-montserrat uppercase mb-6 text-white tracking-tight">Пожертвования семье</h2>
      <p className="text-purple-500 uppercase text-[11px] tracking-[0.5em] font-black mb-20">Family Support & Fund</p>
      <div className="max-w-4xl mx-auto glass-panel p-12 md:p-20 rounded-[4rem] border border-purple-500/20">
        <p className="text-gray-300 text-lg leading-relaxed mb-8 italic">Семья Wellow Inc развивается и укрепляет свои позиции благодаря поддержке участников и союзников.</p>
        <div className="py-12 px-8 bg-purple-900/10 rounded-[3rem] border border-purple-500/20 mb-10">
          <span className="text-[10px] text-purple-500 font-black uppercase tracking-[0.4em] mb-4 block">Банковский счёт семьи</span>
          <div className="text-5xl md:text-7xl font-mono font-black text-white bank-account-glow tracking-tighter">№ 51033</div>
        </div>
      </div>
    </div>
  </section>
);

const Allies: React.FC = () => {
  const allies = ['Berzloy Inc', 'Dark Sky', 'MPRI', 'Pipich Alliance', 'Septes', 'Carvelli Dynasty', 'Lucchese Mafia', 'Quinn Dynasty'];
  return (
    <section id="allies" className="py-40 bg-[#07020d] scroll-mt-20">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-5xl font-black font-montserrat uppercase mb-20 text-white tracking-tighter">Дипломатия</h2>
        <div className="max-w-4xl mx-auto glass-panel rounded-[3.5rem] overflow-hidden border-white/5 shadow-2xl text-left">
          <table className="w-full">
            <thead>
              <tr className="bg-white/5 text-[11px] uppercase font-black text-purple-500 tracking-[0.3em]">
                <th className="px-12 py-8">Наименование</th>
                <th className="px-12 py-8 text-right">Политика</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-sm">
              {allies.map((n) => (
                <tr key={n} className="hover:bg-white/[0.02] group">
                  <td className="px-12 py-7 font-black text-white group-hover:text-purple-400 transition-colors">{n}</td>
                  <td className="px-12 py-7 text-right"><span className="bg-purple-600/10 text-purple-400 px-5 py-2 rounded-full font-black uppercase text-[10px] tracking-widest border border-purple-500/10">Союз</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

const Join: React.FC = () => (
  <section id="join" className="py-40 relative overflow-hidden bg-gradient-to-b from-[#07020d] to-black">
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/10 blur-[120px] rounded-full pointer-events-none"></div>
    <div className="container mx-auto px-6 text-center relative z-10">
      <h2 className="text-4xl md:text-6xl font-black font-montserrat uppercase mb-6 text-white tracking-tighter">Готов стать частью <br/><span className="text-purple-600">Наследия?</span></h2>
      <p className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto font-light leading-relaxed">Мы ищем амбициозных игроков, готовых развиваться и укреплять влияние Wellow Inc в штате Nevada.</p>
      <a href="https://forum.gta-mobile.ru/threads/916916/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-4 bg-white text-black px-12 py-6 rounded-[2rem] font-black uppercase tracking-[0.2em] text-[13px] hover:bg-purple-600 hover:text-white transition-all transform hover:scale-105 shadow-[0_0_50px_rgba(147,51,234,0.3)] group">
        <i className="fas fa-file-signature text-lg group-hover:rotate-12 transition-transform"></i>
        Подать заявку в семью
      </a>
    </div>
  </section>
);

const Footer: React.FC = () => (
  <footer className="py-16 text-center border-t border-white/5">
    <div className="text-[11px] text-gray-600 uppercase tracking-[0.5em] font-black">© 2025 Wellow Inc • Nevada Server #3 • Digital HQ</div>
  </footer>
);

// --- МОДАЛЬНЫЕ ОКНА ---

const AuthModal: React.FC<{ onClose: () => void; onLogin: (nick: string) => void }> = ({ onClose, onLogin }) => {
  const [nick, setNick] = useState('');
  const [pass, setPass] = useState('');
  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nick || !pass) return alert('Заполните все поля!');
    const users = JSON.parse(localStorage.getItem('wellow_users') || '{}');
    if (!users[nick]) {
      users[nick] = pass;
      localStorage.setItem('wellow_users', JSON.stringify(users));
      onLogin(nick);
    } else {
      if (users[nick] === pass) onLogin(nick);
      else alert('Неверный пароль!');
    }
  };
  return (
    <div className="fixed inset-0 bg-black/85 backdrop-blur-xl z-[1000] flex items-center justify-center p-6" onClick={onClose}>
      <div className="glass-panel p-10 rounded-[3rem] w-full max-w-md border-purple-500/20 relative" onClick={e => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-6 right-6 text-gray-500 hover:text-white transition-colors"><i className="fas fa-times text-xl"></i></button>
        <div className="text-center mb-10">
          <h2 className="text-2xl font-black font-montserrat uppercase text-white">Авторизация</h2>
        </div>
        <form onSubmit={handleAuth} className="space-y-6 text-left">
          <div>
            <label className="text-[10px] uppercase font-black tracking-widest text-purple-500 mb-2 block ml-4">Игровой Ник</label>
            <input type="text" value={nick} onChange={e => setNick(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-purple-500 outline-none transition-all" placeholder="Oliver_Wellow" />
          </div>
          <div>
            <label className="text-[10px] uppercase font-black tracking-widest text-purple-500 mb-2 block ml-4">Пароль</label>
            <input type="password" value={pass} onChange={e => setPass(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-purple-500 outline-none transition-all" placeholder="••••••••" />
          </div>
          <button type="submit" className="w-full bg-purple-600 text-white py-5 rounded-2xl font-black uppercase tracking-widest text-[11px] shadow-xl">Войти</button>
        </form>
      </div>
    </div>
  );
};

const MarketModal: React.FC<{ 
  onClose: () => void; currentUser: string | null; orders: Order[]; 
  onOrderSubmit: (o: Order) => void; onOrderDelete: (id: number) => void 
}> = ({ onClose, currentUser, orders, onOrderSubmit, onOrderDelete }) => {
  const [nick, setNick] = useState(currentUser || '');
  const [amount, setAmount] = useState('');
  const [weapon, setWeapon] = useState('');
  const [phone, setPhone] = useState('');
  const [tab, setTab] = useState<'info' | 'admin'>(currentUser === 'Oliver_Wellow' ? 'admin' : 'info');
  const isAdmin = currentUser === 'Oliver_Wellow';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nick || !amount || !weapon || !phone) return alert('Пожалуйста, заполните все поля!');
    onOrderSubmit({ id: Date.now(), nick, amount, weapon, phone, date: new Date().toLocaleString('ru-RU'), status: 'pending' });
    alert('Заявка на патроны успешно отправлена! Мы свяжемся с вами в игре.');
    setAmount(''); setWeapon(''); setPhone('');
  };

  return (
    <div className="fixed inset-0 bg-black/95 backdrop-blur-2xl z-[1000] flex items-center justify-center p-4 md:p-10" onClick={onClose}>
      <div className="glass-panel w-full max-w-6xl market-scroll rounded-[3rem] border-white/5 relative flex flex-col overflow-hidden" onClick={e => e.stopPropagation()}>
        <div className="p-8 md:p-16 flex flex-col md:flex-row justify-between items-center border-b border-white/5 gap-8">
          <div>
            <span className="text-purple-500 text-[10px] font-black uppercase tracking-[0.4em] mb-4 block">Official Wellow Distribution</span>
            <h2 className="text-4xl md:text-5xl font-black font-montserrat uppercase text-white tracking-tighter">
              {isAdmin && tab === 'admin' ? 'Админ Панель' : 'Наши услуги'}
            </h2>
          </div>
          <div className="flex items-center gap-4">
            {isAdmin && (
              <div className="bg-white/5 p-1 rounded-2xl flex border border-white/10">
                <button onClick={() => setTab('info')} className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${tab === 'info' ? 'bg-purple-600 text-white' : 'text-gray-400 hover:text-white'}`}>Маркет</button>
                <button onClick={() => setTab('admin')} className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${tab === 'admin' ? 'bg-red-600 text-white' : 'text-gray-400 hover:text-white'}`}>Заказы</button>
              </div>
            )}
            <button onClick={onClose} className="w-12 h-12 bg-white/5 hover:bg-white/10 text-white rounded-full flex items-center justify-center transition-colors"><i className="fas fa-times text-xl"></i></button>
          </div>
        </div>

        <div className="p-8 md:p-16 flex-1 overflow-y-auto">
          {tab === 'info' ? (
            <div className="grid lg:grid-cols-2 gap-20">
              <div className="space-y-12 text-left">
                <div className="prose prose-invert">
                  <h4 className="text-white font-black uppercase tracking-tight text-xl mb-4">Наши услуги:</h4>
                  <p className="text-gray-300 text-lg leading-relaxed font-light">Мы предлагаем патроны для любого оружия по выгодным ценам. Чем больше объём — тем ниже цена за единицу!</p>
                </div>
                <div className="rounded-[2.5rem] border border-white/5 bg-white/[0.02] overflow-hidden shadow-2xl">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-purple-600/10 text-[10px] uppercase font-black text-purple-400 tracking-widest"><th className="px-8 py-5">Количество патронов</th><th className="px-8 py-5 text-right">Цена</th></tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {[ { q: "1 000", p: "30.000$" }, { q: "5 000", p: "140.000$" }, { q: "15 000", p: "390.000$" } ].map((row, i) => (
                        <tr key={i} className="hover:bg-white/[0.02] transition-colors group"><td className="px-8 py-5 text-white font-black">{row.q} пт.</td><td className="px-8 py-5 text-right text-purple-400 font-mono font-bold">{row.p}</td></tr>
                      ))}
                    </tbody>
                  </table>
                  <div className="p-6 bg-purple-600/5 text-center"><p className="text-[10px] text-purple-500 font-black uppercase tracking-widest">Скидки применяются автоматически при оптовом заказе</p></div>
                </div>
                <div className="glass-panel p-10 rounded-[3rem] border-white/5 h-fit text-left">
                  <h4 className="text-xl font-black text-white uppercase mb-6 tracking-tight">Как с нами связаться:</h4>
                  <div className="flex items-center gap-5 mb-4">
                    <div className="w-12 h-12 bg-purple-600/10 rounded-2xl flex items-center justify-center border border-purple-500/20"><i className="fas fa-phone-alt text-purple-500"></i></div>
                    <div><span className="text-[10px] text-gray-500 font-black uppercase tracking-widest block">Телефон снабжения</span><span className="text-white font-mono font-bold text-lg">+1(333)888-835</span></div>
                  </div>
                  <p className="text-xs text-gray-400">Вы также можете оставить заявку прямо в этой вкладке ниже.</p>
                </div>
              </div>
              <div className="bg-white/[0.02] border border-white/5 rounded-[4rem] p-10 md:p-12 h-fit shadow-2xl text-left">
                <h3 className="text-2xl font-black font-montserrat text-white uppercase mb-10 tracking-tighter">Оставить заявку</h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-black tracking-widest text-purple-500 ml-4">Ваш игровой ник:</label>
                    <input type="text" required value={nick} onChange={e => setNick(e.target.value)} placeholder="Nick_Name" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-purple-500 outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-black tracking-widest text-purple-500 ml-4">Желаемое количество патронов:</label>
                    <input type="text" required value={amount} onChange={e => setAmount(e.target.value)} placeholder="5000 шт." className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-purple-500 outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-black tracking-widest text-purple-500 ml-4">Тип оружия:</label>
                    <input type="text" required value={weapon} onChange={e => setWeapon(e.target.value)} placeholder="Desert Eagle / M4" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-purple-500 outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-black tracking-widest text-purple-500 ml-4">Номер телефона:</label>
                    <input type="text" required value={phone} onChange={e => setPhone(e.target.value)} placeholder="+1(XXX)XXX-XXX" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-purple-500 outline-none transition-all" />
                  </div>
                  <button type="submit" className="w-full bg-white text-black py-5 rounded-2xl font-black uppercase tracking-widest text-[11px] hover:bg-purple-600 hover:text-white transition-all transform active:scale-95 shadow-2xl mt-4">Подтвердить заказ</button>
                </form>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
               {orders.length > 0 ? orders.map(o => (
                 <div key={o.id} className="p-8 bg-white/5 rounded-[2.5rem] border border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 group hover:border-purple-500/30 transition-all text-left">
                    <div className="flex items-center gap-6">
                      <div className="w-12 h-12 bg-purple-600/10 rounded-xl flex items-center justify-center border border-purple-500/20 text-purple-500"><i className="fas fa-box"></i></div>
                      <div>
                        <div className="text-white font-black font-montserrat">{o.nick}</div>
                        <div className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">{o.date}</div>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-8">
                       <div className="text-center"><span className="text-[9px] text-gray-500 font-black uppercase block mb-1">Кол-во</span><span className="text-purple-400 font-mono font-bold">{o.amount}</span></div>
                       <div className="text-center"><span className="text-[9px] text-gray-500 font-black uppercase block mb-1">Оружие</span><span className="text-white font-bold">{o.weapon}</span></div>
                       <div className="text-center"><span className="text-[9px] text-gray-500 font-black uppercase block mb-1">Телефон</span><span className="text-white font-mono">{o.phone}</span></div>
                    </div>
                    <button onClick={() => { if(confirm('Удалить заказ?')) onOrderDelete(o.id); }} className="w-12 h-12 bg-red-600/10 hover:bg-red-600/20 text-red-500 rounded-xl flex items-center justify-center transition-all"><i className="fas fa-trash-alt"></i></button>
                 </div>
               )) : (
                 <div className="text-center py-40 border-2 border-dashed border-white/5 rounded-[3rem]"><p className="text-gray-600 uppercase text-[10px] font-black tracking-widest">Список заказов пуст</p></div>
               )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// --- ОСНОВНОЕ ПРИЛОЖЕНИЕ ---

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<string | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showMarketModal, setShowMarketModal] = useState(false);
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    setCurrentUser(localStorage.getItem('wellow_session'));
    setOrders(JSON.parse(localStorage.getItem('wellow_orders') || '[]'));
  }, []);

  const loginUser = (name: string) => {
    setCurrentUser(name);
    localStorage.setItem('wellow_session', name);
    setShowAuthModal(false);
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('wellow_session');
  };

  const handleOrderSubmit = (o: Order) => {
    const updated = [o, ...orders];
    setOrders(updated);
    localStorage.setItem('wellow_orders', JSON.stringify(updated));
  };

  const handleOrderDelete = (id: number) => {
    const updated = orders.filter(o => o.id !== id);
    setOrders(updated);
    localStorage.setItem('wellow_orders', JSON.stringify(updated));
  };

  return (
    <div className="fade-in">
      <Navbar currentUser={currentUser} onLogout={logout} onOpenAuth={() => setShowAuthModal(true)} onOpenMarket={() => currentUser ? setShowMarketModal(true) : setShowAuthModal(true)} />
      <main><Hero /><Achievements /><About /><Leadership /><Donations /><Allies /><Join /></main>
      <Footer />
      {showAuthModal && <AuthModal onClose={() => setShowAuthModal(false)} onLogin={loginUser} />}
      {showMarketModal && <MarketModal onClose={() => setShowMarketModal(false)} currentUser={currentUser} orders={orders} onOrderSubmit={handleOrderSubmit} onOrderDelete={handleOrderDelete} />}
    </div>
  );
};

// --- РЕНДЕР ---
const rootEl = document.getElementById('root');
if (rootEl) {
  ReactDOM.createRoot(rootEl).render(<React.StrictMode><App /></React.StrictMode>);
}

window.addEventListener('load', () => {
  const loader = document.getElementById('initial-loader');
  if (loader) {
    loader.style.opacity = '0';
    setTimeout(() => { loader.style.visibility = 'hidden'; }, 600);
  }
});
