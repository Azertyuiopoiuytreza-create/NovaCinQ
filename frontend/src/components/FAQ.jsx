import React, {useEffect, useState} from 'react'
import API from '../api'

export default function FAQ(){
  const [faqs,setFaqs] = useState([]);
  useEffect(()=>{ API('/faq').then(setFaqs); }, []);
  return (
    <div className="faq">
      <h3>FAQ</h3>
      {faqs.map(f=> (<div key={f.id}><strong>{f.question}</strong><p>{f.answer}</p></div>))}
    </div>
  )
}
