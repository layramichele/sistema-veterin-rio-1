const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });

    if (req.url === '/') {
        res.end(`
            <h1>Clínica Veterinária</h1>
            <p>Bem-vindo à nossa clínica veterinária!</p>
            <p>Oferecemos atendimento de qualidade para cuidar da saúde do seu animal.</p>
        `);

    } else if (req.url === '/veterinarios') {
        res.end(`
            <h1>Médicos Veterinários</h1>
            <ul>
                <li>Dr. João Silva - Clínica Geral</li>
                <li>Dra. Maria Santos - Cirurgia</li>
                <li>Dr. Pedro Oliveira - Dermatologia Veterinária</li>
            </ul>
        `);

    } else if (req.url === '/servicos') {
        res.end(`
            <h1>Serviços Oferecidos</h1>
            <ul>
                <li>Consultas veterinárias</li>
                <li>Vacinação</li>
                <li>Cirurgias</li>
                <li>Exames laboratoriais</li>
                <li>Banho e tosa</li>
            </ul>
        `);

    } else if (req.url === '/horarios') {
        res.end(`
            <h1>Horário de Funcionamento</h1>
            <p>Segunda a sexta: 08:00 às 18:00</p>
            <p>Sábado: 08:00 às 12:00</p>
            <p>Domingo: Fechado</p>
        `);

    } else {
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(`
            <h1>Página não encontrada</h1>
            <p>Desculpe, a página que você tentou acessar não existe.</p>
        `);
    }
});

server.listen(3001, () => {
    console.log('Servidor rodando em http://localhost:3001');
});
```
