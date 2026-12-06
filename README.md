# Programa Trilhas — Ficha de Inscrição

Projeto desenvolvido para o **Desafio 02 do Programa Trilhas 2026**. A aplicação apresenta uma ficha de inscrição responsiva com validações em JavaScript para garantir que os dados sejam preenchidos corretamente antes do envio.

## Preview

<div align="center">
  <img src="./Frontend/src/Assets/Ilustration.png" alt="Ilustração da ficha de inscrição" width="420">
</div>

## Funcionalidades

- Formulário de inscrição com dados pessoais
- Validação de nome completo
- Validação de data de nascimento
- Validação de CPF com cálculo dos dígitos verificadores
- Seleção de sexo
- Validação de e-mail
- Validação de telefone com DDD
- Confirmação obrigatória dos termos e condições
- Mensagens de erro próximas aos campos
- Destaque visual para campos inválidos
- Máscaras automáticas para CPF e telefone
- Botão para limpar todos os campos

## Tecnologias

- HTML5
- CSS3
- JavaScript
- Google Fonts
- Poppins

## Estrutura do projeto

```text
desafio02_trilhas/
├── Frontend/
│   ├── public/
│   │   └── favicon.ico
│   └── src/
│       ├── Assets/
│       │   ├── Ilustration.png
│       │   └── logo-trilhas-inova.png
│       ├── Css/
│       │   └── style.css
│       ├── utils/
│       │   └── main.js
│       └── index.html
└── README.md
```

## Como executar

1. Faça o download ou clone este repositório:

```bash
git clone https://github.com/Mikael-Morais/desafio02_trilhas.git
```

2. Entre na pasta do projeto:

```bash
cd desafio02_trilhas
```

3. Abra o arquivo `Frontend/src/index.html` no navegador.

Também é possível usar a extensão **Live Server** no Visual Studio Code:

1. Abra a pasta do projeto no VS Code.
2. Clique com o botão direito em `Frontend/src/index.html`.
3. Selecione **Open with Live Server**.

## Validações implementadas

| Campo              | Regras                                                                              |
| ------------------ | ----------------------------------------------------------------------------------- |
| Nome               | Deve conter pelo menos três caracteres e apenas letras, espaços, apóstrofo ou hífen |
| Data de nascimento | Deve ser uma data válida que não esteja no futuro                                   |
| CPF                | Deve ter 11 números e dígitos verificadores válidos                                 |
| Sexo               | Uma opção deve ser selecionada                                                      |
| E-mail             | Deve seguir o formato `nome@dominio.com`                                            |
| Telefone           | Deve conter DDD e 10 ou 11 números                                                  |
| Termos             | O participante deve aceitar antes do envio                                          |
