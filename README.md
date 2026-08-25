# Study Clicker

Idle-spill med tilhørende adminpanel. Obligatorisk innlevering i DATA1700 
Webprogrammering ved OsloMet, bygget videre på et utlevert Spring Boot-skjelett.

## Funksjonalitet

- Klikkespill der spilleren tjener XP, kjøper oppgraderinger og autoklikkere
- Prisene stiger eksponentielt etter antall kjøpte enheter
- Hovedfiguren endrer seg etter hvor mye XP som genereres per sekund
- Adminpanel med full CRUD for oppgraderinger og autoklikkere
- Responsivt oppsett

## Teknologi

**Backend:** Java, Spring Boot, JdbcTemplate, PostgreSQL  
**Frontend:** Vanilla JavaScript, Bootstrap

## Kjøre prosjektet

1. Opprett en PostgreSQL-database og kjør `seed.sql` for tabeller og testdata
2. Sett tilkoblingsdetaljer i `src/main/resources/application.properties`
3. Start applikasjonen med `./mvnw spring-boot:run`
4. Åpne `http://localhost:8080` — adminpanelet ligger på `/admin`

## Egen kode

Skjelettet ga prosjektstruktur og databaseskjema. Repository-laget, 
REST-endepunktene og hele adminpanelet er skrevet av meg.