import React, {useState} from 'react'
import API from '../api'

export default function LoginForm({onLogin, checkUser, showPwd}){
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [parrain, setParrain] = useState('');
  const [tx, setTx] = useState('');

  async function handleLogin(e){
    e.preventDefault();
    const res = await API('/login', {method:'POST', body: JSON.stringify({username,password})});
    if(res.member) onLogin(res.member);
    else alert(res.error || 'Erreur');
  }

  async function handleRegister(e){
    e.preventDefault();
    const res = await API('/register', {method:'POST', body: JSON.stringify({username,password,phone,parrain,txNumber:tx})});
    if(res.ok) alert('Inscription OK, en attente de validation');
    else alert(JSON.stringify(res));
  }

  return (
    <div className="login-form">
      <form onSubmit={handleLogin}>
        <label>Pseudo</label>
        <input value={username} onChange={e=>{ setUsername(e.target.value); checkUser(e.target.value); }} />

        {showPwd && (
          <>
            <label>Mot de passe</label>
            <input type="password" value={password} onChange={e=>setPassword(e.target.value)} />
            <button type="submit">Se connecter</button>
          </>
        )}
      </form>

      <hr />

      <form onSubmit={handleRegister}>
        <h3>Créer un compte</h3>
        <label>Pseudo</label>
        <input value={username} onChange={e=>{ setUsername(e.target.value); }} />
        <label>Parrain (pseudo existant)</label>
        <input value={parrain} onChange={e=>setParrain(e.target.value)} />
        <label>Numéro de téléphone (10 chiffres)</label>
        <input value={phone} onChange={e=>setPhone(e.target.value)} />
        <label>Mot de passe (min 6 chars)</label>
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <label>Numéro de transaction</label>
        <input value={tx} onChange={e=>setTx(e.target.value)} />
        <button type="submit">Créer un compte</button>
      </form>
    </div>
  )
}
