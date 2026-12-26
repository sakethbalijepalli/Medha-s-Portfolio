# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Inferred from the site: event organisers and festival curators deciding whether to book Medha; audience members looking for a show; press. Many arrive on a phone from Instagram.

## Product Purpose
Medha Srigiri's public site. It should let someone see her dance, find the next show and get in touch to book her.

## Positioning
A Kuchipudi soloist of the Vempati style who performs in the U.S. and India.

## Capabilities and Constraints
- Contact form sends live email through EmailJS with reCAPTCHA v2. Newsletter posts to /api/subscribe (Mailchimp).
- /tracker is a private, email-gated tool on the same deployment. Its look and behaviour stay untouched.
- Pushes to main deploy to medhasrigiri.com.

## Evidence on Hand
- Photos in public/images. Yamini Dalal's photos carry a photographer credit.
- Tour facts: https://her-stories-tour.pages.dev/
- Press quotes must match the linked article word for word (data/press.ts).
- Not explained anywhere yet: the productions MANH and Medai. Do not invent descriptions.

## Product Principles
- The dancer is never covered by text or controls.
- Never state a review, date or credit without a source.
- A visitor reaches video, dates and booking within one step.

## Accessibility & Inclusion
WCAG 2.1 AA: keyboard access, 4.5:1 text contrast, reduced motion respected.
