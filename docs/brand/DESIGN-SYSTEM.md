# VIRABANA Design System

## Identity

The interface follows the supplied brand-direction reference and preserves the integrated VB monogram and architectural tower concept. Editable SVG assets are in `apps/website/public/brand/`.

Available marks include horizontal, stacked, icon, monochrome, reverse, and favicon SVG files. The website uses real HTML typography alongside vector marks. It does not use generated lettering from the reference image.

## Tokens

| Token | Value | Role |
| --- | --- | --- |
| Deep navy | `#0F172A` | Primary navigation, headings, and dark bands |
| Obsidian | `#202522` | Body text and secondary dark surfaces |
| Limestone | `#F1EEE7` | Warm editorial bands |
| Sandstone | `#B8A58C` | Material reference and secondary accents |
| Copper / oxide | `#A65E42` | Restrained actions and fine rules |
| Border | `#D8D2C7` | Dividers and form boundaries |
| Surface | `#F8F7F3` | Main canvas |

## Type

Persian uses the local system font stack `Estedad`, `Vazirmatn`, and `Tahoma`. Latin uses the system `Inter` and Arial stack. No licensed WOFF2 files were supplied, so the app does not download third-party fonts.

## Components and interaction

Shared components include the header, mobile navigation, footer, CTA band, section headings, breadcrumbs, project and journal cards, empty states, disclosures, gallery dialog, and labeled form fields. Focus indicators are visible. Galleries use the native dialog element and support Escape and arrow keys. Reduced-motion preferences disable smooth scrolling and transitions.

## Imagery

Architectural images are illustrative references and are never attributed to completed VIRABANA work. The demonstration project and journal records carry explicit `isDemo` markers and are noindex. Do not use images as portfolio claims without verification and publication rights.