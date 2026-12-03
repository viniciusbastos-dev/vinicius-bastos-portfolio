---
# TODO(Vinícius): confirm the period and the outcome in the right column.
title: YourSelfie
summary: A platform for photographers to deliver and sell albums, with Pix payments going straight to them.
description: YourSelfie, a platform for photographers to sell albums online, with watermarks and Pix paid straight to them. I'm a co-founder and the technical lead.
outcome: Pix straight to the photographer
role: Co-founder and technical lead
period: 2025 to present
url: https://yourselfie.com.br
stack: [Next.js, React, Elysia, MongoDB, Redis, BullMQ, AWS S3, Pagar.me]
order: 3
---

## The product

YourSelfie is a platform for professional and freelance photographers to manage clients and albums. Clients see watermarked photos, pick the ones they want and pay by Pix, and the money goes straight to the photographer's account. No more USB drives or Google Drive links.

## What I did

I co-founded it with a partner and I run the whole technical side.

- Next.js front end with TanStack Query and React Hook Form: the photographer's dashboard, albums and the client checkout.
- Pix checkout through Pagar.me, paying out to the photographer's own account.
- Direct uploads to S3 with presigned URLs, and server-side watermarking with Sharp.
- Elysia back end on MongoDB, with Redis and BullMQ processing images in the background.

## Where it stands

Live at yourselfie.com.br, with a 7-day free trial and monthly and yearly plans.
