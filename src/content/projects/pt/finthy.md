---
title: Finthy
summary: App de finanças pessoais com missões, XP e uma IA que registra seus gastos por conversa.
description: Finthy, app de finanças pessoais gamificado em que sou cofundador e responsável técnico, com web, app mobile e assistente de IA feito com Claude.
outcome: Web no ar, app em breve
role: Cofundador e responsável técnico
period: 2026 até hoje
url: https://finthy.app
stack: [React, React Native, Expo, Elysia, PostgreSQL, Prisma, Redis, BullMQ, Claude API]
order: 2
---

## O produto

O Finthy é um app de finanças pessoais para quem quer organizar o dinheiro sem planilha. Você conta o gasto em uma frase, como "gastei 32 no mercado", e a Lumo, a assistente de IA do app, registra. Missões diárias, XP e ligas semanais com amigos ajudam a manter o hábito.

## O que eu fiz

Sou cofundador, junto com um sócio, e cuido de toda a parte técnica, em um monorepo com Turborepo e Bun.

- App web em React e app mobile em React Native com Expo, os dois falando com a mesma API, tipada de ponta a ponta pelo Eden.
- Lumo, a assistente que entende o gasto em texto livre, construída com a API do Claude (Haiku) e tools.
- API em Elysia com PostgreSQL e Prisma, e filas com Redis e BullMQ para contas recorrentes e parcelas.

## Onde está

O app web está no ar em meu.finthy.app, com plano gratuito e planos pagos. Os apps de iOS e Android estão a caminho.
