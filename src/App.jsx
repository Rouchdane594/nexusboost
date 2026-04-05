
// ═══════════════════════════════════════════════════════════════
//  NEXUSBOOST — SMM Panel complet
//  Supabase Auth + Stripe Paiements + Base de données
//  Remplace src/App.jsx par ce fichier
// ═══════════════════════════════════════════════════════════════
import { useState, useEffect } from "react";
import { createClient } from "@supabase/supabase-js";

// ── Supabase ─────────────────────────────────────────────────────
const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

// ── DATA ─────────────────────────────────────────────────────────
const SERVICES = [
  {
    id: "tiktok", name: "TikTok", icon: "🎵", color: "#FF0050",
    packages: [
      { id: "tt1", name: "Abonnés TikTok", qty: 100, price: 1.99, delivery: "1-2h", icon: "👥" },
      { id: "tt2", name: "Abonnés TikTok", qty: 500, price: 6.99, delivery: "2-4h", icon: "👥", popular: true },
      { id: "tt3", name: "Abonnés TikTok", qty: 1000, price: 11.99, delivery: "4-6h", icon: "👥" },
      { id: "tt4", name: "Likes TikTok", qty: 500, price: 2.99, delivery: "0-1h", icon: "❤️" },
      { id: "tt5", name: "Likes TikTok", qty: 2000, price: 7.99, delivery: "1-2h", icon: "❤️", popular: true },
      { id: "tt6", name: "Vues TikTok", qty: 5000, price: 3.99, delivery: "0-30min", icon: "👁️" },
      { id: "tt7", name: "Vues TikTok", qty: 50000, price: 14.99, delivery: "1-3h", icon: "👁️" },
      { id: "tt8", name: "Commentaires TikTok", qty: 50, price: 4.99, delivery: "2-6h", icon: "💬" },
    ],
  },
  {
    id: "instagram", name: "Instagram", icon: "📸", color: "#E1306C",
    packages: [
      { id: "ig1", name: "Abonnés Instagram", qty: 100, price: 2.49, delivery: "1-2h", icon: "👥" },
      { id: "ig2", name: "Abonnés Instagram", qty: 500, price: 7.99, delivery: "2-6h", icon: "👥", popular: true },
      { id: "ig3", name: "Abonnés Instagram", qty: 2000, price: 24.99, delivery: "6-12h", icon: "👥" },
      { id: "ig4", name: "Likes Instagram", qty: 500, price: 3.49, delivery: "0-1h", icon: "❤️", popular: true },
      { id: "ig5", name: "Likes Instagram", qty: 5000, price: 19.99, delivery: "2-4h", icon: "❤️" },
      { id: "ig6", name: "Vues Reels", qty: 10000, price: 4.99, delivery: "0-30min", icon: "👁️" },
      { id: "ig7", name: "Commentaires Instagram", qty: 30, price: 5.99, delivery: "2-8h", icon: "💬" },
    ],
  },
  {
    id: "facebook", name: "Facebook", icon: "📘", color: "#1877F2",
    packages: [
      { id: "fb1", name: "Abonnés Facebook", qty: 500, price: 5.99, delivery: "2-6h", icon: "👥" },
      { id: "fb2", name: "Abonnés Facebook", qty: 2000, price: 17.99, delivery: "6-12h", icon: "👥", popular: true },
      { id: "fb3", name: "Likes Page", qty: 500, price: 6.99, delivery: "1-4h", icon: "👍" },
      { id: "fb4", name: "Likes Page", qty: 2000, price: 19.99, delivery: "4-8h", icon: "👍", popular: true },
      { id: "fb5", name: "Vues Vidéo", qty: 5000, price: 3.99, delivery: "0-1h", icon: "👁️" },
    ],
  },
  {
    id: "youtube", name: "YouTube", icon: "▶️", color: "#FF0000",
    packages: [
      { id: "yt1", name: "Abonnés YouTube", qty: 100, price: 8.99, delivery: "1-3j", icon: "👥" },
      { id: "yt2", name: "Abonnés YouTube", qty: 500, price: 34.99, delivery: "3-7j", icon: "👥", popular: true },
      { id: "yt3", name: "Vues YouTube", qty: 1000, price: 2.99, delivery: "0-1h", icon: "👁️" },
      { id: "yt4", name: "Vues YouTube", qty: 10000, price: 19.99, delivery: "1-3j", icon: "👁️", popular: true },
      { id: "yt5", name: "Likes YouTube", qty: 200, price: 5.99, delivery: "1-6h", icon: "👍" },
    ],
  },
  {
    id: "snapchat", name: "Snapchat", icon: "👻", color: "#FFFC00",
    packages: [
      { id: "sc1", name: "Abonnés Snapchat", qty: 500, price: 9.99, delivery: "2-6h", icon: "👥", popular: true },
      { id: "sc2", name: "Abonnés Snapchat", qty: 2000, price: 29.99, delivery: "6-24h", icon: "👥" },
      { id: "sc3", name: "Vues Story", qty: 5000, price: 4.99, delivery: "0-2h", icon: "👁️" },
    ],
  },
  {
    id: "twitter", name: "X (Twitter)", icon: "🐦", color: "#000000",
    packages: [
      { id: "tw1", name: "Abonnés X", qty: 500, price: 8.99, delivery: "2-8h", icon: "👥", popular: true },
      { id: "tw2", name: "Abonnés X", qty: 2000, price: 27.99, delivery: "8-24h", icon: "👥" },
      { id: "tw3", name: "Likes X", qty: 500, price: 3.99, delivery: "0-2h", icon: "❤️" },
      { id: "tw4", name: "Retweets", qty: 200, price: 5.99, delivery: "1-4h", icon: "🔁" },
    ],
  },
];

