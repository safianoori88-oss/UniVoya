"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight, BookOpen, Check, ChevronDown, CircleHelp, Compass, GraduationCap,
  Languages, MapPin, Menu, Search, ShieldAlert, Sparkles, Users, X
} from "lucide-react";

type Task = { id: string; title: string; detail: string; time: string; docs: string[]; phrase: string; translit: string; meaning: string; source: string; optional?: boolean };
type Level = { id: number; title: string; subtitle: string; tasks: Task[] };

const levels: Level[] = [
  { id: 1, title: "Arrivée en Russie & à Ekaterinbourg", subtitle: "Atterrir, se connecter, rejoindre la ville", tasks: [
    { id:"arrival", title:"Préparer l’arrivée à Koltsovo", detail:"Avant le départ, garde les documents de voyage accessibles et vérifie les consignes transmises par ton université ou ton organisme d’accueil.", time:"30 min", docs:["Passeport","Visa et documents de voyage","Adresse de destination"], phrase:"Где находится остановка?", translit:"Gde nakhoditsya ostanovka?", meaning:"Où se trouve l’arrêt ?", source:"Guide de l’aéroport / consignes de transport à vérifier avant le trajet" },
    { id:"sim", title:"Obtenir une carte SIM", detail:"Compare les offres des opérateurs et demande les conditions d’enregistrement applicables aux ressortissants étrangers. Les exigences peuvent évoluer.", time:"45 min", docs:["Passeport","Documents d’entrée, si demandés"], phrase:"Мне нужна SIM-карта.", translit:"Mne nuzhna SIM-karta.", meaning:"J’ai besoin d’une carte SIM.", source:"Opérateur choisi — vérifier les exigences actuelles" },
    { id:"route", title:"Repérer ton premier trajet", detail:"Enregistre l’adresse de ton logement et prépare un itinéraire depuis l’aéroport. Confirme les horaires et le moyen de transport le jour même.", time:"20 min", docs:["Adresse complète du logement"], phrase:"Как добраться до университета?", translit:"Kak dobrat'sya do universiteta?", meaning:"Comment aller à l’université ?", source:"Informations de transport locales — à confirmer avant le départ" }
  ]},
  { id: 2, title:"Université & logement", subtitle:"S’installer et prendre ses repères", tasks: [
    { id:"dorm", title:"Confirmer son logement", detail:"Pour un dortoir, suis les instructions de l’université et confirme les horaires d’arrivée. En appartement privé, coordonne l’accueil avec le propriétaire.", time:"1 h", docs:["Confirmation de logement","Passeport","Coordonnées du contact"], phrase:"Я приехал(а) заселиться.", translit:"Ya priyekhal(a) zaselit'sya.", meaning:"Je suis arrivé(e) pour m’installer.", source:"UrFU — page officielle de règlement / logement à consulter" },
    { id:"contract", title:"Lire et conserver le contrat", detail:"Relis les conditions, les dates et les coordonnées. Conserve une copie de tout document signé.", time:"30 min", docs:["Contrat de logement","Reçu ou preuve de paiement, si applicable"], phrase:"Можно получить копию договора?", translit:"Mozhno poluchit' kopiyu dogovora?", meaning:"Puis-je recevoir une copie du contrat ?", source:"Ton contrat et le service logement concerné" },
    { id:"pass", title:"Demander les informations du pass campus", detail:"Demande au service concerné comment obtenir ou activer ton accès étudiant et quels justificatifs sont nécessaires.", time:"20 min", docs:["Identifiant étudiant, si déjà attribué","Passeport"], phrase:"Где получить студенческий пропуск?", translit:"Gde poluchit' studencheskiy propusk?", meaning:"Où obtenir le pass étudiant ?", source:"UrFU — service étudiant concerné" }
  ]},
  { id: 3, title:"Documents & démarches", subtitle:"Suivre les démarches officielles", tasks: [
    { id:"migration", title:"Vérifier l’enregistrement migratoire", detail:"Demande au bureau international ou à la personne responsable de ton hébergement quelles démarches s’appliquent à ta situation et les délais exacts. Ne te fie pas à une date générique.", time:"À confirmer", docs:["Passeport","Visa / document d’entrée","Carte migratoire, si délivrée","Documents de logement"], phrase:"Где оформить миграционный учёт?", translit:"Gde oformit' migratsionnyy uchyot?", meaning:"Où effectuer l’enregistrement migratoire ?", source:"Bureau international UrFU / autorités compétentes — confirmer pour ta situation" },
    { id:"medical", title:"Demander les consignes médicales", detail:"Les examens et documents requis dépendent du statut et des règles en vigueur. Obtiens la liste officielle auprès du bureau international avant de prendre rendez-vous.", time:"À confirmer", docs:["Passeport","Documents demandés par le bureau international"], phrase:"Какие медицинские документы нужны?", translit:"Kakiye meditsinskiye dokumenty nuzhny?", meaning:"Quels documents médicaux sont nécessaires ?", source:"Bureau international UrFU — exigences actuelles à confirmer" },
    { id:"visa", title:"Noter la date d’expiration du visa", detail:"Ajoute une alerte personnelle et contacte le bureau international suffisamment tôt pour connaître la procédure applicable à ton cas.", time:"15 min", docs:["Passeport","Visa","Calendrier des démarches communiqué par UrFU"], phrase:"Когда нужно продлить визу?", translit:"Kogda nuzhno prodlit' vizu?", meaning:"Quand faut-il prolonger le visa ?", source:"Bureau international UrFU — vérifier les délais officiels" }
  ]},
  { id: 4, title:"Services du quotidien", subtitle:"Se débrouiller au quotidien", tasks: [
    { id:"bank", title:"Se renseigner sur un compte bancaire", detail:"Compare les conditions proposées aux étudiants étrangers et demande quels documents sont nécessaires avant de te déplacer.", time:"45 min", docs:["Passeport","Documents migratoires demandés par la banque","Numéro de téléphone, si demandé"], phrase:"Я хочу открыть банковский счёт.", translit:"Ya khochu otkryt' bankovskiy schyot.", meaning:"Je voudrais ouvrir un compte bancaire.", source:"Banque choisie — conditions à vérifier" },
    { id:"transport", title:"Découvrir les transports", detail:"Repère les options de transport et les modalités de paiement en vigueur à Ekaterinbourg. Vérifie les tarifs et horaires actualisés.", time:"30 min", docs:["Téléphone avec carte / itinéraire"], phrase:"Где можно пополнить транспортную карту?", translit:"Gde mozhno popolnit' transportnuyu kartu?", meaning:"Où peut-on recharger la carte de transport ?", source:"Informations officielles des transports locaux — à vérifier" },
    { id:"health", title:"Repérer les contacts de santé", detail:"Enregistre les contacts communiqués par l’université et vérifie la couverture de ton assurance.", time:"20 min", docs:["Police d’assurance","Contacts utiles"], phrase:"Мне нужна медицинская помощь.", translit:"Mne nuzhna meditsinskaya pomoshch'.", meaning:"J’ai besoin d’une aide médicale.", source:"Assurance et services de santé — selon ta situation" }
  ]},
  { id: 5, title:"Études & vie étudiante", subtitle:"Commencer à vivre la vie UrFU", tasks: [
    { id:"account", title:"Activer son compte étudiant", detail:"Suis les instructions de l’université pour retrouver ou activer ton compte. Les nouveaux étudiants peuvent devoir attendre l’attribution de leur groupe.", time:"30 min", docs:["Nom complet","Identifiant étudiant, si attribué"], phrase:"Как активировать студенческий аккаунт?", translit:"Kak aktivirovat' studencheskiy akkaunt?", meaning:"Comment activer le compte étudiant ?", source:"Portail informatique UrFU — support officiel" },
    { id:"schedule", title:"Consulter son emploi du temps", detail:"Une fois ton compte activé, vérifie les groupes, les salles et les éventuelles modifications d’emploi du temps.", time:"15 min", docs:["Compte étudiant actif"], phrase:"Где посмотреть расписание?", translit:"Gde posmotret' raspisaniye?", meaning:"Où consulter l’emploi du temps ?", source:"Portail étudiant UrFU" },
    { id:"clubs", title:"Découvrir les clubs et volontaires", detail:"Explore les activités étudiantes et demande aux volontaires quelles communautés accueillent les étudiants internationaux.", time:"30 min", docs:["Aucun document requis pour explorer"], phrase:"Как присоединиться к студенческому клубу?", translit:"Kak prisoyedinit'sya k studencheskomu klubu?", meaning:"Comment rejoindre un club étudiant ?", source:"UrFU — ressources de vie étudiante" }
  ]}
];

