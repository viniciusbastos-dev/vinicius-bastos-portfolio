---
# TODO(Vinícius): confirmar o período e o resultado da coluna da direita.
title: YourSelfie
summary: Plataforma para fotógrafos entregarem e venderem álbuns, com o Pix caindo direto na conta deles.
description: YourSelfie, plataforma para fotógrafos venderem álbuns online, com marca d'água e Pix direto na conta deles. Sou cofundador e responsável técnico.
outcome: Pix direto ao fotógrafo
role: Cofundador e responsável técnico
period: 2025 até hoje
url: https://yourselfie.com.br
stack: [Next.js, React, Elysia, MongoDB, Redis, BullMQ, AWS S3, Pagar.me]
order: 3
---

## O produto

O YourSelfie é uma plataforma para fotógrafos profissionais e freelancers gerenciarem clientes e álbuns. O cliente vê as fotos com marca d'água, escolhe o que quer comprar e paga por Pix, e o dinheiro cai direto na conta do fotógrafo. Acabam o pen drive e o link de Google Drive.

## O que eu fiz

Sou cofundador, junto com um sócio, e cuido de toda a parte técnica.

- Front-end em Next.js com TanStack Query e React Hook Form: painel do fotógrafo, álbuns e checkout do cliente.
- Checkout com Pix pela Pagar.me, repassando o pagamento para a conta do fotógrafo.
- Upload direto para o S3 com URLs pré-assinadas e marca d'água aplicada no servidor com Sharp.
- Back-end em Elysia com MongoDB, e Redis com BullMQ para processar as imagens em segundo plano.

## Onde está

No ar em yourselfie.com.br, com 7 dias grátis e planos mensal e anual.
