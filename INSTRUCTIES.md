# BBQ Voetbal - update 0.2.0

## Wat is nieuw
- Het echte klassement van 10 deelnemers, puntenverdeling en alle voorspellingen.
- Momentopname uit de aangeleverde Excel; competitiestanden volgens het bestand bijgewerkt op 14 december 2026. Geen live-update.
- Bestaande navigatie, vormgeving en PWA-basis behouden. Geen Appwrite- of serverwijziging.

## Bijwerken
1. Pak de update-ZIP uit op je computer.
2. Open GitHub > je repository > **Add file** > **Upload files**.
3. Upload alle 7 bestanden uit de ZIP, in de hoofdmap. Bestaande bestanden met dezelfde naam worden vervangen.
4. Kies **Commit changes**. Upload geen sleutels of configuratiebestanden.
5. Open de website na publicatie en ververs de pagina.

## Zelf testen
- Controleer of Jarno Vis en Mick Weijman elk 350 punten hebben; Dennis van Lijnen Noomen 305.
- Selecteer **Deelnemers**, kies Richard Kouwenhoven: 342 punten, voorspelde top 5 PSV > Ajax > Feyenoord > AZ > FC Twente.
- Tik op een naam in het klassement: het juiste profiel moet openen.
- Test op telefoon en desktop of niets buiten het scherm valt.
- Controleer dat het nog steeds een momentopname is en niet automatisch bijwerkt.

## Getest en niet getest
- Programmatiche controle: 10 deelnemers, 10 rankingregels, alle subtotaalsommen gelijk aan de totalen.
- Niet getest: echte browser, GitHub Pages na upload, echte iPhone/Android, PWA-installatie, Appwrite.

## Terugdraaien
- Herstel de vorige GitHub-commit of upload de eerdere 0.1.0-bestanden opnieuw.

## Openstaand
- Actuele voetbalgegevens, automatische updates, handmatige correcties, Appwrite en afgeschermd beheer.
- Volledige PWA- en toegankelijkheidstests op echte apparaten.