const officialLinks = [
  { label:"UrFU — portail officiel", url:"https://urfu.ru/" },
  { label:"Navigateur étudiant UrFU", url:"https://privet.urfu.ru/" },
  { label:"Navigation des campus", url:"https://privet.urfu.ru/navigation" },
  { label:"Support informatique UrFU", url:"https://id.urfu.ru/AccessManagement/Identify/GetAccount?language=en" }
];

export default function Home() {
  const [checked, setChecked] = useState<string[]>([]);
  const [storageReady, setStorageReady] = useState(false);
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("univoya-checked");
      if (saved) setChecked(JSON.parse(saved));
    } catch { /* localStorage may be unavailable */ }
    setStorageReady(true);
  }, []);
  useEffect(() => {
    if (!storageReady) return;
    try { window.localStorage.setItem("univoya-checked", JSON.stringify(checked)); }
    catch { /* localStorage may be unavailable */ }
  }, [checked, storageReady]);
  const [activeTask, setActiveTask] = useState<Task | null>(null);
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState("parcours");
  const [admin, setAdmin] = useState(false);
  const [showEmergency, setShowEmergency] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [name, setName] = useState("");
  const [housing, setHousing] = useState("Dortoir UrFU");
  const [language, setLanguage] = useState("FR");
  const [mobileMenu, setMobileMenu] = useState(false);
  const allTasks = levels.flatMap(l => l.tasks);
  const visibleTasks = useMemo(() => allTasks.filter(t => (t.title + t.detail).toLowerCase().includes(query.toLowerCase())), [query]);
  const done = checked.length;
  const percent = Math.round(done / allTasks.length * 100);
  const rank = percent === 100 ? "Ambassadeur UrFU" : percent >= 50 ? "Explorateur" : "Voyageur";
  const toggle = (id: string) => setChecked(old => old.includes(id) ? old.filter(x => x !== id) : [...old, id]);
  const start = () => { setShowProfile(false); setTab("parcours"); document.getElementById("parcours")?.scrollIntoView({ behavior:"smooth" }); };

  return <main className="min-h-screen bg-[#f7f5f0] text-slate-900">
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3">
        <button onClick={() => setTab("parcours")} className="flex items-center gap-3 text-left">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-blue-900 via-red-700 to-amber-400 text-xl font-black text-white shadow">Y</span>
          <span><span className="block text-lg font-extrabold tracking-tight">UniVoya</span><span className="block text-[10px] font-semibold uppercase tracking-[.18em] text-slate-500">Your journey. Your university.</span></span>
        </button>
        <nav className="hidden items-center gap-1 md:flex">
          {["parcours","guide","assistant"].map(item => <button key={item} onClick={() => setTab(item)} className={`rounded-full px-4 py-2 text-sm font-semibold capitalize ${tab===item?"bg-blue-950 text-white":"text-slate-600 hover:bg-slate-100"}`}>{item==="parcours"?"Mon parcours":item==="guide"?"Guide pratique":"Assistant"}</button>)}
          <button onClick={() => setLanguage(language==="FR"?"EN":"FR")} className="ml-2 flex items-center gap-1 rounded-full border px-3 py-2 text-xs font-bold"><Languages size={15}/>{language}</button>
          <button onClick={() => setAdmin(!admin)} className={`rounded-full px-3 py-2 text-xs font-bold ${admin?"bg-amber-100 text-amber-900":"border text-slate-600"}`}>{admin?"Mode admin actif":"Mode admin"}</button>
        </nav>
        <button className="md:hidden" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Menu"><Menu/></button>
      </div>
      {mobileMenu && <div className="flex flex-col gap-2 border-t p-4 md:hidden">{["parcours","guide","assistant"].map(x=><button key={x} onClick={()=>{setTab(x);setMobileMenu(false)}} className="rounded-lg p-2 text-left capitalize">{x}</button>)}<button onClick={()=>setAdmin(!admin)} className="p-2 text-left">Basculer mode admin</button></div>}
    </header>

    <section className="relative overflow-hidden bg-blue-950 text-white">
      <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full bg-amber-400/20 blur-3xl"/>
      <div className="absolute right-1/4 top-16 h-64 w-64 rounded-full bg-red-600/20 blur-3xl"/>
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 md:grid-cols-[1.05fr_.95fr] md:py-20">
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-blue-100"><Sparkles size={14}/> Ton carnet d’intégration UrFU</div>
          <h1 className="max-w-2xl text-4xl font-black leading-[1.08] tracking-tight md:text-6xl">Ta nouvelle vie à Ekaterinbourg, <span className="bg-gradient-to-r from-amber-300 to-red-300 bg-clip-text text-transparent">pas à pas.</span></h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-blue-100 md:text-lg">UniVoya rassemble les étapes essentielles pour t’installer, comprendre les démarches et trouver tes repères à l’université.</p>
          <div className="mt-8 flex flex-wrap gap-3"><button onClick={()=>setShowProfile(true)} className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-3 font-bold text-blue-950 shadow-lg shadow-amber-900/20 hover:bg-amber-300">Commencer mon parcours <ArrowRight size={17}/></button><button onClick={()=>setTab("guide")} className="rounded-xl border border-white/25 px-5 py-3 font-semibold hover:bg-white/10">Explorer le guide</button></div>
          <div className="mt-8 flex flex-wrap gap-5 text-xs text-blue-200"><span className="flex items-center gap-2"><Check size={14}/> Parcours personnalisable</span><span className="flex items-center gap-2"><Check size={14}/> Progression sauvegardée localement</span></div>
        </div>
        <div className="relative mx-auto w-full max-w-lg rotate-1">
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-amber-300/30 to-red-500/20 blur-xl"/>
          <div className="relative rounded-[1.7rem] border border-amber-900/10 bg-[#fbf2df] p-5 text-slate-800 shadow-2xl md:p-7">
            <div className="flex items-center justify-between border-b border-amber-900/20 pb-4"><div><p className="text-[10px] font-bold uppercase tracking-[.2em] text-amber-800">Carnet de voyage</p><h3 className="mt-1 text-xl font-black">Parchemin d’intégration</h3></div><Compass className="text-amber-700" size={30}/></div>
            <div className="my-5 space-y-3">{levels.map((l,i)=><div key={l.id} className="flex items-center gap-3"><div className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 text-xs font-black ${i===0?"border-amber-600 bg-amber-500 text-white":"border-amber-900/20 text-amber-900/60"}`}>{i===0?"✦":l.id}</div><div className="flex-1"><p className="text-sm font-bold">{l.title}</p><div className="mt-1 h-1.5 overflow-hidden rounded-full bg-amber-900/10"><div className="h-full rounded-full bg-gradient-to-r from-red-700 to-amber-500" style={{width:`${Math.round(l.tasks.filter(t=>checked.includes(t.id)).length/l.tasks.length*100)}%`}}/></div></div><span className="text-xs font-semibold text-amber-800">{l.tasks.filter(t=>checked.includes(t.id)).length}/{l.tasks.length}</span></div>)}</div>
            <div className="flex items-center justify-between rounded-xl bg-amber-900/5 p-3"><span className="text-xs font-semibold text-amber-900">Rang : {rank}</span><span className="text-xs font-bold text-amber-800">{percent}% terminé</span></div>
          </div>
        </div>
      </div>
    </section>

    <div className="mx-auto max-w-7xl px-5 py-8">
      <div className="grid gap-4 sm:grid-cols-3">
        <Stat icon={<Compass/>} label="Étapes complétées" value={`${done} / ${allTasks.length}`} />
        <Stat icon={<Sparkles/>} label="Progression" value={`${percent}%`} />
        <Stat icon={<GraduationCap/>} label="Ton rang" value={rank} />
      </div>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_300px]">
        <section id="parcours" className="min-w-0">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-[.18em] text-red-700">Le parcours</p><h2 className="mt-1 text-2xl font-black tracking-tight">Ton parchemin de progression</h2><p className="mt-1 text-sm text-slate-500">Coche les étapes au fur et à mesure. Tes choix restent sur cet appareil.</p></div><div className="h-2 w-36 overflow-hidden rounded-full bg-slate-200"><div className="h-full rounded-full bg-gradient-to-r from-red-700 to-amber-400" style={{width:`${percent}%`}}/></div></div>
          {tab==="parcours" && <div className="space-y-4">{levels.map((level,idx)=>{const count=level.tasks.filter(t=>checked.includes(t.id)).length;const complete=count===level.tasks.length;return <article key={level.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center gap-4 border-b border-slate-100 bg-gradient-to-r from-white to-[#fffaf0] p-4 md:p-5"><div className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl ${complete?"bg-amber-100 text-amber-800":"bg-blue-950 text-white"}`}>{complete?<Check/>:<span className="text-lg font-black">0{level.id}</span>}</div><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><h3 className="font-extrabold">{level.title}</h3>{complete&&<span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-amber-800">Sceau validé</span>}</div><p className="mt-1 text-sm text-slate-500">{level.subtitle}</p></div><span className="text-xs font-bold text-slate-500">{count}/{level.tasks.length}</span></div>
            <div className="divide-y divide-slate-100">{level.tasks.filter(t=>housing!=="Appartement privé"||t.id!=="dorm").map(task=><div key={task.id} className="flex items-center gap-3 px-4 py-3.5 md:px-5"><button onClick={()=>toggle(task.id)} aria-label={checked.includes(task.id)?"Marquer non terminé":"Marquer terminé"} className={`grid h-5 w-5 shrink-0 place-items-center rounded-md border ${checked.includes(task.id)?"border-emerald-600 bg-emerald-600 text-white":"border-slate-300 bg-white"}`}>{checked.includes(task.id)&&<Check size={14}/>}</button><button onClick={()=>setActiveTask(task)} className="min-w-0 flex-1 text-left"><span className={`block truncate text-sm font-semibold ${checked.includes(task.id)?"text-slate-400 line-through":"text-slate-800"}`}>{task.title}</span><span className="mt-1 block text-xs text-slate-400">{task.time}</span></button><button onClick={()=>setActiveTask(task)} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-blue-950" aria-label="Détails"><ArrowRight size={16}/></button></div>)}</div>
          </article>})}</div>}
          {tab==="guide" && <div className="rounded-2xl border bg-white p-5"><div className="relative"><Search className="absolute left-3 top-3 text-slate-400" size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Rechercher une étape ou un sujet…" className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 outline-none focus:border-blue-800"/></div><div className="mt-4 space-y-2">{visibleTasks.map(t=><button key={t.id} onClick={()=>setActiveTask(t)} className="flex w-full items-center justify-between rounded-xl border border-slate-100 p-4 text-left hover:bg-amber-50"><span><span className="block text-sm font-bold">{t.title}</span><span className="mt-1 block text-xs text-slate-500">{t.time} · Guide pratique</span></span><ArrowRight size={16}/></button>)}{visibleTasks.length===0&&<p className="p-4 text-sm text-slate-500">Aucun résultat. Essaie un autre mot-clé.</p>}</div></div>}
          {tab==="assistant" && <div className="rounded-2xl border bg-white p-6"><div className="flex items-center gap-3"><div className="grid h-11 w-11 place-items-center rounded-xl bg-amber-100 text-amber-800"><Sparkles/></div><div><h3 className="font-extrabold">Assistant UniVoya</h3><p className="text-xs text-slate-500">Démo locale — réponses issues du guide inclus</p></div></div><p className="mt-5 rounded-xl bg-slate-50 p-4 text-sm leading-6">Je peux t’aider à retrouver une étape du parcours. Pour les règles migratoires, les délais ou les documents obligatoires, vérifie toujours auprès du bureau international d’UrFU : ces informations dépendent de ta situation et peuvent changer.</p><div className="mt-4 grid gap-2 sm:grid-cols-2">{["Comment activer mon compte étudiant ?","Que préparer pour le logement ?","Où trouver les phrases utiles ?","Comment vérifier les démarches migratoires ?"].map(q=><button key={q} onClick={()=>{setQuery(q.split(" ").slice(-2).join(" "));setTab("guide")}} className="rounded-xl border p-3 text-left text-sm font-semibold hover:bg-amber-50">{q}</button>)}</div><p className="mt-4 text-xs text-slate-400">Cette version n’appelle pas de modèle IA et ne remplace pas un conseil officiel.</p></div>}
        </section>
        <aside className="space-y-4">
          <div className="rounded-2xl bg-blue-950 p-5 text-white"><div className="flex items-center gap-2 text-amber-300"><Sparkles size={17}/><span className="text-xs font-bold uppercase tracking-wider">Ton carnet</span></div><p className="mt-3 text-2xl font-black">{rank}</p><p className="mt-1 text-sm text-blue-100">Chaque étape te rapproche de ta vie étudiante à UrFU.</p><div className="mt-4 h-2 overflow-hidden rounded-full bg-white/15"><div className="h-full rounded-full bg-gradient-to-r from-red-400 to-amber-300" style={{width:`${percent}%`}}/></div><p className="mt-2 text-right text-xs text-blue-200">{percent}% complété</p></div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5"><h3 className="flex items-center gap-2 font-extrabold"><BookOpen size={17} className="text-red-700"/> Sources utiles</h3><div className="mt-3 space-y-3">{officialLinks.map(link=><a key={link.url} href={link.url} target="_blank" rel="noreferrer" className="flex items-center justify-between gap-2 text-sm font-medium text-slate-600 hover:text-blue-900">{link.label}<ArrowRight size={14}/></a>)}</div><p className="mt-4 text-[11px] leading-5 text-slate-400">Les liens sont fournis pour vérification. Les consignes de démarches doivent être confirmées auprès des services compétents.</p></div>
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5"><h3 className="flex items-center gap-2 font-extrabold text-amber-950"><Users size={17}/> Besoin d’un coup de main ?</h3><p className="mt-2 text-sm leading-5 text-amber-900/80">Un espace de contact pour les volontaires pourra être relié à un formulaire ou à un canal officiel.</p><a href="https://privet.urfu.ru/" target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-amber-950 underline underline-offset-4">Trouver les ressources UrFU <ArrowRight size={14}/></a></div>
          {admin&&<div className="rounded-2xl border border-dashed border-amber-400 bg-white p-5"><p className="text-xs font-bold uppercase tracking-wider text-amber-700">Mode admin — aperçu</p><p className="mt-2 text-sm text-slate-600">La démo active le rôle admin visuellement. La gestion réelle des contenus nécessite une base de données et une authentification.</p><button onClick={()=>{setChecked([])}} className="mt-3 rounded-lg bg-amber-100 px-3 py-2 text-xs font-bold text-amber-900">Réinitialiser la progression</button></div>}
        </aside>
      </div>
      <footer className="mt-12 flex flex-col justify-between gap-3 border-t border-slate-200 py-6 text-xs text-slate-400 sm:flex-row"><span>UniVoya · Démonstration locale indépendante, non affiliée officiellement à UrFU.</span><button onClick={()=>setShowEmergency(true)} className="flex items-center gap-2 font-bold text-red-700"><ShieldAlert size={15}/> Urgences & contacts</button></footer>
    </div>

    <button onClick={()=>setShowEmergency(true)} className="fixed bottom-5 right-5 z-20 flex items-center gap-2 rounded-full bg-red-700 px-4 py-3 text-sm font-bold text-white shadow-xl shadow-red-900/20 hover:bg-red-800"><ShieldAlert size={17}/> Urgences</button>

    {showProfile&&<Modal title="Personnalise ton parcours" onClose={()=>setShowProfile(false)}><p className="text-sm text-slate-500">Ces informations servent uniquement à adapter la démonstration sur cet appareil.</p><label className="mt-4 block text-sm font-semibold">Ton prénom<input value={name} onChange={e=>setName(e.target.value)} placeholder="Ex. Mélissa" className="mt-2 w-full rounded-xl border p-3 font-normal"/></label><label className="mt-4 block text-sm font-semibold">Ton logement<select value={housing} onChange={e=>setHousing(e.target.value)} className="mt-2 w-full rounded-xl border p-3 font-normal"><option>Dortoir UrFU</option><option>Appartement privé</option></select></label><button onClick={start} className="mt-5 w-full rounded-xl bg-blue-950 px-4 py-3 font-bold text-white">Voir mon parcours <ArrowRight size={16} className="inline"/></button></Modal>}
    {activeTask&&<Modal title={activeTask.title} onClose={()=>setActiveTask(null)}><div className="flex items-center gap-2 text-xs font-bold text-amber-700"><Compass size={14}/> {activeTask.time} · Guide pratique</div><p className="mt-4 text-sm leading-6 text-slate-600">{activeTask.detail}</p><h4 className="mt-5 font-extrabold">À préparer</h4><ul className="mt-2 space-y-2">{activeTask.docs.map(d=><li key={d} className="flex gap-2 text-sm text-slate-600"><Check size={15} className="mt-0.5 shrink-0 text-emerald-600"/>{d}</li>)}</ul><div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4"><p className="text-xs font-bold uppercase tracking-wider text-amber-800">Phrase utile en russe</p><p className="mt-2 font-bold">{activeTask.phrase}</p><p className="mt-1 text-sm italic text-slate-600">{activeTask.translit}</p><p className="mt-1 text-sm text-slate-700">{activeTask.meaning}</p></div><p className="mt-4 text-xs leading-5 text-slate-400">Source à consulter : {activeTask.source}. Confirme toujours les exigences actuelles auprès du service compétent.</p><button onClick={()=>{toggle(activeTask.id);setActiveTask(null)}} className="mt-5 w-full rounded-xl bg-blue-950 px-4 py-3 font-bold text-white">{checked.includes(activeTask.id)?"Marquer comme non terminé":"Marquer comme terminé"} <Check size={16} className="inline"/></button></Modal>}
    {showEmergency&&<Modal title="Urgences & contacts" onClose={()=>setShowEmergency(false)}><div className="rounded-xl border border-red-200 bg-red-50 p-4"><p className="text-sm font-bold text-red-800">Urgence en Russie</p><p className="mt-1 text-3xl font-black text-red-800">112</p><p className="mt-1 text-xs text-red-700">Numéro d’urgence général. En cas de danger immédiat, appelle les services d’urgence.</p></div><div className="mt-4 rounded-xl border p-4"><p className="font-bold">Campus principal UrFU</p><p className="mt-1 text-sm text-slate-600">ул. Мира, 19, Екатеринбург (Mira Street 19, Ekaterinburg)</p><a className="mt-2 inline-block text-sm font-bold text-blue-900 underline" href="https://urfu.ru/" target="_blank" rel="noreferrer">Consulter le site officiel</a></div><p className="mt-4 text-xs leading-5 text-slate-400">Vérifie les coordonnées et contacts spécifiques auprès de l’université. UniVoya est une démonstration indépendante.</p></Modal>}
  </main>;
}

function Stat({icon,label,value}:{icon:React.ReactNode;label:string;value:string}) { return <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"><div className="grid h-11 w-11 place-items-center rounded-xl bg-amber-50 text-amber-700">{icon}</div><div><p className="text-xs font-semibold text-slate-500">{label}</p><p className="mt-1 text-xl font-black tracking-tight">{value}</p></div></div>; }
function Modal({title,children,onClose}:{title:string;children:React.ReactNode;onClose:()=>void}) { return <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/50 p-0 backdrop-blur-sm sm:items-center sm:p-5" onClick={onClose}><section role="dialog" aria-modal="true" aria-label={title} onClick={e=>e.stopPropagation()} className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl sm:p-6"><div className="mb-4 flex items-start justify-between gap-4"><h2 className="text-xl font-black tracking-tight">{title}</h2><button onClick={onClose} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100" aria-label="Fermer"><X size={20}/></button></div>{children}</section></div>; }
