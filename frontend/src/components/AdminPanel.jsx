import React, {useEffect, useState} from 'react'
import API from '../api'

export default function AdminPanel({onClose}){
  const [members, setMembers] = useState([]);
  const [faqQ, setFaqQ] = useState('');
  const [faqA, setFaqA] = useState('');

  useEffect(()=>{ API('/admin/members').then(setMembers); }, []);

  async function validate(id){ await API('/admin/validate', {method:'POST', body: JSON.stringify({memberId:id})}); API('/admin/members').then(setMembers); }
  async function emptyCag(id){ await API('/admin/empty_cagnotte', {method:'POST', body: JSON.stringify({memberId:id})}); API('/admin/members').then(setMembers); }
  async function addFAQ(){ await API('/admin/faq', {method:'POST', body: JSON.stringify({question:faqQ, answer:faqA})}); setFaqQ(''); setFaqA(''); }
  async function notify(id){ const t = prompt('Titre'); const c = prompt('Contenu'); if(t && c) await API('/admin/notify', {method:'POST', body: JSON.stringify({memberId:id,title:t,content:c})}); }

  return (
    <div className="admin">
      <button onClick={onClose}>Fermer</button>
      <h2>Administration</h2>
      <div className="members">
        {members.map(m=> (
          <div key={m.id} className="member-card">
            <strong>{m.username}</strong> — valid: {m.validated}
            <div>
              <button onClick={()=>validate(m.id)}>Valider</button>
              <button onClick={()=>emptyCag(m.id)}>Vider cagnotte</button>
              <button onClick={()=>notify(m.id)}>Créer notif</button>
            </div>
          </div>
        ))}
      </div>

      <h3>Ajouter FAQ</h3>
      <input value={faqQ} onChange={e=>setFaqQ(e.target.value)} placeholder="Question" />
      <textarea value={faqA} onChange={e=>setFaqA(e.target.value)} placeholder="Réponse" />
      <button onClick={addFAQ}>Ajouter</button>
    </div>
  )
}
