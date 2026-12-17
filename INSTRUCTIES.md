# BBQ Voetbal Seizoensspel - update 0.3.0

## Wat verandert?
- De app controleert of de tien deelnemers via Appwrite TablesDB kunnen worden gelezen.
- De status staat boven het klassement. Bij fouten blijft de Excel-momentopname beschikbaar.
- De ranglijst, punten, voorspellingen, navigatie en vormgeving blijven ongewijzigd.
- Geen database- of serverwijzigingen nodig. Er wordt niets naar Appwrite geschreven.

## Bijwerken in GitHub
1. Download en pak `bbq-voetbal-update-0.3.0.zip` uit.
2. Open je repository en kies **Add file > Upload files**.
3. Upload alle zeven bestanden uit de ZIP naar de hoofdmap. Bestaande bestanden met dezelfde naam vervangen.
4. Kies **Commit changes**. Upload geen wachtwoorden, API-sleutels of tokens.
5. Open je website en ververs. Bij een geïnstalleerde PWA: sluit en open opnieuw; indien nodig Safari opnieuw laden.

## Zelf testen
1. Op de website moet **Versie 0.3** staan.
2. Boven het klassement verschijnt na maximaal circa 10 seconden een verbindingsstatus.
3. Bij succes: **Appwrite verbonden · 10 deelnemers gecontroleerd**.
4. Bij fout: er verschijnt een reden en de ranking blijft zichtbaar.
5. Controleer Jarno Vis (350), Richard Kouwenhoven (342), en het profiel met voorspellingen.
6. Test ook op je geïnstalleerde iPhone-app. Stuur screenshot van status en eventuele foutmelding.

## Teststatus
- Uit broncode nagegaan: request is alleen GET; geen API-sleutel; foutpad behoudt bestaande rendering.
- Nog NIET getest op echte Appwrite-server, GitHub Pages of iPhone.
- Voor/na: in 0.2 is geen Appwrite-status aanwezig; in 0.3 wordt die toegevoegd.

## Terugdraaien
Herstel de vorige GitHub-commit of upload de eerdere 0.2-bestanden opnieuw. De database is niet veranderd.

## Openstaand
- Actuele scores/voorspellingen in Appwrite opslaan en veilig ophalen.
- Gratis voetbaldata, automatische updates, handmatige correcties, beveiligd beheer.
- PWA-, toegankelijkheids- en schermbreedtetests op echte toestellen.
