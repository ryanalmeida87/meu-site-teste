const http = require('http');

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  
  res.write(`
    <!DOCTYPE html>
    <html lang="pt-BR">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Site de Teste de Carga</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
          margin: 0;
          background:  linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }
        .container {
          text-align: center;
          background: white;
          padding:  40px;
          border-radius:  10px;
          box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        }
        h1 { color: #333; }
        p { color: #666; font-size: 18px; }
        .info { background: #f0f0f0; padding: 20px; border-radius: 5px; margin: 20px 0; }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>🚀 Site de Teste de Carga</h1>
        <p>Seu site está funcionando! </p>
        <div class="info">
          <p><strong>Hora:</strong> ${new Date().toLocaleString('pt-BR')}</p>
          <p><strong>IP:</strong> ${req.headers['x-forwarded-for'] || req.socket.remoteAddress}</p>
        </div>
        <p style="font-size: 14px; color: #999;">Pronto para testes com Fastream Web Stress 💪</p>
      </div>
    </body>
    </html>
  `);
  
  res.end();
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`✅ Servidor rodando na porta ${PORT}`);
});