# Direction Artistique · CHOCOLATÉ

## Archétype visuel
**Éditorial Mode Lumineux × Showroom Architectural Sombre**

Inspiré directement par la composition 3 colonnes ultra-précise de la référence éditoriale (`Matt Chansky.jpeg`) et harmonisé avec les 5 photographies studio (cabine bois de noyer/laiton et showroom gris ardoise à lignes LED).

## Palette de couleurs
- **Fond Éditorial (Hero, Hub Commande, FAQ)** : `#F6F5F2` (Albâtre galerie)
- **Surface Carte Claire** : `#FFFFFF` avec filets fins `#E3E0D8`
- **Encre Principale** : `#0E1114` (Noir anthracite profond, contraste AAA)
- **Encre Secondaire** : `#545A62` (Gris éditorial, contraste AA)
- **Fond Showroom Sombre (Bloc 2-en-1 & Galerie 3D)** : `#0E1216` (Ardoise architecturale)
- **Surface Sombre** : `#161C22` avec filets `rgba(255,255,255,0.10)`
- **Accent Laiton Showroom** : `#C5A059`
- **Accent Produit Face 1 (Vert Émeraude)** : `#076357`
- **Accent Produit Face 2 (Orange Ivoire)** : `#F26419`

## Typographie (`next/font/google`)
- **Titres & Display** : `Oswald` (condensée, géométrique, impact éditorial direct)
- **Corps de texte** : `Plus Jakarta Sans` (moderne, nette sur mobile et desktop)
- **Références & Spécifications** : `JetBrains Mono` (micro-étiquettes techniques précises)

## Chorégraphie & Interactions
- **Retournement 3D Hero** : rotation `rotateY` via `motion/react` (ressort calibré, `backfaceVisibility: hidden`) synchronisée avec les pastilles de couleur et le bouton circulaire `Retourner la veste`.
- **Glisseur Réversible 2-en-1** : rideau interactif glissable à la souris, au doigt et au clavier superposant les deux mannequins en cabine noyer/laiton.
- **Galerie 3D Showroom** : `Swiper` (`EffectCoverflow`) reliée directement au sélecteur de commande.
- **Hub Bento à onglets** : indicateur fluide `layoutId` (`motion/react`), respect strict de `prefers-reduced-motion`.
