---
title: Finthy
summary: A personal finance app with missions, XP and an AI that logs your spending from a chat.
description: Finthy, a gamified personal finance app I co-founded and lead technically, with web, mobile and an AI assistant built on Claude.
outcome: Live on web, mobile soon
role: Co-founder and technical lead
period: 2026 to present
url: https://finthy.app
stack: [React, React Native, Expo, Elysia, PostgreSQL, Prisma, Redis, BullMQ, Claude API]
order: 2
---

## The product

Finthy is a personal finance app for people who want to organize their money without a spreadsheet. You describe a purchase in one sentence, like "spent 32 at the grocery store", and Lumo, the app's AI assistant, logs it. Daily missions, XP and weekly leagues with friends keep the habit going.

## What I did

I co-founded it with a partner and I run the whole technical side, in a Turborepo and Bun monorepo.

- React web app and React Native app with Expo, both talking to the same API, typed end to end with Eden.
- Lumo, the assistant that understands free-text spending, built on the Claude API (Haiku) with tools.
- Elysia API on PostgreSQL and Prisma, with Redis and BullMQ queues for recurring bills and installments.

## Where it stands

The web app is live at meu.finthy.app with a free plan and paid plans. The iOS and Android apps are on the way.
