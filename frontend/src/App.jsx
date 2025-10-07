import React, {useState} from 'react'
import Home from './components/Home'
import Dashboard from './components/Dashboard'
import AdminPanel from './components/AdminPanel'

export default function App(){
  const [user, setUser] = useState(null);
  const [adminOpen, setAdminOpen] = useState(false);

  return (
    <div className="app-root">
      {!user && <Home onLogin={setUser} openAdmin={setAdminOpen} />}
      {user && <Dashboard user={user} onLogout={()=>setUser(null)} />}
      {adminOpen && <AdminPanel onClose={()=>setAdminOpen(false)} />}
    </div>
  )
}
