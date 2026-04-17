# Stadtszene

Responsive Event-Webseite mit erstem echtem Backend-Slice fuer Muenster. Nutzer koennen sich registrieren, einloggen und eigene Events eintragen. Die bisherigen Demo-Events werden jetzt durch reale, oeffentlich gefundene Startdaten aus Muenster ersetzt.

## Funktionen

- Filter nach Stadt, Zeitfenster und Art des Events
- Suchfeld fur Titel, Ort, Kategorie und Beschreibung
- Gruppierung nach `Heute`, `Morgen`, `Uebermorgen` und weiteren Tagen
- Standortbutton, der die naechste hinterlegte Stadt auswaehlt
- Registrierung, Login und Event-Erstellung ueber `localStorage`
- Mobilfreundliches Layout fuer Desktop, Tablet und Handy
- API fuer Login, Session-Pruefung und Event-Erstellung
- Reale Seed-Daten fuer Muenster inklusive Quellen-Links
- Backend-Tests fuer Auth, Event-API und Seed-Daten

## Lokal starten

## Lokal starten

```bash
npm run serve
```

Danach im Browser `http://127.0.0.1:4173` aufrufen.

## Tests ausfuehren

```bash
npm test
```

## Standalone-Datei aktualisieren

Wenn `app.js` oder `styles.css` geaendert wurden und die eingebettete `index.html` wieder synchron sein soll:

```bash
npm run sync:inline
```

## Hinweis

Die neue Login-Logik laeuft ueber das lokale Backend und speichert Nutzer in `backend/data/store.json`. Fuer den naechsten Schritt koennen wir Passwoerter, Rollen, Moderation und ein echtes Datenbank-Setup weiter professionalisieren.
