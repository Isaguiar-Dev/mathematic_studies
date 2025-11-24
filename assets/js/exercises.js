function checkAnswer(exerciseId, userAnswer) {
    const exercise = document.getElementById(exerciseId);
    const feedback = exercise.querySelector('.feedback');
    const buttons = exercise.querySelectorAll('.options button');

    let correctAnswer;
    let explanation = '';

    // Define as respostas corretas e as explicações para cada exercício
    switch (exerciseId) {
        case 'ex1':
            correctAnswer = '5/7';
            explanation = 'Quando os denominadores são iguais (7), somamos os numeradores: 2 + 3 = 5. O resultado é 5/7.';
            break;
        case 'ex2':
            correctAnswer = '7/8';
            explanation = 'Somamos o que Ana comeu: 3/8 + 4/8. Como os denominadores são iguais (8), somamos os numeradores: 3 + 4 = 7. Total: 7/8.';
            break;
        case 'ex3':
            correctAnswer = '5/10';
            explanation = 'Quando os denominadores são iguais (10), subtraímos os numeradores: 9 - 4 = 5. O resultado é 5/10.';
            break;
        case 'ex4':
            correctAnswer = '5/6';
            explanation = 'O MMC entre 2 e 3 é 6. Fração 1: (6÷2)*1 = 3 -> 3/6. Fração 2: (6÷3)*1 = 2 -> 2/6. Soma: 3/6 + 2/6 = 5/6.';
            break;
        case 'ex5':
            correctAnswer = '7/12';
            explanation = 'O MMC entre 4 e 6 é 12. Fração 1: (12÷4)*3 = 9 -> 9/12. Fração 2: (12÷6)*1 = 2 -> 2/12. Subtração: 9/12 - 2/12 = 7/12.';
            break;
        case 'ex6':
            correctAnswer = '10';
            explanation = 'O MMC entre 5 e 10 é 10, pois 10 é múltiplo de 5. Usamos o maior denominador.';
            break;
        case 'ex7':
            correctAnswer = '6/35';
            explanation = 'Na multiplicação, é o de cima vezes o de cima (2*3=6) e o de baixo vezes o de baixo (5*7=35).';
            break;
        case 'ex8':
            correctAnswer = '5/6';
            explanation = 'Mantemos a primeira (1/3) e multiplicamos pelo inverso da segunda (5/2). O cálculo fica 1/3 * 5/2 = 5/6.';
            break;
        case 'ex9':
            correctAnswer = '4/7 * 3/2';
            explanation = 'Para dividir, conservamos a primeira fração e multiplicamos pelo inverso da segunda. O inverso de 2/3 é 3/2.';
            break;
        case 'ex10':
            correctAnswer = '2/3';
            explanation = 'Podemos dividir 8 e 12 por 4 (que é o MDC). 8÷4=2 e 12÷4=3. Resultado: 2/3.';
            break;
        case 'ex11':
            correctAnswer = 'nao';
            explanation = 'Correto! 7 e 13 são números primos. Não há nenhum número além do 1 que divida os dois.';
            break;
        case 'ex12':
            correctAnswer = '10';
            explanation = 'O maior número que divide 20 e 30 ao mesmo tempo é 10. 20÷10=2 e 30÷10=3, resultando em 2/3.';
            break;
        case 'ex13':
            correctAnswer = '4/5';
            explanation = 'Mantemos o denominador 5 e somamos os numeradores: 1 + 3 = 4. Resultado: 4/5.';
            break;
        case 'ex14':
            correctAnswer = '5/9';
            explanation = 'Mantemos o denominador 9 e subtraímos os numeradores: 7 - 2 = 5. Resultado: 5/9.';
            break;
        case 'ex15':
            correctAnswer = '7/12';
            explanation = 'Se você tem 10/12 e tira 3/12, a conta é 10 - 3 = 7. Sobra 7/12.';
            break;
        case 'ex16':
            correctAnswer = '7/15';
            explanation = 'Mantemos o denominador 15 e somamos tudo: 2 + 4 + 1 = 7. Resultado: 7/15.';
            break;
        case 'ex17':
            correctAnswer = '6/20';
            explanation = 'Mantemos o denominador 20 e subtraímos: 11 - 5 = 6. Resultado: 6/20.';
            break;
        case 'ex18':
            correctAnswer = '7/10';
            explanation = 'O total de atletas é 10/10. Se 3/10 desistiram, 10/10 - 3/10 = 7/10 completaram.';
            break;
        case 'ex19':
            correctAnswer = '7/8';
            explanation = 'Mantemos o denominador 8 e somamos: 1 + 2 + 4 = 7. Resultado: 7/8.';
            break;
        case 'ex20':
            correctAnswer = '5/6';
            explanation = 'O MMC de 3 e 6 é 6. A conta vira 4/6 + 1/6 = 5/6.';
            break;
        case 'ex21':
            correctAnswer = '3/8';
            explanation = 'O MMC de 8 e 2 é 8. A conta vira 7/8 - 4/8 = 3/8.';
            break;
        case 'ex22':
            correctAnswer = '3/2';
            explanation = 'O MMC de 1 e 2 é 2. A conta vira 2/2 + 1/2 = 3/2.';
            break;
        case 'ex23':
            correctAnswer = '7/15';
            explanation = 'O MMC de 5 e 3 é 15. A conta vira 12/15 - 5/15 = 7/15.';
            break;
        case 'ex24':
            correctAnswer = '21';
            explanation = '3 e 7 são números primos. O MMC entre eles é a multiplicação de ambos: 3 * 7 = 21.';
            break;
        case 'ex25':
            correctAnswer = '13/12';
            explanation = 'O MMC de 6 e 4 é 12. A conta vira 10/12 + 3/12 = 13/12.';
            break;
        case 'ex26':
            correctAnswer = '3/10';
            explanation = 'O MMC de 10 e 5 é 10. A conta vira 9/10 - 6/10 = 3/10.';
            break;
        case 'ex27':
            correctAnswer = '3/10';
            explanation = 'Cima * Cima = 3*1=3. Baixo * Baixo = 5*2=10. Resultado: 3/10.';
            break;
        case 'ex28':
            correctAnswer = '2/4';
            explanation = 'Mantém 1/4 e multiplica pelo inverso de 1/2, que é 2/1. A conta vira 1/4 * 2/1 = 2/4.';
            break;
        case 'ex29':
            correctAnswer = '4';
            explanation = '1/2 * 8/1 = 8/2. E 8 dividido por 2 é 4. Ele comeu 4 pedaços.';
            break;
        case 'ex30':
            correctAnswer = '15/24';
            explanation = 'Cima * Cima = 5*3=15. Baixo * Baixo = 6*4=24. Resultado: 15/24.';
            break;
        case 'ex31':
            correctAnswer = '2/5';
            explanation = 'Vira 2/3 * 3/5. O resultado é 6/15, que simplificando por 3, vira 2/5.';
            break;
        case 'ex32':
            correctAnswer = 'dividir';
            explanation = 'Correto! Multiplicar por 1/2 é achar a metade de um número, que é o mesmo que dividi-lo por 2.';
            break;
        case 'ex33':
            correctAnswer = '49';
            explanation = 'Vira 7/1 * 7/1, que é 49/1, ou simplesmente 49.';
            break;
        case 'ex34':
            correctAnswer = '3/5';
            explanation = 'Podemos dividir 15 e 25 por 5. 15÷5=3 e 25÷5=5. Resultado: 3/5.';
            break;
        case 'ex35':
            correctAnswer = 'nao';
            explanation = 'Correto! 11 é um número primo e 10 não é múltiplo de 11, então a fração é irredutível.';
            break;
        case 'ex36':
            correctAnswer = '2/3';
            explanation = 'Podemos dividir ambos por 12 (o MDC). 24÷12=2 e 36÷12=3. Resultado: 2/3.';
            break;
        case 'ex37':
            correctAnswer = '1/2';
            explanation = '50/100 é o mesmo que 5/10 (dividindo por 10), que é o mesmo que 1/2 (dividindo por 5).';
            break;
        case 'ex38':
            correctAnswer = '2/3';
            explanation = 'Dividindo o de cima e o de baixo por 9, temos 18÷9=2 e 27÷9=3. Resultado: 2/3.';
            break;
        case 'ex39':
            correctAnswer = '13/15';
            explanation = 'Correto! 13 é primo e 15 não é seu múltiplo. As outras podem ser simplificadas (9/12 por 3 e 10/20 por 10).';
            break;
        case 'ex40':
            correctAnswer = 'todas';
            explanation = 'Exato! 40/60 pode ser simplificado para 4/6 (dividindo por 10) ou para 20/30 (dividindo por 2). E 4/6 e 20/30 simplificam para 2/3.';
            break;
        case 'ex41':
            correctAnswer = '5/10';
            explanation = 'Correto! 5/10 é o mesmo que 1/2, pois 5 é a metade de 10.';
            break;
        case 'ex42':
            correctAnswer = 'qualquer';
            explanation = 'Isso mesmo! Podemos multiplicar por qualquer número (diferente de zero) para achar uma fração equivalente.';
            break;
        case 'ex43':
            correctAnswer = '6';
            explanation = 'Para o 4 virar 8, multiplicamos por 2. Então, temos que fazer o mesmo em cima: 3 * 2 = 6.';
            break;
        case 'ex44':
            correctAnswer = '1/2';
            explanation = 'Se dividirmos 10 e 20 por 10, achamos a fração equivalente e simplificada 1/2.';
            break;
        case 'ex45':
            correctAnswer = 'nao';
            explanation = 'Não são. Pela "prova do X", temos 2*5=10 e 3*4=12. Como os resultados são diferentes, não são equivalentes.';
            break;
        case 'ex46':
            correctAnswer = '4/10';
            explanation = 'Correto. 1/3 é equivalente a 2/6 (x2) e 3/9 (x3), mas não a 4/10.';
            break;
        case 'ex47':
            correctAnswer = 'equivalente';
            explanation = 'Exato! Simplificar é achar a fração equivalente com os menores números possíveis.';
            break;
        case 'ex48':
            correctAnswer = '24';
            explanation = 'Para o 5 virar 20, multiplicamos por 4. Então, embaixo fazemos o mesmo: 6 * 4 = 24.';
            break;
        case 'ex49':
            correctAnswer = '6/14';
            explanation = 'Se multiplicarmos 3 e 7 por 2, obtemos 6/14.';
            break;
        case 'ex50':
            correctAnswer = 'sim';
            explanation = 'Perfeito! A "prova do X" mostra: 1*15 = 15 e 5*3 = 15. Resultados iguais, frações equivalentes!';
            break;
        // Adicione mais casos para outros exercícios aqui
    }

    // Desabilita todos os botões da questão
    buttons.forEach(button => {
        button.disabled = true;
    });

    if (userAnswer === correctAnswer) {
        feedback.innerHTML = '🎉 Correto! ' + explanation;
        feedback.className = 'feedback correct';
    } else {
        feedback.innerHTML = `😕 Errado. A resposta certa é ${correctAnswer}.<br>${explanation}`;
        feedback.className = 'feedback incorrect';
    }
}