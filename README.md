# ava02

# Lista de Tarefas (Protótipo AVA02)

## 1. Ideia e Objetivo
Aplicativo mobile de gerenciamento de tarefas pessoais. Permite que cada usuário crie sua própria conta e mantenha uma lista de tarefas isolada (não compartilhada entre usuários), com prazo, prioridade e busca.

## 2. Funcionalidades
- Cadastro e login de usuários (SignUp/Login).
- Saudação personalizada na lista: “Olá, {Nome}”.
- Lista de tarefas por **usuário** (isoladas por e-mail), persistidas em **AsyncStorage**.
- Criacao de logo.
- CRUD de tarefas:
  - Criar/Editar com **data e hora limite**.
  - Marcar prioridade (flags: **urgente** ou **opcional**).
  - Excluir com gesto de **swipe**.
- Busca por título/descrição.
- Navegação por **React Navigation** (Login → área logada).

## 3. Funcionalidades a serem Implementadas
- Sincronização em nuvem (ex.: Supabase/Firebase) para múltiplos dispositivos.
- Notificações locais antes do prazo.
- Temas claro/escuro.
- Upload de anexos em tarefas.
-  Tarefas organizadas.
## 4. Stack de Tecnologias
- **Frontend:** React Native (Expo)
- **Navegação:** @react-navigation/native e native-stack
- **Estado/Persistência local:** AsyncStorage
- **Estilo/Componentes:** (se usar) react-native-gesture-handler, react-native-modalize
- **Build:** Expo EAS Build (APK)

## 5. Como Executar o Ambiente de Desenvolvimento (Opcional)
```bash
# 1) entrar no app
cd app-lista

# 2) instalar dependências
npm install

# 3) rodar em desenvolvimento
npx expo start

# 4) gerar APK (EAS)
npx eas build -p android --profile preview-apk
