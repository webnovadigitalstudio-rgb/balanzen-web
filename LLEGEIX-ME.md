# Balanzen · web de proposta (CA/ES)

Web estàtica d'una sola pàgina per a **Balanzen**, la cafeteria d'especialitat, matcha i pilates d'Andrea Garte i Abril Cols a Andorra. Feta el 7/12/2026 com a demo per presentar-los. Porta `noindex` fins que l'aprovin.

## Com treballar-hi

- El contingut és a `src/pagina.html`, amb les dues llengües juntes: `[[català||castellano]]`.
- `python build.py` genera `index.html` (CA) i `es/index.html` (ES). També hi posa les icones (`assets/icons`, Phosphor, MIT) i atura la generació si hi ha cap guió llarg.
- Vista prèvia: servidor `balanzen` del launch.json (port 8204).
- Captures de pàgina sencera: `node _eines/shot.mjs [ca|es] [mobil|escriptori] [clar|fosc] <carpeta>` (fa servir el Playwright de `webs-les-corts/_eines`).
- `_fonts/` són les baixades originals (Instagram i premsa). No es publiquen.

## Què hi ha

Portada, selector «Cafè o matcha?» amb balança, carta en mosaic (obrador, begudes de la casa, sense additius, per emportar), biga «be balanzed» que rodola amb l'scroll (CSS `animation-timeline`), pilates amb una llum diferent per a cada classe, fundadores, locals amb «obert ara», Instagram, preguntes freqüents i peu. Mode clar i fosc segons el sistema. Tipografia Outfit, allotjada al mateix servidor. També hi ha un `llms.txt` per als agents d'IA.

## Fonts de cada dada (res inventat)

| Dada | Font |
|---|---|
| Adreces, lema «Be balanzed», @abrilcols i @andreagarte | Bio d'Instagram @balanzen (7/12/2026) |
| Escaldes obre cada dia a partir de les 8:30, inauguració el 5/12 | Publicacions d'Instagram del 2 i 3/12/2026 |
| Andorra la Vella, cada dia de 8 a 20 h; telèfon +376 651 000 | BestOf.ad i Apple Maps (dades de Google) |
| Obertura l'octubre de 2025, inspiració (pilates i després cafè), obrador propi, sense additius, cafè en llauna, tipus de classes, miralls i llum de colors | La Veu Lliure (27/10/2025 i 9/10/2026), La Ciutat (30/10/2025) |
| Matcha amb diversos sabors, croissant de pistatxo | La Ciutat (30/10/2025) |
| Balan Caramel i Zen Berry | Blog BdeViajes (visita personal) |
| Cita «Més que un local, Balanzen és casa nostra» | Titular de l'entrevista a La Veu Lliure (27/10/2025) |
| 51 mil seguidors | Perfil d'Instagram, 7/12/2026 |

## Pendents (demanar-ho a Balanzen)

1. **Fotos**: totes són de l'Instagram de @balanzen (les 12 publicacions que es veuen sense iniciar sessió), i la de l'obrador és d'una publicació de @andreagarte (vitrina d'Escaldes). Les fotos de premsa del primer esborrany es van treure el 7/12/2026. Falten fotos pròpies del local de l'avinguda Tarragona (façana, terrassa, interior) i d'un matcha servit. Ara aquest local surt amb el cartell del seu Market.
2. **Logo vectorial original**: la «b» i el wordmark són un redibuix (Outfit 700 + 100).
3. **Carta amb preus**, els sabors del matcha i l'origen del cafè (torrador). Ara no surt cap preu.
4. **Pilates**: horaris, preus i sistema de reserva. Ara el botó obre un DM d'Instagram (`ig.me/m/balanzen`).
5. **Hora de tancar d'Escaldes**: només sabem que obre a les 8:30. Per això aquest local no mostra «obert ara».
6. **Confirmar**: el número de l'avinguda Tarragona (113 segons Instagram; La Ciutat deia «118-115, Local 10»), el telèfon i si només accepten efectiu (ho diu BestOf.ad, i no ho hem posat).
7. Domini definitiu: llavors cal afegir `canonical`, `hreflang` amb URL absolutes i treure el `noindex`.
8. `balanzen.es` existeix però està tancat amb contrasenya (`/password`, sembla una botiga Shopify en preparació). Convé preguntar-los què hi tenen pensat.
