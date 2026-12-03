## Estrutura do projeto

```text
mastermind_entrega/
├── _api_mastermind/
│   ├── .mvn/
│   │   └── wrapper/
│   │       └── maven-wrapper.properties
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   │   └── com/
│   │   │   │       └── mastermind/
│   │   │   │           └── api/
│   │   │   │               ├── config/
│   │   │   │               │   └── CorsConfig.java
│   │   │   │               ├── controller/
│   │   │   │               │   ├── AuthController.java
│   │   │   │               │   └── TarefaController.java
│   │   │   │               ├── exception/
│   │   │   │               │   ├── ApiException.java
│   │   │   │               │   ├── ApiExceptionHandler.java
│   │   │   │               │   └── ErroResponse.java
│   │   │   │               ├── model/
│   │   │   │               │   ├── AuthDtos.java
│   │   │   │               │   ├── Dia.java
│   │   │   │               │   ├── DiaRepository.java
│   │   │   │               │   ├── Dificuldade.java
│   │   │   │               │   ├── PersonagemRepository.java
│   │   │   │               │   ├── Tarefa.java
│   │   │   │               │   ├── TarefaDtos.java
│   │   │   │               │   ├── TarefaRepository.java
│   │   │   │               │   ├── Usuario.java
│   │   │   │               │   └── UsuarioRepository.java
│   │   │   │               ├── service/
│   │   │   │               │   ├── AuthService.java
│   │   │   │               │   ├── GamificacaoService.java
│   │   │   │               │   ├── Senhas.java
│   │   │   │               │   └── TarefaService.java
│   │   │   │               └── ApiApplication.java
│   │   │   └── resources/
│   │   │       ├── application.properties
│   │   │       ├── data.sql
│   │   │       └── schema.sql
│   │   └── test/
│   │       └── java/
│   │           └── com/
│   │               └── mastermind/
│   │                   └── api/
│   │                       └── MastermindControllerTests.java
│   ├── .gitattributes
│   ├── .gitignore
│   ├── mvnw
│   ├── mvnw.cmd
│   └── pom.xml
├── my-app/
│   ├── assets/
│   │   └── images/
│   │       ├── arqueira.png
│   │       ├── cavaleiro.png
│   │       ├── espadachim.png
│   │       ├── guerreira.png
│   │       ├── necromante.png
│   │       ├── slime.png
│   │       └── vampira.png
│   ├── src/
│   │   ├── components/
│   │   │   ├── Button.jsx
│   │   │   ├── Calendar.jsx
│   │   │   ├── ConfirmDialog.jsx
│   │   │   ├── Input.jsx
│   │   │   ├── ProgressBar.jsx
│   │   │   ├── Screen.jsx
│   │   │   ├── TaskCard.jsx
│   │   │   └── TaskList.jsx
│   │   ├── contexts/
│   │   │   ├── AuthContext.jsx
│   │   │   └── TasksContext.jsx
│   │   ├── routes/
│   │   │   ├── BottomRoutes.jsx
│   │   │   ├── index.jsx
│   │   │   └── StackRoutes.jsx
│   │   ├── screens/
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Profile.jsx
│   │   │   ├── Record.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── TaskDetail.jsx
│   │   │   ├── TaskForm.jsx
│   │   │   └── Tasks.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── theme/
│   │   │   └── colors.js
│   │   ├── utils/
│   │   │   ├── characters.js
│   │   │   ├── dates.js
│   │   │   └── useLoad.js
│   │   └── App.jsx
│   ├── tests/
│   │   └── dates.test.mjs
│   ├── .env.example
│   ├── .gitignore
│   ├── app.json
│   ├── index.js
│   ├── LICENSE
│   ├── package-lock.json
│   └── package.json
└── README.md
```

## Integrantes

- Isabel Marçano
- Lucas Alves
- Francisco Guiliano
