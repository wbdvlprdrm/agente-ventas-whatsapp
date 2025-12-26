# 🤖 Agente de Ventas IA para WhatsApp

Este proyecto es un agente automatizado que utiliza IA para atender clientes en WhatsApp, consultar un catálogo de productos y procesar pedidos automáticamente.

## 🚀 Tecnologías
- **Motor IA:** OpenAI (GPT-4o) / LangChain
- **WhatsApp API:** Evolution API / WhatsApp Cloud API
- **Base de Datos:** Supabase (Vector Store)
- **Backend:** Node.js / Express

## 🛠️ Flujo de Trabajo
1. El cliente inicia chat desde Facebook/Instagram.
2. La IA consulta la base de datos de productos.
3. Al confirmar venta, se dispara un Webhook hacia el equipo de logística.
