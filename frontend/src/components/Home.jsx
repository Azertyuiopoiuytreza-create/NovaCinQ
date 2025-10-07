import React, {useState, useRef, useEffect} from 'react'
import API from '../api'
import LoginForm from './LoginForm'
import FAQ from './FAQ'

export default function Home({onLogin, openAdmin}){
  const [clickCount, setClickCount] = useState(0);
  const [showLogin, setShowLogin] = useState(false);
  const logoRef = useRef(null);
  const [showPwd, setShowPwd] = useState(false);

  function onLogoClick(){
    setClickCount(c=>c+1);
    if(clickCount+1 >= 7){
      setShowLogin(true);
    }
  }

  useEffect(()=>{
    let timer = null;
    const el = logoRef.current;
    if(!el) return;
    const onDown = ()=> timer = setTimeout(()=>{ const pass = prompt('Mot de passe admin'); if(pass === 'Soleil') openAdmin(true); }, 5000);
    const onUp = ()=> clearTimeout(timer);
    el.addEventListener('mousedown', onDown);
    el.addEventListener('mouseup', onUp);
    el.addEventListener('mouseleave', onUp);
    return ()=>{ el.removeEventListener('mousedown', onDown); el.removeEventListener('mouseup', onUp); el.removeEventListener('mouseleave', onUp); }
  }, [openAdmin]);

  async function checkUser(u){
    if(!u) { setShowPwd(false); return; }
    const data = await API(`/exists/${encodeURIComponent(u)}`);
    setShowPwd(data.exists);
  }

  return (
    <div className="home">
      <div className="logo-wrap">
        <img ref={logoRef} onClick={onLogoClick} src="/logo.png" alt="NovaCinQ" className="logo" />
      </div>

      <h1>NovaCinQ</h1>

      <div className="cta">
        <button onClick={()=>alert('FAQ')} className="btn">FAQ</button>
      </div>

      {showLogin && <LoginForm onLogin={onLogin} checkUser={checkUser} showPwd={showPwd} />}

      <FAQ />
    </div>
  )
}
