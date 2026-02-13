# Fasttrack Assignment – Uitwerking
## Backend
In de backend zijn de eerste drie user stories geïmplementeerd, inclusief de bijbehorende business rules:
1.	Als crew member wil ik een overzicht zien van mijn geplande holidays.
2.	Als crew member wil ik een nieuwe, geldige holiday kunnen aanmaken.
3.	Als crew member wil ik een geplande holiday kunnen annuleren.


### Employees
Voor deze opdracht was geen login- of registratiesysteem vereist. Employees worden daarom handmatig via Postman aangemaakt met een JSON object dat een employeeId en naam bevat.


### Holidays
Holidays kunnen eveneens via Postman worden aangemaakt. De backend ondersteunt:
•	Het aanmaken van holidays
•	Het verwijderen van een holiday op basis van een holidayId
•	Het ophalen van alle holidays van een specifieke employee via
```bash
GET /holidays/{employeeId}
```

### Tests
Er zijn tests geschreven voor de EmployeeServiceImpl en HolidayServiceImpl. Door tijdsgebrek zijn er geen tests toegevoegd voor controllers of aanvullende componenten.

## Frontend (Angular)
De frontend maakt het mogelijk om holidays aan te maken, in te zien en te verwijderen. Er is geen loginmechanisme; in plaats daarvan kan de gebruiker een employeeId invullen in een textbox. Dit fungeert als een eenvoudige manier om “in te loggen” voor deze proof of concept.

### Kalenderweergave
- De applicatie gebruikt angular-calendar om een maandkalender te tonen.
- Alle aangemaakte holidays worden als kalender events weergegeven.
- Holidays worden omgezet naar events die per dag zichtbaar zijn.

### Holiday aanmaken
- Via de knop “Add holiday” opent een dialog.
- De gebruiker vult een label, startdatum en einddatum in.
- De dialog stuurt de gegevens terug naar de parent component.
- De parent verwerkt de gegevens en stuurt ze door naar de backend.
- De dialog kan ook worden gesloten zonder een holiday aan te maken.
Holiday verwijderen
- De gebruiker kan een holiday verwijderen door op een event in de kalender te klikken.
- Bij het klikken wordt de bijbehorende holiday direct verwijderd en de kalender ververst.

## Wat ik zou verbeteren met nog 4 uur?
### Backend
- User stories 4 en 5 implementeren
- Controller tests toevoegen
- Overlapping van holidays tussen medewerkers voorkomen
- Automatische generatie van KLM geformatteerde IDs
- Custom exceptions toevoegen
- DTO’s gebruiken voor responses

### Frontend
- Een betere manier om holidays van een gebruiker op te halen (geen textbox)
- Frontend tests toevoegen
- Een aparte dialog voor het verwijderen van holidays
- Mogelijkheid om holidays te bewerken
- Validatie  en foutmeldingen tonen bij ongeldige invoer
- Backend fouten tonen bij het opslaan
- UI verbeteringen