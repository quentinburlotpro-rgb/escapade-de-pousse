# L'Escapade de Pousse

Site illustré et interactif sur l'impact du tourisme et de l'avion, guidé par la mascotte Pousse.

SAÉ 3.Crea.03 — Alexandre Brunet, Quentin Burlot · BUT MMI, IUT du Limousin.

## Structure

```
index.html        contenu de la page
css/style.css     styles (base, effet « trait qui tremble », un écran par partie, sections)
js/data.js        données : cartes postales, valise, balance, visages de Pousse
js/main.js        interactions et animations (GSAP 3.12 + ScrollTrigger)
js/nav.js         barre de navigation
assets/           avion, logos, photos
```

## Lancer en local

```bash
python3 -m http.server 8000
```

Puis ouvrir http://localhost:8000.

## Images

Les photos de `assets/photos/` et le logo `assets/logos/rf.png` sont des images temporaires :
remplacer chaque fichier par la vraie image, avec le même nom.
