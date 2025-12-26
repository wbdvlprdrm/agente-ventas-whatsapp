const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const { GoogleGenerativeAI } = require("@google/generative-ai");
const fs = require('fs');
require('dotenv').config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

const productos = JSON.parse(fs.readFileSync('./data/products.json', 'utf8'));
const contextoProductos = JSON.stringify(productos);

const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: {
        headless: true,
        executablePath: '/usr/bin/google-chrome', // Intentamos usar el cromo del sistema
        args: [
            '--no-sandbox',
            '--disable-setuid-sandbox',
            '--disable-dev-shm-usage',
            '--disable-accelerated-2d-canvas',
            '--no-first-run',
            '--no-zygote',
            '--disable-gpu'
        ],
        authTimeoutMs: 60000, // Le damos 1 minuto para conectar
    }
});

client.on('qr', (qr) => {
    console.log('--- ESCANEA ESTE QR ---');
    qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
    console.log('✅ ¡CONECTADO!');
});

client.on('message', async (msg) => {
    if (msg.fromMe) return;
    try {
        const prompt = "Eres un vendedor. Catálogo: " + contextoProductos + ". Cliente: " + msg.body;
        const result = await model.generateContent(prompt);
        msg.reply(result.response.text());
    } catch (e) { console.log(e); }
});

client.initialize().catch(err => console.error('Error al iniciar:', err));
