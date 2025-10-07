import React, {useEffect, useState} from 'react'
import API from '../api'

export default function Dashboard({user, onLogout}){
  const [info, setInfo] = useState(null);

  useEffect(()=>{
    API(`/dashboard/${encodeURIComponent(user.username)}`).then(setInfo);
  }, [user]);

  if(!info) return <div>Chargement...</div>;

  return (
    <div className="dashboard">
      <h2>Bienvenue {user.username}</h2>
      <p>Rang : {info.rang}</p>
      <p>Filleuls : {info.countFilleuls}</p>
      <p>Cagnotte : {info.member.balance_cagnotte} €</p>

      <h3>Historique des cagnottes vidées</h3>
      <ul>
        {info.history.map(h=> (<li key={h.date}>{h.date} — {h.amount} €</li>))}
      </ul>

      <div>
        <label><input type="checkbox" checked={!!info.member.use_cagnotte_next} readOnly /> Utiliser ma cagnotte pour le mois suivant</label>
      </div>

      <button onClick={onLogout}>Se déconnecter</button>
    </div>
  )
}
