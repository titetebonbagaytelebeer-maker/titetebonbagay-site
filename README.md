# titetebonbagay-site

Site em Next.js 15 + TypeScript + TailwindCSS para o botequim Titete_Bonbagay.

Características:
- App Router (Next 15)
- TypeScript
- Tailwind CSS
- Framer Motion, GSAP e Three.js instalados como dependências
- Componentes para Header, Hero, Services, Gallery, Testimonials, Contact
- Endpoint API para envio de mensagens (usa nodemailer se variáveis SMTP estiverem configuradas)

Como rodar localmente:

1. Instale dependências

   npm install

2. Crie arquivo .env.local com variáveis (opcional para envio de e-mail):

   SMTP_HOST=smtp.exemplo.com
   SMTP_PORT=587
   SMTP_USER=seu_usuario
   SMTP_PASS=sua_senha
   CONTACT_TO=destino@exemplo.com

3. Rodar em dev

   npm run dev

Deploy: recomendo Vercel. Configure as variáveis de ambiente no painel da Vercel para habilitar envio de e-mails.

Nota: Substitua as imagens em /public/images por fotos reais do botequim. Este commit cria placeholders em SVG.
