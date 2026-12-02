# Polyduck Tech – Unternehmensseite

Statische Website (`index.html`, `ueber-uns.html`, `style.css`, `site.js`), gehostet über GitHub Pages. Keine externen Skripte, Schriften oder CDNs.

## Veröffentlichen

1. Repository auf GitHub öffnen → **Settings** → **Pages**
2. Unter *Build and deployment*: Source = **Deploy from a branch**, Branch = **main**, Ordner = **/ (root)**
3. Speichern. Nach ca. 1 Minute ist die Seite unter `https://<benutzername>.github.io/<repo-name>/` erreichbar.

## Vor dem Livegang erledigen

- [ ] Impressum in `index.html` (Funktion `openLegalModal`) mit echten Daten füllen (Pflicht nach § 5 DDG)
- [ ] Datenschutzerklärung vervollständigen (Hosting über GitHub Pages, Kontakt per E-Mail)
- [ ] `CONTACT_EMAIL` in `index.html` auf eine real existierende Adresse setzen
- [ ] Checkout für den Starter Vault an Stripe/LemonSqueezy anbinden (aktuell Vorbestellung per E-Mail)
- [ ] Optional: Schriften (Inter, JetBrains Mono) als Dateien im Repo selbst hosten (`@font-face` in `style.css`), sonst greifen Systemschriften

## Eigene Domain (später)

Datei `CNAME` mit der Domain (z. B. `polyduck-tech.de`) anlegen und beim Domain-Anbieter einen CNAME-Eintrag auf `<benutzername>.github.io` setzen.
