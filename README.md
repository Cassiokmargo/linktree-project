# 🔗 Dev LinkTree

Uma aplicação moderna de LinkTree desenvolvida com React e TypeScript, permitindo criar e gerenciar uma página personalizada com todos os seus links importantes em um só lugar.

## 📋 Sobre o Projeto

O Dev LinkTree é uma plataforma onde você pode criar uma página personalizada com todos os seus links importantes, redes sociais e projetos. A aplicação oferece uma interface administrativa para gerenciar seus links e redes sociais, com autenticação segura através do Firebase.

## ✨ Funcionalidades

- 🏠 **Página Home Personalizada**: Exibe todos os seus links de forma organizada e visualmente atraente
- 🔐 **Autenticação**: Sistema de login seguro com Firebase Authentication
- 📝 **Gerenciamento de Links**: Adicione, visualize e exclua links com cores personalizadas
- 🎨 **Customização Visual**: Personalize a cor de fundo e texto de cada link
- 📱 **Redes Sociais**: Configure links para Instagram, LinkedIn e GitHub
- 🔄 **Atualização em Tempo Real**: Alterações refletidas instantaneamente na página principal
- 📱 **Responsivo**: Design totalmente responsivo para desktop e mobile
- 🎯 **Preview em Tempo Real**: Visualize como seus links ficarão antes de salvar

## 🛠️ Tecnologias Utilizadas

- **React 19.1.1** - Biblioteca JavaScript para construção de interfaces
- **TypeScript 5.9.3** - Superset do JavaScript com tipagem estática
- **Vite 7.1.7** - Build tool moderna e rápida
- **Firebase 12.5.0** - Backend como serviço (Authentication + Firestore)
- **React Router DOM 7.9.5** - Roteamento para aplicações React
- **Tailwind CSS 4.1.16** - Framework CSS utilitário
- **React Icons 5.5.0** - Biblioteca de ícones
- **React Toastify 11.0.5** - Notificações toast elegantes

## 📦 Pré-requisitos

Antes de começar, você precisa ter instalado em sua máquina:

