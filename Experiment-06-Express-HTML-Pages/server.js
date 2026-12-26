import express from 'express';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const PORT = 3002;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.get(['/', '/:page'], async (req, res) => {
    const page = req.params.page || 'index';
    const allowedPages = ['index', 'about', 'contact'];

    if (!allowedPages.includes(page)) {
        return res.status(404).send('Page not found');
    }

    try {
        const filePath = path.join(__dirname, 'public', `${page}.html`);
        const content = await fs.readFile(filePath, 'utf-8');
        res.type('html').send(content);
    } catch (error) {
        res.status(500).send('Internal Server Error');
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});