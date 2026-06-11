import http from 'node:http';

const PORT = 3000;

let templates = [
  {
    id: 'tpl-001',
    templateName: 'Welcome Email',
    createdBy: 'admin',
    createdDate: '2025-01-15T10:00:00.000Z',
    updatedBy: 'admin',
    updatedDate: '2025-02-01T14:30:00.000Z',
    template: { subject: 'Welcome!', body: 'Hello {{name}}, welcome aboard.' },
  },
  {
    id: 'tpl-002',
    templateName: 'Password Reset',
    createdBy: 'system',
    createdDate: '2025-03-10T08:00:00.000Z',
    updatedBy: 'admin',
    updatedDate: '2025-03-10T08:00:00.000Z',
    template: { subject: 'Reset Password', body: 'Click here to reset: {{link}}' },
  },
];

function sendJson(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data));
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
    });
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (error) {
        reject(error);
      }
    });
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const url = new URL(req.url ?? '/', `http://localhost:${PORT}`);
  const path = url.pathname;

  try {
    if (req.method === 'GET' && path === '/templates') {
      sendJson(res, 200, templates);
      return;
    }

    const match = path.match(/^\/templates\/([^/]+)$/);

    if (req.method === 'GET' && match) {
      const template = templates.find((item) => item.id === match[1]);
      if (!template) {
        sendJson(res, 404, { message: 'Template not found.' });
        return;
      }
      sendJson(res, 200, template);
      return;
    }

    if (req.method === 'POST' && path === '/templates') {
      const body = await parseBody(req);
      const now = new Date().toISOString();
      const newTemplate = {
        id: `tpl-${String(templates.length + 1).padStart(3, '0')}`,
        templateName: body.templateName ?? 'Untitled',
        createdBy: 'user',
        createdDate: now,
        updatedBy: 'user',
        updatedDate: now,
        template: body.template ?? null,
      };
      templates.push(newTemplate);
      sendJson(res, 201, newTemplate);
      return;
    }

    if (req.method === 'PUT' && match) {
      const index = templates.findIndex((item) => item.id === match[1]);
      if (index === -1) {
        sendJson(res, 404, { message: 'Template not found.' });
        return;
      }
      const body = await parseBody(req);
      const now = new Date().toISOString();
      templates[index] = {
        ...templates[index],
        template: body.template ?? templates[index].template,
        updatedBy: 'user',
        updatedDate: now,
      };
      sendJson(res, 200, templates[index]);
      return;
    }

    if (req.method === 'DELETE' && match) {
      const index = templates.findIndex((item) => item.id === match[1]);
      if (index === -1) {
        sendJson(res, 404, { message: 'Template not found.' });
        return;
      }
      templates.splice(index, 1);
      res.writeHead(204);
      res.end();
      return;
    }

    sendJson(res, 404, { message: 'Not found.' });
  } catch {
    sendJson(res, 400, { message: 'Invalid request.' });
  }
});

server.listen(PORT, () => {
  console.log(`Mock API running at http://localhost:${PORT}`);
});
