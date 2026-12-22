# Link in Bio - Estevam Souza

Uma página moderna de link bio com efeito de vidro líquido (liquid glass), desenvolvida com Next.js, React e Tailwind CSS. Ideal para profissionais que desejam apresentar seus links de forma elegante e profissional.

![Preview](https://img.shields.io/badge/Next.js-16-black?style=flat&logo=next.js)
![React](https://img.shields.io/badge/React-19-blue?style=flat&logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?style=flat&logo=tailwind-css)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat&logo=typescript)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-red?style=flat)

## 🚀 Demonstração

Acesse a aplicação em: **[http://localhost:4889](http://localhost:4889)**

## ✨ Funcionalidades

- **Efeito Liquid Glass**: Background animado com gradientes fluidos e efeito de vidro
- **Animações Suaves**: Transições suaves usando Framer Motion
- **Design Responsivo**: Adaptado para dispositivos móveis (mobile-first) e desktop
- **Tema Claro**: Interface limpa e profissional
- **Performance Otimizada**: Build estático com Next.js
- **Ícones Lucide**: Ícones modernos e consistentes
- **SEO Otimizado**: Meta tags completas paraindexação e busca
- **Open Graph**: Preview profissional ao compartilhar em redes sociais
- **Twitter Cards**: Preview otimizado para Twitter/X
- **PWA (Progressive Web App)**: Instalável como aplicativo nativo
- **Service Worker**: Cache offline e carregamento rápido
- **Manifest JSON**: Configuração completa para PWA

## 🛠️ Tecnologias

| Tecnologia | Versão | Descrição |
|------------|--------|-----------|
| Next.js | 16.0.3 | Framework React com SSR e SSG |
| React | 19.2.0 | Biblioteca de UI |
| TypeScript | 5.x | Tipagem estática |
| Tailwind CSS | 4.1.9 | Framework de CSS |
| Framer Motion | 12.23.24 | Biblioteca de animações |
| Lucide React | 0.454.0 | Biblioteca de ícones |
| Radix UI | 1.x | Componentes UI acessíveis |

## 📋 Pré-requisitos

- Node.js 18.x ou superior
- npm ou yarn

## 🔧 Instalação

```bash
# Clone o repositório
git clone <url-do-repositorio>

# Navegue até o diretório
cd liquid-glass-link-in-bio

# Instale as dependências
npm install
```

## ▶️ Como Executar

### Desenvolvimento

```bash
npm run dev
```

A aplicação estará disponível em `http://localhost:3000`

### Executar em porta específica

```bash
npm run dev -- -p 4889
```

### Produção

```bash
# Build da aplicação
npm run build

# Iniciar servidor de produção
npm start
```

## 📁 Estrutura do Projeto

```
liquid-glass-link-in-bio/
├── app/
│   ├── layout.tsx        # Layout principal
│   └── page.tsx          # Página inicial
├── components/
│   ├── link-bio-page.tsx # Componente principal
│   ├── link-card.tsx     # Card de link
│   ├── profile-section.tsx # Seção de perfil
│   ├── social-footer.tsx # Rodapé com redes sociais
│   ├── theme-provider.tsx # Provider de tema
│   └── ui/              # Componentes Radix UI
├── hooks/                # Custom hooks
├── lib/                  # Utilitários
├── public/               # Arquivos estáticos
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.mjs
```

## 🎨 Personalização

### Alterar Foto de Perfil

Edite o arquivo `components/link-bio-page.tsx`:

```tsx
<ProfileSection
  name="Seu Nome"
  bio="Sua bio"
  imageUrl="URL_DA_SUA_FOTO"
/>
```

### Adicionar/Remover Links

Modifique o array `links` em `components/link-bio-page.tsx`:

```tsx
const links = [
  {
    title: "Seu Título",
    description: "Descrição",
    href: "https://seu-link.com",
    icon: NomeDoIcone,
  },
]
```

### Ícones Disponíveis

Importe os ícones de `lucide-react`:

- `Globe` - Website
- `Linkedin` - LinkedIn
- `Mail` - Email
- `Github` - GitHub
- `Youtube` - YouTube
- `Instagram` - Instagram
- `Twitter` - Twitter/X
- `ShoppingBag` - Loja
- `FileText` - Arquivo/Documento

### Cores do Background

Os gradientes estão definidos em `components/link-bio-page.tsx`. Você pode modificar:

```tsx
// Gradiente principal
<div className="fixed inset-0 z-0 bg-gradient-to-br from-slate-50 via-white to-slate-100" />

// Orbes coloridas (linhas 75-153)
style={{
  background: "radial-gradient(circle, rgba(COR, 0.25) 0%, transparent 70%)",
}}
```

## 🔐 Variáveis de Ambiente

Não é necessário configurar variáveis de ambiente para desenvolvimento local.

## 📱 Links Configurados

- **My Website**: http://estevamsouza.com.br
- **LinkedIn**: https://www.linkedin.com/in/estevam-souza/
- **Email**: contato@estevamsouza.com.br
- **GitHub**: https://github.com/estevam5s

## 🐛 Solução de Problemas

### Porta em uso

Se a porta 3000 estiver em uso:

```bash
# Usar outra porta
npm run dev -- -p 3001
```

### Limpar cache

```bash
rm -rf .next
npm run build
```

### Erro de dependências

```bash
rm -rf node_modules package-lock.json
npm install
```

## 📄 Licença

Este projeto está sob a licença MIT.

## 🤝 Contribuição

1. Fork o projeto
2. Crie sua branch (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -m 'Add nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request

---

Desenvolvido com ❤️ por Estevam Souza

---

## 📞 Contato

- **Email**: contato@estevamsouza.com.br
- **LinkedIn**: https://www.linkedin.com/in/estevam-souza/
- **GitHub**: https://github.com/estevam5s
