# Fokus - Aplicativo de Gerenciamento de Produtividade

## Descrição

Fokus é uma aplicação mobile desenvolvida com React Native e Expo Router, focada em ajudar usuários a gerenciar suas tarefas e melhorar sua produtividade através de ferramentas integradas de organização pessoal.

##  Tecnologias Utilizadas

- **React Native** - Framework para desenvolvimento mobile
- **Expo** - Plataforma e ferramentas para React Native
- **Expo Router** - Sistema de navegação baseado em arquivos
- **React Context API** - Gerenciamento de estado global
- **ViaCEP API** - Integração para busca de endereços

##  Funcionalidades Principais

###  Gerenciamento de Tarefas

- Criação e organização de tarefas pessoais
- Marcação de tarefas como concluídas
- Exclusão individual ou em massa de tarefas
- Dashboard com estatísticas de progresso:
  - Total de tarefas
  - Tarefas finalizadas
  - Tarefas em aberto
- Interface com estado vazio para melhor experiência do usuário

###  Buscador de CEP

- Consulta rápida de endereços através do CEP
- Integração com a API ViaCEP
- Exibição detalhada de informações:
  - Logradouro
  - Bairro
  - Cidade e Estado
  - DDD
- Tratamento de erros e validação de entrada
- Interface intuitiva com feedback visual

###  Temporizador Pomodoro

- Implementação da técnica Pomodoro para gestão de tempo
- Três modos de temporizador disponíveis:
  - **Foco**: 25 minutos de concentração
  - **Pausa Curta**: 5 minutos de descanso
  - **Pausa Longa**: 15 minutos de intervalo
- Controles de iniciar e pausar
- Interface visual com indicadores de progresso

##  Instalação

1. Clone o repositório:
```bash
git clone <url-do-repositorio>
cd fokus_v2_manha-main
```

2. Instale as dependências:
```bash
npm install
```

3. Inicie o servidor de desenvolvimento:
```bash
npm start
```

##  Scripts Disponíveis

- `npm start` - Inicia o servidor Expo
- `npm run android` - Executa no Android
- `npm run ios` - Executa no iOS
- `npm run web` - Executa na web
- `npm test` - Executa os testes
- `npm run lint` - Verifica o código com ESLint

##  Como Usar

1. **Tarefas**: Acesse a seção "Minhas Tarefas" para criar e gerenciar suas atividades
2. **CEP**: Use a funcionalidade "Meu CEP" para buscar informações de endereço
3. **Pomodoro**: Acesse o temporizador para gerenciar seus períodos de foco e descanso

##  Estrutura do Projeto

fokus_v2_manha-main/
├── app/              # Rotas e telas da aplicação
├── context/          # Contextos React para estado global
├── src/
│   ├── components/   # Componentes reutilizáveis
│   └── assets/       # Imagens e recursos estáticos
└── package.json      # Dependências do projeto

Desenvolvido por João Pedro Leão