- [Node.js](https://nodejs.org/) (versão 18 ou superior)
- [npm](https://www.npmjs.com/) ou [yarn](https://yarnpkg.com/)
- Conta no [Firebase](https://firebase.google.com/)

## 🚀 Instalação

1. Clone o repositório:

```bash
git clone https://github.com/seu-usuario/dev-linktree.git
```

2. Entre na pasta do projeto:

```bash
cd dev-linktree
```

3. Instale as dependências:

```bash
npm install
```

## ⚙️ Configuração do Firebase

1. Acesse o [Console do Firebase](https://console.firebase.google.com/)
2. Crie um novo projeto ou use um existente
3. Ative os seguintes serviços:
   - **Authentication**: Habilite o método de login por Email/Password
   - **Firestore Database**: Crie um banco de dados em modo de produção ou teste
4. Copie as credenciais do Firebase (configuração do projeto)
5. No arquivo `src/services/firebaseConnection.ts`, substitua o objeto `firebaseConfig` com suas credenciais:

```typescript
const firebaseConfig = {
  apiKey: "SUA_API_KEY",
  authDomain: "SEU_AUTH_DOMAIN",
  projectId: "SEU_PROJECT_ID",
  storageBucket: "SEU_STORAGE_BUCKET",
  messagingSenderId: "SEU_MESSAGING_SENDER_ID",
  appId: "SEU_APP_ID",
  measurementId: "SEU_MEASUREMENT_ID",
};
```

### Estrutura do Firestore

O projeto utiliza duas coleções no Firestore:

1. **Coleção `links`**: Armazena os links personalizados

   - Estrutura do documento:
     ```json
     {
       "name": "Nome do Link",
       "url": "https://exemplo.com",
       "bg": "#121212",
       "color": "#F1F1F1",
       "created": Timestamp
     }
     ```

2. **Coleção `social`**: Armazena os links das redes sociais
   - Documento ID: `link`
   - Estrutura:
     ```json
     {
       "instagram": "https://instagram.com/seu-perfil",
       "linkedin": "https://linkedin.com/in/seu-perfil",
       "github": "https://github.com/seu-perfil"
     }
     ```

## 🎮 Como Usar

### Desenvolvimento

Execute o servidor de desenvolvimento:

```bash
npm run dev
```

A aplicação estará disponível em `http://localhost:5173`

### Build para Produção

Para criar uma build de produção:

```bash
npm run build
```

Os arquivos otimizados estarão na pasta `dist/`

### Preview da Build

Para visualizar a build de produção localmente:

```bash
npm run preview
```

### Linting

Para verificar o código com ESLint:

```bash
npm run lint
```

## 📁 Estrutura do Projeto

```
dev-linktree/
├── public/              # Arquivos públicos estáticos
├── src/
│   ├── components/      # Componentes reutilizáveis
│   │   ├── Header/      # Cabeçalho da aplicação
│   │   ├── Input/       # Componente de input
│   │   └── Social/      # Componente de link social
│   ├── pages/           # Páginas da aplicação
│   │   ├── admin/       # Página de gerenciamento de links
│   │   ├── error/       # Página de erro 404
│   │   ├── home/        # Página principal (pública)
│   │   ├── Login/       # Página de login
│   │   └── networks/    # Página de gerenciamento de redes sociais
│   ├── routes/          # Componentes de roteamento
│   │   └── Private.tsx  # Rota privada com autenticação
│   ├── services/        # Serviços e configurações
│   │   └── firebaseConnection.ts  # Configuração do Firebase
│   ├── App.tsx          # Componente principal
│   ├── routes.tsx       # Configuração de rotas
│   ├── main.tsx         # Ponto de entrada da aplicação
│   └── index.css        # Estilos globais
├── eslint.config.js     # Configuração do ESLint
├── index.html           # HTML principal
├── package.json         # Dependências do projeto
├── tsconfig.json        # Configuração do TypeScript
└── vite.config.ts       # Configuração do Vite
```

## 🔐 Rotas da Aplicação

- `/` - Página inicial pública com todos os links
- `/login` - Página de autenticação
- `/admin` - Painel administrativo (requer autenticação)
- `/admin/social` - Gerenciamento de redes sociais (requer autenticação)
- `*` - Página de erro 404

## 🎨 Funcionalidades Detalhadas

### Página Home (`/`)

- Exibe todos os links cadastrados em ordem cronológica
- Cada link possui cores personalizadas (fundo e texto)
- Links clicáveis que abrem em nova aba
- Exibição de ícones das redes sociais (Instagram, LinkedIn, GitHub) no rodapé
- Design responsivo e moderno

### Painel Administrativo (`/admin`)

- Formulário para adicionar novos links
- Seletor de cores para personalização visual
- Preview em tempo real do link antes de salvar
- Lista de todos os links cadastrados
- Funcionalidade de exclusão de links
- Atualização em tempo real usando Firestore listeners

### Gerenciamento de Redes Sociais (`/admin/social`)

- Configuração de links para Instagram, LinkedIn e GitHub
- Salva automaticamente no Firestore
- Persistência de dados entre sessões

### Autenticação

- Login seguro com email e senha
- Validação de formulários
- Proteção de rotas administrativas
- Persistência de sessão no localStorage
- Redirecionamento automático após login

## 🔧 Scripts Disponíveis

| Script            | Descrição                                |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Inicia o servidor de desenvolvimento     |
| `npm run build`   | Cria uma build de produção               |
| `npm run preview` | Visualiza a build de produção            |
| `npm run lint`    | Executa o ESLint para verificar o código |

## 📝 Notas Importantes

- ⚠️ **Segurança**: As credenciais do Firebase no código são apenas para demonstração. Em produção, use variáveis de ambiente.
- 🔒 **Autenticação**: Certifique-se de configurar as regras de segurança do Firestore adequadamente.
- 🎨 **Cores**: Os links suportam qualquer cor hexadecimal válida.
- 📱 **Responsividade**: A aplicação é totalmente responsiva e funciona bem em dispositivos móveis.

## 🤝 Contribuindo

Contribuições são sempre bem-vindas! Sinta-se à vontade para:

1. Fazer um Fork do projeto
2. Criar uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abrir um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 👨‍💻 Autor

Desenvolvido como parte do curso de React com TypeScript.

---

**Desenvolvido com ❤️ usando React e TypeScript**
