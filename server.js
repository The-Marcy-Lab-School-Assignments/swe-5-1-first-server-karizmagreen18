const http = require('node:http');

const server = http.createServer((req, res) => {
  // All request handling goes here
  const {method, url} = req;
  if(method === 'GET' && url === '/') {
    res.writeHead(200, {'content-type' : 'text/plain'});
    res.end('Carmen is the best');
    return
  }
  if (method === 'GET' && url === '/api/joke') {
    res.writeHead(200, {'Content-Type' : 'application/json'});
    const responseBody = JSON.stringify({ setup: 'How do you celebrate the earths birthday', punchline: 'You planet'});
    res.end(responseBody);
  }
  if (method === 'GET' && url === '/api/rollDie') {
       const { path}
    // res.writeHead(200, {'Content-Type' : 'application/json'});
    // const responseBody = JSON.stringify({rolls: [1, 2, 2,  3, 4, 4, 4, 4, 5, 6, 6, 6, 6, 6, 6] });
    // res.end(responseBody);
  }
});

server.listen(8080, () => {
  console.log('Server listening on http://localhost:8080');
});
