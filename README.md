# Polyduck Tech – Unternehmensseite

Statische Single-File-Website (`index.html`), gehostet über GitHub Pages.

## Veröffentlichen

1. Repository auf GitHub öffnen → **Settings** → **Pages**
2. Unter *Build and deployment*: Source = **Deploy from a branch**, Branch = **main**, Ordner = **/ (root)**
3. Speichern. Nach ca. 1 Minute ist die Seite unter `https://<benutzername>.github.io/<repo-name>/` erreichbar.

## Vor dem Livegang erledigen

- [ ] Impressum in `index.html` (Funktion `openLegalModal`) mit echten Daten füllen (Pflicht nach § 5 DDG)
- [ ] Datenschutzerklärung vervollständigen (Hosting über GitHub Pages, Tailwind-CDN, Kontakt per E-Mail)
- [ ] `CONTACT_EMAIL` in `index.html` auf eine real existierende Adresse setzen
- [ ] Checkout für den Starter Vault an Stripe/LemonSqueezy anbinden (aktuell Vorbestellung per E-Mail)
- [ ] Optional: Tailwind lokal bauen und Schriften (Inter, JetBrains Mono) selbst hosten statt CDN

## Eigene Domain (später)

Datei `CNAME` mit der Domain (z. B. `polyduck-tech.de`) anlegen und beim Domain-Anbieter einen CNAME-Eintrag auf `<benutzername>.github.io` setzen.
