<img src="img/image.png" alt="Imagem do Projeto" width="400">
<img src="img/image2.png" alt="Imagem do Projeto" width="400">

# 🧭 RouterLab - SPA Navigation Showcase

<div align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E" alt="Vite" />
</div>

<br />

Este projeto é uma demonstração prática de conceitos fundamentais de **Single Page Applications (SPA)** utilizando o ecossistema moderno do React. O foco é apresentar uma navegação fluida, rotas dinâmicas e layouts compartilhados, tudo envelopado em uma interface elegante com suporte a **Dark Mode**.

---

## 🎨 Destaques de Design & UX

O projeto foi desenhado para ser não apenas funcional, mas visualmente agradável e responsivo:

### 1. Interface Adaptativa (Dark Mode)
**Sistema de Temas:** Implementação robusta de troca de temas (Claro/Escuro) utilizando a Context API do React e as classes utilitárias `dark:` do Tailwind CSS. O estado do tema é persistido para garantir a preferência do usuário.

### 2. Layout Inteligente
**Master Page Pattern:** Utilização do componente `<Outlet />` do React Router para manter o Header e Footer fixos enquanto apenas o conteúdo principal é alterado, garantindo performance e consistência visual.

### 3. Feedback Visual
**Transições Suaves:** Efeitos de `fade-in` e transições de cores em todos os elementos interativos para suavizar a navegação.
**Estados Ativos:** Indicação visual clara no menu de navegação para mostrar em qual rota o usuário se encontra.

---

## 🛠️ Tecnologias Utilizadas

O projeto foi construído com uma stack moderna focada em performance e tipagem estática:

- **React.js (via Vite):** Para construção da interface com alta performance e Fast Refresh.
- **TypeScript:** Para garantir segurança de tipos e melhor experiência de desenvolvimento.
- **React Router DOM (v6):** Gerenciamento de rotas, navegação programática e leitura de parâmetros de URL.
- **Tailwind CSS:** Estilização utilitária para design responsivo e implementação rápida de Dark Mode.
- **Context API:** Gerenciamento global do estado do tema.

---

## 🚀 Como Executar

Siga os passos abaixo para rodar o projeto em sua máquina local:

1. **Clone o repositório e entre na pasta:**
   ```bash
   git clone [https://github.com/Alicia-Alexia/multi_page_site](https://github.com/Alicia-Alexia/multi_page_site)
   cd router-lab
2. **Clone o repositório e entre na pasta:**
    ```bash
    npm install
3. **Clone o repositório e entre na pasta:**
    ```bash
    npm run dev
4. **Acesse no navegador:**
  http://localhost:5173

  ## 🧩 Funcionalidades Lógicas


- **Roteamento Declarativo:** Configuração de rotas para páginas Home, Sobre e Contato.
- **Rotas Dinâmicas (/user/:id):** aptura de parâmetros da URL para renderizar perfis de usuários distintos (Ex: /user/10, /user/55).
- **Tratamento de Erros (404):**
Página de "Não Encontrado" personalizada para rotas inexistentes.
- **Lazy Loading:**
Otimização de bundle utilizando React.lazy e Suspense para carregar páginas sob demanda.

## 📂 Estrutura de Arquivos
/ 
  
    src/
      ├── components/ # Componentes reutilizáveis (Header, Footer, Layout)
      ├── contexts/   # Gerenciamento de estado global (ThemeContext)
      ├── pages/      # Componentes de página (Home, About, Contact, User)
      ├── App.tsx     # Configuração principal de Rotas
      └── main.tsx    # Ponto de entrada da aplicação
---

<div align="center"> Desenvolvido com 💙 para fins de estudo e portfólio. </div>