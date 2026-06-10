<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Projeto Agrinho 2026 - Flashcard Sustentável</title>
    <style>
        /* ==================== ESTILO E CORES (CSS) ==================== */
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background-color: #eef5ed; /* Cor que lembra a natureza */
            margin: 0;
            padding: 20px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            min-height: 100vh;
        }

        h1 {
            color: #1b4314;
            font-size: 24px;
            text-align: center;
            margin-bottom: 5px;
        }

        .subtitulo {
            color: #555;
            margin-bottom: 30px;
            text-align: center;
            font-size: 14px;
        }

        /* Container do Card que ativa o efeito de perspectiva 3D */
        .card-container {
            width: 320px;
            height: 240px;
            perspective: 1000px;
            margin-bottom: 20px;
        }

        /* O Flashcard em si e sua transição de movimento */
        .flashcard {
            width: 100%;
            height: 100%;
            position: relative;
            transform-style: preserve-3d;
            transition: transform 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            cursor: pointer;
            box-shadow: 0 8px 16px rgba(0,0,0,0.15);
            border-radius: 15px;
        }

        /* Quando passa o mouse ou toca na tela, o card gira */
        .card-container:hover .flashcard,
        .card-container:active .flashcard {
            transform: rotateY(180deg);
        }

        /* Configuração comum para a Frente e para o Verso do Card */
        .face-frente, .face-verso {
            position: absolute;
            width: 100%;
            height: 100%;
            backface-visibility: hidden; /* Esconde o lado oposto ao girar */
            border-radius: 15px;
            padding: 25px;
            box-sizing: border-box;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            text-align: center;
        }

        /* ESTILO DA FRENTE (Pergunta) */
        .face-frente {
            background-color: #2e7d32; /* Verde Agro */
            color: white;
            border: 3px solid #1b4314;
        }

        .face-frente h2 {
            font-size: 14px;
            text-transform: uppercase;
            letter-spacing: 1px;
            margin: 0 0 10px 0;
            color: #a5d6a7;
        }

        .face-frente p {
            font-size: 16px;
            font-weight: bold;
            line-height: 1.4;
            margin: 0;
        }

        .dica-toque {
            font-size: 11px;
            color: #e8f5e9;
            margin-top: 15px;
            font-style: italic;
        }

        /* ESTILO DO VERSO (Resposta) */
        .face-verso {
            background-color: #f57c00; /* Laranja Energia */
            color: white;
            transform: rotateY(180deg); /* Inicia invertido */
            border: 3px solid #b26a00;
        }

        .face-verso h3 {
            font-size: 15px;
            margin: 0 0 8px 0;
            color: #ffe0b2;
        }

        .face-verso p {
            font-size: 14px;
            line-height: 1.4;
            margin: 0;
        }
    </style>
</head>
<body>

    <h1>Quiz AgroSustentável 2026</h1>
    <p class="subtitulo">Passe o mouse ou toque no card para ver a resposta!</p>

    <div class="card-container">
        <div class="flashcard">
           
            <div class="face-frente">
                <h2>Pergunta 01</h2>
                <p>Como a nossa cidade pequena pode economizar água na irrigação das lavouras sem perder a produção?</p>
                <span class="dica-toque">✨ Vire para descobrir</span>
            </div>
           
            <div class="face-verso">
                <h3>💡 Solução Sustentável</h3>
                <p>Usando irrigação por gotejamento! Ela joga a água direto na raiz da planta, evitando o desperdício por evaporação no calor do nosso interior.</p>
            </div>

        </div>
    </div>

</body>
</html>

Postada por CRISTIANO VILACA DO NASCIMENTO
CRISTIANO VILACA DO NASCIMENTO
Criado em: 27 de mai.27 de mai.
💻 O Código Fonte Unificado (index.html)
Instrua os alunos a criarem apenas um arquivo chamado index.html. Eles devem apagar tudo o que estiver nele e colar o bloco abaixo. O CSS (design) já está embutido para facilitar.
<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Projeto Agrinho 2026 - Flashcard Sustentável</title>
    <style>
        /* ==================== ESTILO E CORES (CSS) ==================== */
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background-color: #eef5ed; /* Cor que lembra a natureza */
            margin: 0;
            padding: 20px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            min-height: 100vh;
        }

        h1 {
            color: #1b4314;
            font-size: 24px;
            text-align: center;
            margin-bottom: 5px;
        }

        .subtitulo {
            color: #555;
            margin-bottom: 30px;
            text-align: center;
            font-size: 14px;
        }

        /* Container do Card que ativa o efeito de perspectiva 3D */
        .card-container {
            width: 320px;
            height: 240px;
            perspective: 1000px;
            margin-bottom: 20px;
        }

        /* O Flashcard em si e sua transição de movimento */
        .flashcard {
            width: 100%;
            height: 100%;
            position: relative;
            transform-style: preserve-3d;
            transition: transform 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            cursor: pointer;
            box-shadow: 0 8px 16px rgba(0,0,0,0.15);
            border-radius: 15px;
        }

        /* Quando passa o mouse ou toca na tela, o card gira */
        .card-container:hover .flashcard,
        .card-container:active .flashcard {
            transform: rotateY(180deg);
        }

        /* Configuração comum para a Frente e para o Verso do Card */
        .face-frente, .face-verso {
            position: absolute;
            width: 100%;
            height: 100%;
            backface-visibility: hidden; /* Esconde o lado oposto ao girar */
            border-radius: 15px;
            padding: 25px;
            box-sizing: border-box;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            text-align: center;
        }

        /* ESTILO DA FRENTE (Pergunta) */
        .face-frente {
            background-color: #2e7d32; /* Verde Agro */
            color: white;
            border: 3px solid #1b4314;
        }

        .face-frente h2 {
            font-size: 14px;
            text-transform: uppercase;
            letter-spacing: 1px;
            margin: 0 0 10px 0;
            color: #a5d6a7;
        }

        .face-frente p {
            font-size: 16px;
            font-weight: bold;
            line-height: 1.4;
            margin: 0;
        }

        .dica-toque {
            font-size: 11px;
            color: #e8f5e9;
            margin-top: 15px;
            font-style: italic;
        }

        /* ESTILO DO VERSO (Resposta) */
        .face-verso {
            background-color: #f57c00; /* Laranja Energia */
            color: white;
            transform: rotateY(180deg); /* Inicia invertido */
            border: 3px solid #b26a00;
        }

        .face-verso h3 {
            font-size: 15px;
            margin: 0 0 8px 0;
            color: #ffe0b2;
        }

        .face-verso p {
            font-size: 14px;
            line-height: 1.4;
            margin: 0;
        }
    </style>
</head>
<body>

    <h1>Quiz AgroSustentável 2026</h1>
    <p class="subtitulo">Passe o mouse ou toque no card para ver a resposta!</p>

    <div class="card-container">
        <div class="flashcard">
           
            <div class="face-frente">
                <h2>Pergunta 01</h2>
                <p>Como a nossa cidade pequena pode economizar água na irrigação das lavouras sem perder a produção?</p>
                <span class="dica-toque">✨ Vire para descobrir</span>
            </div>
           
            <div class="face-verso">
                <h3>💡 Solução Sustentável</h3>
                <p>Usando irrigação por gotejamento! Ela joga a água direto na raiz da planta, evitando o desperdício por evaporação no calor do nosso interior.</p>
            </div>

        </div>
    </div>

</body>
</html>