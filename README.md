# Calculadora de Partidas Rankeadas | Ranked Match Calculator

Projeto desenvolvido como parte do desafio de lógica de programação do bootcamp Santander / DIO.

This project was created as part of the Santander / DIO programming logic challenge.

---

## Descrição | Description

Este projeto implementa uma calculadora de partidas ranqueadas utilizando JavaScript.
O objetivo é calcular o saldo de vitórias de um jogador e determinar seu nível com base na quantidade de vitórias.

This project implements a ranked match calculator using JavaScript.
The goal is to calculate a player's win balance and determine their rank based on the number of victories.

---

## 🧠 Lógica do Algoritmo | Algorithm Logic

- O saldo é calculado a partir da fórmula:  
  **saldo = vitórias - derrotas**
- O nível do jogador é determinado exclusivamente pelo número de vitórias.
- O programa suporta múltiplos jogadores utilizando um laço de repetição.

The win balance is calculated using:  
**balance = wins - losses**  
The player level is determined based only on the number of wins.
Multiple players are processed using a loop.

---

## 🏆 Classificação | Ranking Levels

- ≤ 10 → Ferro
- ≤ 20 → Bronze
- ≤ 50 → Prata
- ≤ 80 → Ouro
- ≤ 90 → Diamante
- ≤ 100 → Lendário
- ≥ 101 → Imortal

---

## Conceitos Utilizados | Concepts Used

- Variáveis e constantes | Variables and constants  
- Operadores | Operators  
- Estruturas condicionais (`if / else`)  
- Laços de repetição (`for`)  
- Funções com parâmetros e retorno  

---

## ▶️ Como Executar | How to Run

Certifique-se de ter o Node.js instalado.  
Make sure Node.js is installed.

No diretório do projeto, execute:  
In the project folder, run:

```bash
$ node index.js

O programa exibirá no terminal o saldo e o nível de cada jogador.  
The program will print each player's balance and rank in the terminal.

---

## 📚 Fonte do Desafio | Challenge Source

Desafio proposto pela Digital Innovation One (DIO) no bootcamp Santander.

Challenge proposed by Digital Innovation One (DIO) as part of the Santander bootcamp.