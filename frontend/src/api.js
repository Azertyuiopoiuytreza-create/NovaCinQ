const API = (path, opts={}) => fetch(`http://localhost:4000/api${path}`, {
  headers: {'Content-Type':'application/json'},
  ...opts
}).then(r=>r.json());

export default API;