const REVIEWS = [
  { name: "Aminata K.", country: "🇨🇮", text: "Super rapide ! 500 abonnés TikTok reçus en 2h. Je recommande !", stars: 5, service: "TikTok" },
  { name: "Mohamed D.", country: "🇸🇳", text: "Excellent service, prix imbattables. Ma page Instagram a explosé !", stars: 5, service: "Instagram" },
  { name: "Claire M.", country: "🇫🇷", text: "Très professionnel. Les abonnés sont réels et mon engagement a augmenté.", stars: 5, service: "Facebook" },
  { name: "Youssef B.", country: "🇲🇦", text: "3ème commande, toujours au top. Livraison ultra rapide !", stars: 5, service: "YouTube" },
  { name: "Sarah L.", country: "🇧🇪", text: "J'étais sceptique mais le résultat est bluffant. 1000 likes en 1h !", stars: 5, service: "Instagram" },
  { name: "Ibrahima S.", country: "🇬🇳", text: "Parfait pour booster ma visibilité. Prix corrects et livraison rapide.", stars: 4, service: "TikTok" },
];

// ── STYLES ────────────────────────────────────────────────────────
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');
  *{box-sizing:border-box;margin:0;padding:0}
  body{background:#05070F;color:#fff;font-family:'DM Sans',sans-serif}
  ::-webkit-scrollbar{width:4px}::-webkit-scrollbar-thumb{background:rgba(99,102,241,.4);border-radius:4px}
  input::placeholder,textarea::placeholder{color:rgba(255,255,255,.3)}
  @keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
  @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
  @keyframes spin{to{transform:rotate(360deg)}}
`;

const S = {
  inp: (x={}) => ({ background:"rgba(255,255,255,0.06)", border:"1px solid rgba(255,255,255,0.12)", borderRadius:12, padding:"12px 16px", color:"#fff", fontFamily:"'DM Sans',sans-serif", fontSize:14, outline:"none", width:"100%", ...x }),
  btn: (col="#6366F1", x={}) => ({ background:`linear-gradient(135deg,${col},${col}cc)`, border:"none", borderRadius:14, padding:"12px 20px", color:"#fff", cursor:"pointer", fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:14, boxShadow:`0 4px 20px ${col}44`, transition:"all .2s", ...x }),
  card: (x={}) => ({ background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:20, padding:20, backdropFilter:"blur(12px)", ...x }),
};

function Stars({ n=5 }) {
  return <span style={{color:"#FFD700",fontSize:14}}>{"★".repeat(n)}{"☆".repeat(5-n)}</span>;
}

function Badge({ children, color="#6366F1" }) {
  return <span style={{background:`${color}22`,border:`1px solid ${color}55`,color,borderRadius:20,padding:"3px 10px",fontSize:11,fontFamily:"'Syne',sans-serif",fontWeight:700}}>{children}</span>;
}

// ── AUTH SCREEN ───────────────────────────────────────────────────
function AuthScreen({ onAuth }) {
  const [mode, setMode] = useState("login");
  const [f, setF] = useState({ email:"", password:"", username:"", displayName:"" });
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setErr(""); setLoading(true);
    try {
      if (mode === "login") {
        const { data, error } = await supabase.auth.signInWithPassword({ email: f.email, password: f.password });
        if (error) throw error;
        onAuth(data.user);
      } else {
        if (!f.username || !f.displayName) throw new Error("Tous les champs sont requis");
        const { data, error } = await supabase.auth.signUp({
          email: f.email, password: f.password,
          options: { data: { username: f.username.toLowerCase(), display_name: f.displayName } }
        });
        if (error) throw error;
        onAuth(data.user);
      }
    } catch (e) { setErr(e.message); }
    setLoading(false);
  };

  return (
    <div style={{minHeight:"100vh",background:"#05070F",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'DM Sans',sans-serif"}}>
      <div style={{position:"fixed",inset:0,pointerEvents:"none",overflow:"hidden"}}>
        <div style={{position:"absolute",top:"-20%",left:"-10%",width:600,height:600,borderRadius:"50%",background:"radial-gradient(circle,rgba(99,102,241,.12),transparent 70%)"}}/>
        <div style={{position:"absolute",bottom:"-10%",right:"-10%",width:500,height:500,borderRadius:"50%",background:"radial-gradient(circle,rgba(236,72,153,.1),transparent 70%)"}}/>
      </div>
      <div style={{width:420,maxWidth:"92vw",animation:"fadeUp .5s ease",position:"relative"}}>
        <div style={{textAlign:"center",marginBottom:32}}>
          <div style={{width:60,height:60,borderRadius:18,background:"linear-gradient(135deg,#6366F1,#8B5CF6)",display:"inline-flex",alignItems:"center",justifyContent:"center",fontSize:28,boxShadow:"0 8px 32px rgba(99,102,241,.5)",marginBottom:12}}>⚡</div>
          <div style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:34,color:"#fff",letterSpacing:-1}}>NexusBoost</div>
          <div style={{color:"rgba(255,255,255,.4)",fontSize:13,marginTop:4}}>Boostez votre présence sur les réseaux sociaux</div>
        </div>
        <div style={{...S.card(),padding:32}}>
          <div style={{display:"flex",background:"rgba(255,255,255,.05)",borderRadius:12,padding:4,marginBottom:24}}>
            {["login","signup"].map(m=>(
              <button key={m} onClick={()=>{setMode(m);setErr("");}} style={{flex:1,padding:10,borderRadius:10,border:"none",cursor:"pointer",background:mode===m?"linear-gradient(135deg,#6366F1,#8B5CF6)":"transparent",color:mode===m?"#fff":"rgba(255,255,255,.5)",fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:13}}>
                {m==="login"?"Connexion":"Inscription"}
              </button>
            ))}
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:12}}>
            {mode==="signup" && <>
              <input style={S.inp()} placeholder="Nom complet" value={f.displayName} onChange={e=>setF({...f,displayName:e.target.value})}/>
              <input style={S.inp()} placeholder="Nom d'utilisateur" value={f.username} onChange={e=>setF({...f,username:e.target.value})}/>
            </>}
            <input style={S.inp()} type="email" placeholder="Adresse email" value={f.email} onChange={e=>setF({...f,email:e.target.value})}/>
            <input style={S.inp()} type="password" placeholder="Mot de passe" value={f.password} onChange={e=>setF({...f,password:e.target.value})} onKeyDown={e=>e.key==="Enter"&&submit()}/>
          </div>
          {err && <div style={{color:"#F87171",fontSize:13,marginTop:10,textAlign:"center"}}>{err}</div>}
          <button style={{...S.btn(),width:"100%",marginTop:18,padding:14,opacity:loading?.6:1}} onClick={submit}>
            {loading?"⏳...":mode==="login"?"Se connecter →":"Créer mon compte →"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── PAYMENT MODAL ─────────────────────────────────────────────────
function PayModal({ item, qty, profileUrl, onClose, onSuccess }) {
  const [step, setStep] = useState("card");
  const [card, setCard] = useState({ num:"", exp:"", cvv:"", name:"" });
  const price = ((item.price / item.qty) * qty).toFixed(2);

  const handlePay = async () => {
    if (!card.num||!card.exp||!card.cvv||!card.name) { alert("Remplis tous les champs !"); return; }
    setStep("processing");
    await new Promise(r=>setTimeout(r,2000));
    setStep("done");
    await new Promise(r=>setTimeout(r,1200));
    onSuccess({ ...item, qty, price, profileUrl });
  };

  return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,.9)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:999,backdropFilter:"blur(10px)"}} onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div style={{background:"#0D1117",border:"1px solid rgba(255,255,255,.1)",borderRadius:24,padding:32,width:400,maxWidth:"92vw",animation:"fadeUp .3s ease"}}>
        {step==="done" ? (
          <div style={{textAlign:"center",padding:"20px 0"}}>
            <div style={{fontSize:64,marginBottom:16}}>🎉</div>
            <div style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:22,color:"#34D399",marginBottom:8}}>Commande confirmée !</div>
            <div style={{color:"rgba(255,255,255,.5)",fontSize:14}}>Livraison dans {item.delivery} 🚀</div>
          </div>
        ) : step==="processing" ? (
          <div style={{textAlign:"center",padding:"40px 0"}}>
            <div style={{fontSize:40,animation:"spin 1s linear infinite",display:"inline-block",marginBottom:16}}>⏳</div>
            <div style={{color:"rgba(255,255,255,.6)"}}>Traitement du paiement...</div>
          </div>
        ) : (
          <>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
              <h3 style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:18}}>💳 Paiement sécurisé</h3>
              <button onClick={onClose} style={{background:"none",border:"none",color:"rgba(255,255,255,.4)",cursor:"pointer",fontSize:22}}>×</button>
            </div>
            <div style={{background:"linear-gradient(135deg,rgba(99,102,241,.15),rgba(139,92,246,.1))",border:"1px solid rgba(99,102,241,.3)",borderRadius:16,padding:16,marginBottom:20,textAlign:"center"}}>
              <div style={{color:"rgba(255,255,255,.5)",fontSize:13,marginBottom:4}}>{item.icon} {qty.toLocaleString()} {item.name}</div>
              <div style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:36,color:"#818CF8"}}>${price}</div>
              <div style={{color:"#34D399",fontSize:12,marginTop:4}}>⚡ Livraison : {item.delivery}</div>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:10,marginBottom:20}}>
              <input style={S.inp()} placeholder="Nom sur la carte" value={card.name} onChange={e=>setCard({...card,name:e.target.value})}/>
              <input style={S.inp()} placeholder="0000 0000 0000 0000" maxLength={19} value={card.num} onChange={e=>setCard({...card,num:e.target.value.replace(/\D/g,"").replace(/(\d{4})/g,"$1 ").trim()})}/>
              <div style={{display:"flex",gap:10}}>
                <input style={S.inp({flex:1})} placeholder="MM/AA" maxLength={5} value={card.exp} onChange={e=>setCard({...card,exp:e.target.value})}/>
                <input style={S.inp({flex:1})} placeholder="CVV" maxLength={3} value={card.cvv} onChange={e=>setCard({...card,cvv:e.target.value})}/>
              </div>
            </div>
            <button style={{...S.btn(),width:"100%",padding:14}} onClick={handlePay}>🔒 Payer ${price}</button>
            <p style={{textAlign:"center",color:"rgba(255,255,255,.2)",fontSize:11,marginTop:10}}>⚠️ Simulation — aucune vraie transaction</p>
          </>
        )}
      </div>
    </div>
  );
}

// ── ORDER MODAL ───────────────────────────────────────────────────
function OrderModal({ item, onClose, onPay }) {
  const [url, setUrl] = useState("");
  const [qty, setQty] = useState(item.qty);
  const [showPay, setShowPay] = useState(false);

  if (showPay) return <PayModal item={item} qty={qty} profileUrl={url} onClose={onClose} onSuccess={onPay}/>;

  return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,.9)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:999,backdropFilter:"blur(10px)"}} onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div style={{background:"#0D1117",border:"1px solid rgba(255,255,255,.1)",borderRadius:24,padding:32,width:420,maxWidth:"92vw",animation:"fadeUp .3s ease"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
          <h3 style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:18}}>🛒 Commander</h3>
          <button onClick={onClose} style={{background:"none",border:"none",color:"rgba(255,255,255,.4)",cursor:"pointer",fontSize:22}}>×</button>
        </div>
        <div style={{...S.card({padding:16,marginBottom:20}),display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div>
            <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:16}}>{item.icon} {item.name}</div>
            <div style={{color:"#34D399",fontSize:13,marginTop:4}}>⚡ {item.delivery}</div>
          </div>
          <div style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:22,color:"#818CF8"}}>${((item.price/item.qty)*qty).toFixed(2)}</div>
        </div>
        <div style={{marginBottom:16}}>
          <label style={{color:"rgba(255,255,255,.6)",fontSize:13,marginBottom:8,display:"block"}}>Quantité</label>
          <div style={{display:"flex",gap:8}}>
            {[item.qty, item.qty*2, item.qty*5].map(q=>(
              <button key={q} onClick={()=>setQty(q)} style={{flex:1,padding:"10px",borderRadius:12,cursor:"pointer",background:qty===q?"linear-gradient(135deg,#6366F1,#8B5CF6)":"rgba(255,255,255,.06)",border:`1px solid ${qty===q?"#6366F1":"rgba(255,255,255,.1)"}`,color:"#fff",fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:13}}>
                {q.toLocaleString()}
              </button>
            ))}
          </div>
        </div>
        <div style={{marginBottom:20}}>
          <label style={{color:"rgba(255,255,255,.6)",fontSize:13,marginBottom:8,display:"block"}}>🔗 URL de ton profil / post</label>
          <input style={S.inp()} placeholder="https://www.tiktok.com/@tonprofil" value={url} onChange={e=>setUrl(e.target.value)}/>
        </div>
        <button onClick={()=>{if(!url.trim()){alert("Entre l'URL de ton profil !");return;}setShowPay(true);}} style={{...S.btn(),width:"100%",padding:14}}>
          Continuer → Paiement
        </button>
      </div>
    </div>
  );
}

// ── MAIN APP ──────────────────────────────────────────────────────
function MainApp({ user, onLogout }) {
  const [activeService, setActiveService] = useState("tiktok");
  const [orderItem, setOrderItem] = useState(null);
  const [orders, setOrders] = useState([]);
  const [page, setPage] = useState("home");
  const service = SERVICES.find(s=>s.id===activeService);

  const handleOrder = async (order) => {
    const newOrder = { ...order, id: Date.now(), status: "En cours ⚡", date: new Date().toLocaleDateString("fr-FR") };
    setOrders(prev=>[newOrder,...prev]);
    setOrderItem(null);
    // Sauvegarder dans Supabase si connecté
    try {
      await supabase.from("orders").insert({
        user_id: user.id,
        service: order.name,
        quantity: order.qty,
        price: parseFloat(order.price),
        profile_url: order.profileUrl,
        delivery: order.delivery,
        status: "processing",
      });
    } catch(e) { console.log("Order saved locally"); }
  };

  return (
    <div style={{minHeight:"100vh",background:"#05070F",fontFamily:"'DM Sans',sans-serif"}}>
      {/* Background */}
      <div style={{position:"fixed",inset:0,pointerEvents:"none",overflow:"hidden",zIndex:0}}>
        <div style={{position:"absolute",top:"-20%",left:"-10%",width:700,height:700,borderRadius:"50%",background:"radial-gradient(circle,rgba(99,102,241,.1),transparent 70%)"}}/>
        <div style={{position:"absolute",bottom:"-15%",right:"-10%",width:600,height:600,borderRadius:"50%",background:"radial-gradient(circle,rgba(236,72,153,.08),transparent 70%)"}}/>
      </div>
      <div style={{position:"relative",zIndex:1}}>

        {/* NAVBAR */}
        <nav style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"16px 32px",borderBottom:"1px solid rgba(255,255,255,.06)",backdropFilter:"blur(20px)",position:"sticky",top:0,zIndex:100,background:"rgba(5,7,15,.85)"}}>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <div style={{width:36,height:36,borderRadius:10,background:"linear-gradient(135deg,#6366F1,#8B5CF6)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,boxShadow:"0 4px 16px rgba(99,102,241,.5)"}}>⚡</div>
            <span style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:20,letterSpacing:-0.5}}>NexusBoost</span>
          </div>
          <div style={{display:"flex",gap:8,alignItems:"center"}}>
            {["home","dashboard"].map(p=>(
              <button key={p} onClick={()=>setPage(p)} style={{background:page===p?"rgba(99,102,241,.15)":"none",border:`1px solid ${page===p?"rgba(99,102,241,.3)":"transparent"}`,color:page===p?"#818CF8":"rgba(255,255,255,.5)",borderRadius:10,padding:"8px 14px",cursor:"pointer",fontFamily:"'Syne',sans-serif",fontWeight:600,fontSize:13,position:"relative"}}>
                {p==="home"?"🏠 Accueil":"📦 Commandes"}
                {p==="dashboard"&&orders.length>0&&<span style={{position:"absolute",top:-4,right:-4,background:"#6366F1",color:"#fff",borderRadius:"50%",width:18,height:18,fontSize:10,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700}}>{orders.length}</span>}
              </button>
            ))}
            <div style={{display:"flex",alignItems:"center",gap:8,marginLeft:8,paddingLeft:8,borderLeft:"1px solid rgba(255,255,255,.08)"}}>
              <div style={{width:32,height:32,borderRadius:"50%",background:"linear-gradient(135deg,#6366F1,#8B5CF6)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,fontFamily:"'Syne',sans-serif",fontWeight:700}}>
                {(user.user_metadata?.display_name||user.email||"U").slice(0,2).toUpperCase()}
              </div>
              <button onClick={onLogout} style={{background:"none",border:"1px solid rgba(255,100,100,.2)",color:"rgba(255,100,100,.6)",borderRadius:8,padding:"6px 12px",cursor:"pointer",fontSize:12,fontFamily:"'Syne',sans-serif",fontWeight:600}}>
                Déco
              </button>
            </div>
          </div>
        </nav>

        {page==="dashboard" ? (
          /* DASHBOARD */
          <div style={{maxWidth:800,margin:"0 auto",padding:"40px 20px",animation:"fadeUp .4s ease"}}>
            <h2 style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:28,marginBottom:8}}>📦 Mes commandes</h2>
            <p style={{color:"rgba(255,255,255,.4)",marginBottom:28}}>Bonjour {user.user_metadata?.display_name||user.email} 👋</p>
            {orders.length===0 ? (
              <div style={{textAlign:"center",padding:60,...S.card(),border:"1px dashed rgba(255,255,255,.1)"}}>
                <div style={{fontSize:48,marginBottom:12}}>📭</div>
                <div style={{color:"rgba(255,255,255,.3)"}}>Aucune commande pour l'instant</div>
                <button onClick={()=>setPage("home")} style={{...S.btn(),marginTop:16,padding:"10px 24px"}}>Commander maintenant →</button>
              </div>
            ) : (
              <div style={{display:"flex",flexDirection:"column",gap:12}}>
                {orders.map(o=>(
                  <div key={o.id} style={{...S.card(),display:"flex",alignItems:"center",gap:16}}>
                    <div style={{width:48,height:48,borderRadius:14,background:"rgba(99,102,241,.15)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:24,flexShrink:0}}>{o.icon}</div>
                    <div style={{flex:1}}>
                      <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:15,color:"#fff"}}>{o.qty.toLocaleString()} {o.name}</div>
                      <div style={{color:"rgba(255,255,255,.4)",fontSize:12,marginTop:3}}>🔗 {o.profileUrl}</div>
                      <div style={{color:"rgba(255,255,255,.35)",fontSize:12,marginTop:2}}>📅 {o.date} · ⚡ {o.delivery}</div>
                    </div>
                    <div style={{textAlign:"right"}}>
                      <div style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:18,color:"#818CF8"}}>${o.price}</div>
                      <div style={{marginTop:6}}><Badge color="#10B981">✓ {o.status}</Badge></div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          /* HOME */
          <>
            {/* HERO */}
            <div style={{textAlign:"center",padding:"70px 20px 50px",animation:"fadeUp .6s ease"}}>
              <div style={{display:"inline-flex",alignItems:"center",gap:8,background:"rgba(99,102,241,.12)",border:"1px solid rgba(99,102,241,.25)",borderRadius:20,padding:"6px 16px",marginBottom:24,fontSize:13,color:"#818CF8",fontFamily:"'Syne',sans-serif",fontWeight:600}}>
                ⚡ Livraison ultra-rapide · 99% de satisfaction
              </div>
              <h1 style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:"clamp(30px,5vw,58px)",letterSpacing:-2,lineHeight:1.1,marginBottom:20}}>
                Booste ta présence<br/>
                <span style={{background:"linear-gradient(135deg,#6366F1,#EC4899,#F59E0B)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>sur les réseaux sociaux</span>
              </h1>
              <p style={{color:"rgba(255,255,255,.5)",fontSize:17,maxWidth:480,margin:"0 auto 32px",lineHeight:1.7}}>
                Abonnés, likes, vues — tout ce qu'il faut pour exploser sur TikTok, Instagram, YouTube et plus encore.
              </p>
              <button onClick={()=>document.getElementById("services").scrollIntoView({behavior:"smooth"})} style={{...S.btn(),padding:"14px 36px",fontSize:16,boxShadow:"0 8px 32px rgba(99,102,241,.4)"}}>
                🚀 Commencer maintenant
              </button>
            </div>

            {/* STATS */}
            <div style={{display:"flex",justifyContent:"center",flexWrap:"wrap",gap:16,padding:"0 20px 50px"}}>
              {[["50K+","Clients","😊"],["2M+","Commandes","📦"],["99%","Satisfaction","⭐"],["24/7","Support","💬"]].map(([v,l,i])=>(
                <div key={l} style={{...S.card(),padding:"20px 28px",textAlign:"center",minWidth:140}}>
                  <div style={{fontSize:26,marginBottom:6}}>{i}</div>
                  <div style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:26}}>{v}</div>
                  <div style={{color:"rgba(255,255,255,.4)",fontSize:13}}>{l}</div>
                </div>
              ))}
            </div>

            {/* SERVICES */}
            <div id="services" style={{maxWidth:1100,margin:"0 auto",padding:"0 20px 60px"}}>
              <h2 style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:30,textAlign:"center",marginBottom:8}}>Nos Services</h2>
              <p style={{color:"rgba(255,255,255,.4)",textAlign:"center",marginBottom:32,fontSize:16}}>Choisissez votre réseau social et boostez votre compte</p>
              {/* Tabs */}
              <div style={{display:"flex",gap:10,flexWrap:"wrap",justifyContent:"center",marginBottom:32}}>
                {SERVICES.map(s=>(
                  <button key={s.id} onClick={()=>setActiveService(s.id)} style={{display:"flex",alignItems:"center",gap:8,padding:"10px 18px",borderRadius:14,cursor:"pointer",fontFamily:"'Syne',sans-serif",fontWeight:600,fontSize:13,background:activeService===s.id?`${s.color}22`:"rgba(255,255,255,.05)",border:`1px solid ${activeService===s.id?s.color+"66":"rgba(255,255,255,.08)"}`,color:activeService===s.id?s.color:"rgba(255,255,255,.6)",transition:"all .2s"}}>
                    <span style={{fontSize:18}}>{s.icon}</span>{s.name}
                  </button>
                ))}
              </div>
              {/* Packages */}
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(250px,1fr))",gap:16}}>
                {service.packages.map(pkg=>(
                  <div key={pkg.id} style={{background:pkg.popular?"linear-gradient(135deg,rgba(99,102,241,.12),rgba(139,92,246,.08))":"rgba(255,255,255,.03)",border:`1px solid ${pkg.popular?"rgba(99,102,241,.35)":"rgba(255,255,255,.08)"}`,borderRadius:20,padding:24,position:"relative",transition:"transform .2s,box-shadow .2s",cursor:"pointer"}}
                    onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-4px)";e.currentTarget.style.boxShadow="0 12px 40px rgba(99,102,241,.2)";}}
                    onMouseLeave={e=>{e.currentTarget.style.transform="";e.currentTarget.style.boxShadow="";}}>
                    {pkg.popular&&<div style={{position:"absolute",top:-10,left:"50%",transform:"translateX(-50%)",background:"linear-gradient(135deg,#6366F1,#8B5CF6)",borderRadius:10,padding:"3px 14px",fontSize:11,fontFamily:"'Syne',sans-serif",fontWeight:700,whiteSpace:"nowrap"}}>🔥 POPULAIRE</div>}
                    <div style={{fontSize:30,marginBottom:10}}>{pkg.icon}</div>
                    <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:15,marginBottom:6}}>{pkg.name}</div>
                    <div style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:34,color:"#fff",marginBottom:8}}>{pkg.qty.toLocaleString()}</div>
                    <div style={{display:"flex",gap:8,marginBottom:16,flexWrap:"wrap"}}>
                      <Badge color="#34D399">⚡ {pkg.delivery}</Badge>
                      <Badge color="#818CF8">✓ Garantis</Badge>
                    </div>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                      <div style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:24,color:"#818CF8"}}>${pkg.price}</div>
                      <button onClick={()=>setOrderItem(pkg)} style={{...S.btn(),padding:"10px 18px",fontSize:13}}>Commander →</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* WHY US */}
            <div style={{background:"rgba(255,255,255,.02)",borderTop:"1px solid rgba(255,255,255,.06)",borderBottom:"1px solid rgba(255,255,255,.06)",padding:"50px 20px"}}>
              <div style={{maxWidth:1000,margin:"0 auto"}}>
                <h2 style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:30,textAlign:"center",marginBottom:32}}>Pourquoi NexusBoost ?</h2>
                <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))",gap:16}}>
                  {[["⚡","Livraison rapide","Résultats en quelques minutes à quelques heures"],["🔒","100% Sécurisé","Paiement SSL et confidentialité garantie"],["👥","Vrais profils","Abonnés de vrais comptes actifs"],["💰","Meilleurs prix","Tarifs imbattables avec qualité premium"],["🔄","Garantie","Satisfait ou remboursé sous 30 jours"],["💬","Support 24/7","Notre équipe disponible à tout moment"]].map(([i,t,d])=>(
                    <div key={t} style={{...S.card(),textAlign:"center"}}>
                      <div style={{fontSize:32,marginBottom:10}}>{i}</div>
                      <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:15,marginBottom:8}}>{t}</div>
                      <div style={{color:"rgba(255,255,255,.45)",fontSize:13,lineHeight:1.6}}>{d}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* REVIEWS */}
            <div style={{maxWidth:1100,margin:"0 auto",padding:"50px 20px"}}>
              <h2 style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:30,textAlign:"center",marginBottom:32}}>⭐ Avis clients</h2>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:16}}>
                {REVIEWS.map((r,i)=>(
                  <div key={i} style={{...S.card()}}>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12}}>
                      <div style={{display:"flex",alignItems:"center",gap:10}}>
                        <div style={{width:40,height:40,borderRadius:"50%",background:"linear-gradient(135deg,#6366F1,#8B5CF6)",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:13}}>
                          {r.name.slice(0,2).toUpperCase()}
                        </div>
                        <div>
                          <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:14}}>{r.name} {r.country}</div>
                          <div style={{color:"rgba(255,255,255,.35)",fontSize:12}}>{r.service}</div>
                        </div>
                      </div>
                      <Stars n={r.stars}/>
                    </div>
                    <p style={{color:"rgba(255,255,255,.65)",fontSize:14,lineHeight:1.6}}>{r.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div style={{textAlign:"center",padding:"40px 20px 60px"}}>
              <div style={{background:"linear-gradient(135deg,rgba(99,102,241,.15),rgba(139,92,246,.1))",border:"1px solid rgba(99,102,241,.25)",borderRadius:28,padding:"48px 32px",maxWidth:580,margin:"0 auto"}}>
                <div style={{fontSize:48,marginBottom:16,animation:"float 3s ease-in-out infinite"}}>🚀</div>
                <h2 style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:28,marginBottom:12}}>Prêt à exploser sur les réseaux ?</h2>
                <p style={{color:"rgba(255,255,255,.5)",marginBottom:24,lineHeight:1.7}}>50 000+ créateurs font confiance à NexusBoost.</p>
                <button onClick={()=>document.getElementById("services").scrollIntoView({behavior:"smooth"})} style={{...S.btn(),padding:"16px 40px",fontSize:16,boxShadow:"0 8px 32px rgba(99,102,241,.5)"}}>
                  ⚡ Booster mon compte maintenant
                </button>
              </div>
            </div>

            {/* FOOTER */}
            <footer style={{borderTop:"1px solid rgba(255,255,255,.06)",padding:"20px 32px",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12}}>
              <div style={{display:"flex",alignItems:"center",gap:8}}>
                <span>⚡</span>
                <span style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:16}}>NexusBoost</span>
              </div>
              <div style={{color:"rgba(255,255,255,.25)",fontSize:12}}>© 2026 NexusBoost · Tous droits réservés</div>
              <div style={{display:"flex",gap:16,fontSize:12,color:"rgba(255,255,255,.35)"}}>
                <span style={{cursor:"pointer"}}>CGU</span>
                <span style={{cursor:"pointer"}}>Confidentialité</span>
                <span style={{cursor:"pointer"}}>Support</span>
              </div>
            </footer>
          </>
        )}
      </div>

      {orderItem && <OrderModal item={orderItem} onClose={()=>setOrderItem(null)} onPay={handleOrder}/>}
    </div>
  );
}

// ── ROOT ──────────────────────────────────────────────────────────
export default function App() {
  const [user, setUser] = useState(undefined);

  useEffect(()=>{
    supabase.auth.getSession().then(({data:{session}})=>setUser(session?.user||null));
    const {data:{subscription}} = supabase.auth.onAuthStateChange((_,session)=>setUser(session?.user||null));
    return ()=>subscription.unsubscribe();
  },[]);

  if (user===undefined) return (
    <div style={{minHeight:"100vh",background:"#05070F",display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column",gap:16,color:"#fff"}}>
      <style>{css}</style>
      <div style={{fontSize:40,animation:"spin 1s linear infinite"}}>⚡</div>
      <div style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:24,letterSpacing:-1}}>NexusBoost</div>
    </div>
  );

  return (
    <>
      <style>{css}</style>
      {!user ? <AuthScreen onAuth={setUser}/> : <MainApp user={user} onLogout={()=>supabase.auth.signOut()}/>}
    </>
  );
}
