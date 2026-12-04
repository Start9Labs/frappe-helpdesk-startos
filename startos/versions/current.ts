import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '16.3.0:0',
  releaseNotes: {
    en_US: `Updated Frappe Helpdesk to 16.3.0.

- New: redesigned help center with a configurable knowledge base footer
- New: agents can set a status that clears itself after a chosen time
- Fix: replying to the welcome ticket no longer fails on a new install
- Fix: customer roles can open the Helpdesk app
- Fix: ticket dropdown fields no longer save typed search text when you click away
- Fix: "Re:" is added to email subjects only on replies that thread on an earlier message
- More of the interface is translated

[Full release notes](https://github.com/frappe/helpdesk/releases/tag/v16.3.0)`,
    es_ES: `Actualizado Frappe Helpdesk a 16.3.0.

- Nuevo: centro de ayuda rediseñado con un pie de página configurable para la base de conocimientos
- Nuevo: los agentes pueden fijar un estado que se borra solo tras el tiempo elegido
- Corrección: responder al ticket de bienvenida ya no falla en una instalación nueva
- Corrección: los roles de cliente pueden abrir la aplicación Helpdesk
- Corrección: los campos desplegables del ticket ya no guardan el texto de búsqueda al hacer clic fuera
- Corrección: "Re:" se añade al asunto solo en las respuestas que continúan un mensaje anterior
- Se traduce más parte de la interfaz

[Notas completas de la versión](https://github.com/frappe/helpdesk/releases/tag/v16.3.0)`,
    de_DE: `Frappe Helpdesk auf 16.3.0 aktualisiert.

- Neu: überarbeitetes Hilfecenter mit konfigurierbarer Fußzeile für die Wissensdatenbank
- Neu: Agenten können einen Status setzen, der sich nach einer gewählten Zeit selbst zurücksetzt
- Behoben: Antworten auf das Willkommensticket schlägt bei einer Neuinstallation nicht mehr fehl
- Behoben: Kundenrollen können die Helpdesk-App öffnen
- Behoben: Auswahlfelder im Ticket speichern beim Wegklicken keinen eingegebenen Suchtext mehr
- Behoben: „Re:“ wird nur noch Antworten vorangestellt, die an eine frühere Nachricht anschließen
- Weitere Teile der Oberfläche sind übersetzt

[Vollständige Versionshinweise](https://github.com/frappe/helpdesk/releases/tag/v16.3.0)`,
    pl_PL: `Zaktualizowano Frappe Helpdesk do 16.3.0.

- Nowość: przeprojektowane centrum pomocy z konfigurowalną stopką bazy wiedzy
- Nowość: agenci mogą ustawić status, który sam się czyści po wybranym czasie
- Poprawka: odpowiedź na zgłoszenie powitalne nie kończy się już błędem w nowej instalacji
- Poprawka: role klientów mogą otwierać aplikację Helpdesk
- Poprawka: pola rozwijane zgłoszenia nie zapisują już wpisanego tekstu wyszukiwania po kliknięciu obok
- Poprawka: „Re:” jest dodawane do tematu tylko w odpowiedziach kontynuujących wcześniejszą wiadomość
- Przetłumaczono większą część interfejsu

[Pełne informacje o wydaniu](https://github.com/frappe/helpdesk/releases/tag/v16.3.0)`,
    fr_FR: `Mise à jour de Frappe Helpdesk vers 16.3.0.

- Nouveau : centre d’aide repensé, avec un pied de page configurable pour la base de connaissances
- Nouveau : les agents peuvent définir un statut qui s’efface de lui-même après une durée choisie
- Correction : répondre au ticket de bienvenue n’échoue plus sur une nouvelle installation
- Correction : les rôles client peuvent ouvrir l’application Helpdesk
- Correction : les listes déroulantes du ticket n’enregistrent plus le texte de recherche saisi lorsqu’on clique ailleurs
- Correction : « Re: » n’est ajouté qu’aux réponses qui s’inscrivent dans un fil existant
- Une plus grande partie de l’interface est traduite

[Notes de version complètes](https://github.com/frappe/helpdesk/releases/tag/v16.3.0)`,
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
