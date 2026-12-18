# Projecte Final PAI 2026-2027: Observatori de Mobilitat i Seguretat Urbana

**Autors:** Isaac Bravo Carmona (NIU: 1794726) i Martí Serra (NIU: 1797883)

Projecte final de Programació d'Aplicacions a Internet (Grau de Gestió de Ciutats Intel·ligents i Sostenibles, UAB). La temàtica és la mobilitat sostenible i la seguretat als espais públics: pacificació del trànsit, consells per als vehicles de mobilitat personal (VMP) i campanyes per reduir els accidents.

## Enllaços del projecte
- **Repositori GitHub:** https://github.com/MartiSerraa/Observatori-de-Mobilitat-i-Seguretat-Urbana
- **Lloc web WordPress.com (Part 3):** https://observatoridemobilitatiseguretaturbana.wordpress.com

## On és cada part

| Part | Carpeta | Fitxers principals |
|------|---------|--------------------|
| 1. Formulari i validacions | `part1_formulari/` | `index.html`, `style.css`, `validacio.js` |
| 2. Anàlisi de dades obertes | `part2_formulari/` | `js/estudiants.js`, `css/estudiants.css` (resolució); `index.html`, `js/script.js`, `css/style.css` (material inicial) |
| 3. Web a WordPress.com | (no és al repositori) | Enllaç de dalt |
| 4. Web des de zero | `part4_web/` | `index.html`, `iniciatives.html`, `campanyes.html`, `contacte.html`, `css/style.css`, `js/main.js`, `img/` |

## Com executar-ho
No cal servidor ni instal·lar res: s'obren els fitxers HTML directament al navegador.

- **Part 1:** obrir `part1_formulari/index.html`.
- **Part 2:** obrir `part2_formulari/index.html`, descarregar el CSV de 2025 d'accidents segons causa del conductor d'Open Data BCN, seleccionar-lo amb el botó «Selecciona el CSV» i fer servir el menú dels exercicis 2.1 a 2.4. El CSV no és al repositori.
- **Part 3:** obrir l'enllaç de WordPress.com de dalt.
- **Part 4:** obrir `part4_web/index.html` i navegar amb el menú.

## Estat del desenvolupament (Lliurament final)

### Què funciona
- **Part 1:** formulari amb validació progressiva i en enviar (nom i cognoms, rang d'edat, codi postal, correu, contrasenya amb confirmació i privacitat), mostrar o ocultar contrasenyes, botó Esborrar i resum final sense contrasenyes. Sense expressions regulars.
- **Part 2:** exercicis 2.1 (total de registres), 2.2 (dia amb més accidents), 2.3 (llista per districte amb el districte desconegut), 2.4 (selector amb `eventListener`) i 2.5 (estils propis). Els resultats es calculen a partir de les dades carregades.
- **Part 3:** web publicada a WordPress.com amb el pla i el tema gratuïts (Skatepark): 4 pàgines (Inici, Iniciatives i VMP, Campanyes, Contacte), 2 categories (Mobilitat sostenible i Seguretat viària), 3 entrades amb imatge i categoria, menú de navegació i formulari de contacte.
- **Part 4:** web de 4 pàgines amb carpetes css/js/img, menú, CSS propi, adaptació a pantalles petites, preguntes freqüents desplegables, filtre de campanyes i formulari de contacte validat.
- **Memòria final:** entregada en PDF amb la comparativa entre les dues webs.

### Què es podria millorar
- Reutilitzar el formulari validat de la Part 1 dins de la web manual.
- Afegir gràfics a la Part 2 i comparar diversos anys.
- Afinar l'aspecte de la web de WordPress.com.

## Origen del codi de partida (Part 2)
Els fitxers inicials (`index.html`, `js/script.js` i `css/style.css`) vénen del repositori del professorat: https://github.com/MarcEsteve/projecte-final-pai. La resolució dels exercicis és a `js/estudiants.js` i `css/estudiants.css`. Les dades són d'Open Data BCN (Guàrdia Urbana de Barcelona, CSV de 2025).

## Eines d'IA
Hem fet servir Claude (Anthropic) per completar la Part 3 a WordPress.com a partir del que ja teníem i tambè ens ha asistit al fer codi. Les tres imatges de les entrades les ha generat la funció d'imatges per IA de WordPress.com (model de Google). Hem revisat el resultat. 
