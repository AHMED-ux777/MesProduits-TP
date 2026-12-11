// Mock de test uniquement : remplace les microservices Spring Boot (8080 et 8081)
const http = require('http');
const b64 = o => Buffer.from(JSON.stringify(o)).toString('base64url');
const users = { admin: ['ADMIN'], user1: ['USER'] }; // mot de passe : 123
let produits = [
  { idProduit: 1, nomProduit: 'PC Asus', prixProduit: 3000.6, dateCreation: '2011-01-14' },
  { idProduit: 2, nomProduit: 'Imprimante Epson', prixProduit: 450, dateCreation: '2010-12-17' },
  { idProduit: 3, nomProduit: 'Tablette Samsung', prixProduit: 900.123, dateCreation: '2020-02-20' }
];
const handler = (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Access-Control-Expose-Headers', 'Authorization');
  const send = (code, data) => { res.statusCode = code; res.end(data ? JSON.stringify(data) : ''); };
  if (req.method === 'OPTIONS') return send(200);
  let body = '';
  req.on('data', d => body += d).on('end', () => {
    const data = body ? JSON.parse(body) : {};
    if (req.url === '/users/login') {
      if (!users[data.username] || data.password !== '123') return send(401);
      const exp = Math.floor(Date.now() / 1000) + 3600;
      res.setHeader('Authorization', `${b64({ alg: 'none' })}.${b64({ sub: data.username, roles: users[data.username], exp })}.mock`);
      return send(200);
    }
    if (!req.headers.authorization) return send(403);
    const id = Number(req.url.split('/')[2]);
    if (req.method === 'GET') return send(200, req.url === '/api/all' ? produits : produits.find(p => p.idProduit === id));
    if (req.method === 'DELETE') { produits = produits.filter(p => p.idProduit !== id); return send(200); }
    data.idProduit = Number(data.idProduit);
    produits = produits.filter(p => p.idProduit !== data.idProduit).concat(data).sort((a, b) => a.idProduit - b.idProduit);
    send(200, data);
  });
};
[8080, 8081].forEach(port => http.createServer(handler).listen(port));
