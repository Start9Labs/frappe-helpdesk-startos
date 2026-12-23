import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '16.4.0:0',
  releaseNotes: {
    en_US: `Updates Frappe Helpdesk to 16.4.0. [Helpdesk release notes](https://github.com/frappe/helpdesk/releases/tag/v16.4.0)

**Features**

- Delivery failure notices, some other automated messages, and mail from blocked senders now go to **Suspended emails**, where managers can recover messages as tickets or delete them. Managers can also mark a ticket as spam and block its sender, or manage the list under **Settings → Blocked Senders**.
- The reply composer can be popped out into a floating window.

**Fixes**

- Saved replies could read data the agent had no permission to see.
- A team with no agents no longer gets its assignment rule switched back on.
- Attachments on replies keep their own file names.

**Check after updating**

- Saved replies can now use only the ticket's and the agent's own fields. Edit any that call Frappe functions.
- The ticket field \`via_customer_portal\` is replaced by \`source\` (\`Portal\` for checked, \`Email\` for unchecked). Helpdesk updates saved views and conditions where it can. Update any custom assignment rules, SLA conditions, scripts, reports, or webhooks that still use the old field. Helpdesk's **Fieldname changed** notice lists customizations it found.

The new WhatsApp integration is not available on StartOS.

**Frappe framework 16.68.0**

Fixes several security flaws: signed-in users could run crafted database queries through dashboard number cards, record names in list views could be rendered as page markup, some actions could be triggered by plain links, OAuth sign-ins could skip their PKCE check, users uploading same-named files could overwrite each other's uploads, and clients could fake their IP address to dodge login lockouts and rate limits. File uploads are now rate-limited. **Restrict IP** on users now takes IP ranges in CIDR notation (for example \`192.168.1.0/24\`); existing entries are converted where possible, so check them after updating. Before updating, review any restrictions that use the StartOS server's internal address: Helpdesk now uses the client address when StartOS can supply it. Updates the Frappe framework to 16.68.0. [Frappe release notes](https://github.com/frappe/frappe/releases/tag/v16.68.0)

**Updating from a version older than 16.3.0:** If another user signs in with the email address on \`Administrator\`, give \`Administrator\` a separate, working email address. The update can replace the shared address, and sign-in codes sent by email may stop arriving.`,
    es_ES: `Actualiza Frappe Helpdesk a la versión 16.4.0. [Notas de la versión de Helpdesk](https://github.com/frappe/helpdesk/releases/tag/v16.4.0)

**Novedades**

- Los avisos de entrega fallida, algunos otros mensajes automáticos y el correo de remitentes bloqueados aparecen ahora en **Suspended emails**, donde los responsables pueden recuperarlos como tickets o eliminarlos. También pueden marcar un ticket como spam y bloquear a su remitente, o gestionar la lista en **Settings → Blocked Senders**.
- El editor de respuestas puede abrirse en una ventana flotante.

**Correcciones**

- Las respuestas guardadas podían leer datos que el agente no tenía permiso para ver.
- La regla de asignación de un equipo sin agentes ya no se vuelve a activar.
- Los archivos adjuntos de las respuestas conservan su propio nombre.

**Comprueba tras actualizar**

- Las respuestas guardadas ahora solo pueden usar los campos del ticket y del propio agente. Edita las que llamen a funciones de Frappe.
- El campo \`via_customer_portal\` del ticket se sustituye por \`source\` (\`Portal\` si la casilla estaba marcada y \`Email\` si no). Helpdesk actualiza las vistas guardadas y las condiciones cuando es posible. Actualiza las reglas de asignación, las condiciones de nivel de servicio, los scripts, los informes y los webhooks personalizados que todavía usen el campo antiguo. El aviso **Fieldname changed** de Helpdesk indica las personalizaciones detectadas.

La nueva integración con WhatsApp no está disponible en StartOS.

**Framework Frappe 16.68.0**

Corrige varios fallos de seguridad: los usuarios con sesión iniciada podían ejecutar consultas de base de datos manipuladas mediante las tarjetas numéricas del panel, los nombres de registros en las vistas de lista podían interpretarse como código de la página, algunas acciones podían activarse con simples enlaces, los inicios de sesión OAuth podían omitir su comprobación PKCE, usuarios que subían archivos con el mismo nombre podían sobrescribir las subidas de otros y los clientes podían falsear su dirección IP para eludir los bloqueos de inicio de sesión y los límites de peticiones. Las subidas de archivos ahora tienen un límite de frecuencia. **Restrict IP** en los usuarios ahora acepta rangos de IP en notación CIDR (por ejemplo, \`192.168.1.0/24\`); las entradas existentes se convierten cuando es posible, así que revísalas tras actualizar. Antes de actualizar, revisa las restricciones que usen la dirección interna del servidor StartOS: Helpdesk ahora usa la dirección del cliente cuando StartOS puede proporcionarla. Actualiza el framework Frappe a la versión 16.68.0. [Notas de la versión de Frappe](https://github.com/frappe/frappe/releases/tag/v16.68.0)

**Si actualiza desde una versión anterior a la 16.3.0:** Si otro usuario inicia sesión con la dirección de correo de \`Administrator\`, asigna a \`Administrator\` otra dirección que pueda recibir correo. La actualización puede sustituir la dirección compartida, y los códigos de inicio de sesión por correo podrían dejar de llegar.`,
    de_DE: `Aktualisiert Frappe Helpdesk auf 16.4.0. [Helpdesk-Versionshinweise](https://github.com/frappe/helpdesk/releases/tag/v16.4.0)

**Neue Funktionen**

- Benachrichtigungen über fehlgeschlagene Zustellungen, bestimmte andere automatische Nachrichten und E-Mails blockierter Absender landen jetzt unter **Suspended emails**. Manager können sie als Tickets wiederherstellen oder löschen. Manager können außerdem ein Ticket als Spam markieren und dessen Absender blockieren oder die Liste unter **Settings → Blocked Senders** verwalten.
- Der Antworteditor lässt sich in ein schwebendes Fenster auslagern.

**Fehlerbehebungen**

- Gespeicherte Antworten konnten Daten lesen, für die der Agent keine Berechtigung hatte.
- Die Zuweisungsregel eines Teams ohne Agenten wird nicht mehr wieder aktiviert.
- Anhänge in Antworten behalten ihren eigenen Dateinamen.

**Nach dem Update prüfen**

- Gespeicherte Antworten können jetzt nur noch Felder des Tickets und des Agenten selbst verwenden. Bearbeiten Sie alle, die Frappe-Funktionen aufrufen.
- Das Ticketfeld \`via_customer_portal\` wird durch \`source\` ersetzt (\`Portal\` für aktiviert, \`Email\` für deaktiviert). Helpdesk stellt gespeicherte Ansichten und Bedingungen nach Möglichkeit um. Aktualisieren Sie eigene Zuweisungsregeln, Service-Level-Bedingungen, Skripte, Berichte und Webhooks, die noch das alte Feld verwenden. Der Hinweis **Fieldname changed** in Helpdesk listet die erkannten Anpassungen auf.

Die neue WhatsApp-Integration ist unter StartOS nicht verfügbar.

**Frappe-Framework 16.68.0**

Behebt mehrere Sicherheitslücken: Angemeldete Benutzer konnten über Kennzahlkarten im Dashboard manipulierte Datenbankabfragen ausführen, Datensatznamen in Listenansichten konnten als Seiten-Markup dargestellt werden, einige Aktionen ließen sich über einfache Links auslösen, OAuth-Anmeldungen konnten ihre PKCE-Prüfung umgehen, Benutzer konnten beim Hochladen gleichnamiger Dateien die Uploads anderer überschreiben, und Clients konnten ihre IP-Adresse fälschen, um Anmeldesperren und Ratenbegrenzungen zu umgehen. Datei-Uploads sind jetzt ratenbegrenzt. **Restrict IP** bei Benutzern akzeptiert jetzt IP-Bereiche in CIDR-Notation (zum Beispiel \`192.168.1.0/24\`); bestehende Einträge werden nach Möglichkeit umgewandelt, prüfen Sie sie daher nach dem Update. Prüfen Sie vor dem Update alle Einschränkungen, die die interne Adresse des StartOS-Servers verwenden: Helpdesk verwendet jetzt die Client-Adresse, sofern StartOS sie übermittelt. Aktualisiert das Frappe-Framework auf 16.68.0. [Frappe-Versionshinweise](https://github.com/frappe/frappe/releases/tag/v16.68.0)

**Beim Update von einer Version vor 16.3.0:** Verwendet ein anderer Benutzer die E-Mail-Adresse von \`Administrator\` zur Anmeldung, hinterlegen Sie für \`Administrator\` eine andere erreichbare E-Mail-Adresse. Das Update kann die gemeinsam verwendete Adresse ersetzen. Anmeldecodes per E-Mail kommen dann möglicherweise nicht mehr an.`,
    pl_PL: `Aktualizuje Frappe Helpdesk do wersji 16.4.0. [Informacje o wydaniu Helpdesk](https://github.com/frappe/helpdesk/releases/tag/v16.4.0)

**Nowości**

- Powiadomienia o niedostarczeniu, niektóre inne wiadomości automatyczne i wiadomości od zablokowanych nadawców trafiają teraz do widoku **Suspended emails**, gdzie menedżerowie mogą odzyskać je jako zgłoszenia lub usunąć. Menedżerowie mogą też oznaczyć zgłoszenie jako spam i zablokować jego nadawcę albo zarządzać listą w **Settings → Blocked Senders**.
- Edytor odpowiedzi można otworzyć w pływającym oknie.

**Poprawki**

- Zapisane odpowiedzi mogły odczytywać dane, do których agent nie miał uprawnień.
- Reguła przydzielania zespołu bez agentów nie jest już ponownie włączana.
- Załączniki w odpowiedziach zachowują własne nazwy plików.

**Sprawdź po aktualizacji**

- Zapisane odpowiedzi mogą teraz używać tylko pól zgłoszenia i samego agenta. Zmień te, które wywołują funkcje Frappe.
- Pole zgłoszenia \`via_customer_portal\` zostało zastąpione przez \`source\` (\`Portal\` dla zaznaczonego pola, \`Email\` dla niezaznaczonego). Helpdesk aktualizuje zapisane widoki i warunki tam, gdzie to możliwe. Zaktualizuj własne reguły przydzielania, warunki SLA, skrypty, raporty i webhooki, które nadal odwołują się do starego pola. Komunikat **Fieldname changed** w Helpdesk wskazuje wykryte dostosowania.

Nowa integracja z WhatsApp nie jest dostępna w StartOS.

**Framework Frappe 16.68.0**

Naprawia kilka błędów bezpieczeństwa: zalogowani użytkownicy mogli wykonywać spreparowane zapytania do bazy danych przez karty liczbowe pulpitu, nazwy rekordów w widokach list mogły być interpretowane jako kod strony, niektóre akcje można było wywołać zwykłym linkiem, logowanie OAuth mogło pominąć kontrolę PKCE, użytkownicy przesyłający pliki o tej samej nazwie mogli nadpisywać sobie nawzajem przesyłane pliki, a klienci mogli podszywać się pod inny adres IP, aby obejść blokady logowania i limity żądań. Przesyłanie plików ma teraz limit częstotliwości. **Restrict IP** u użytkowników przyjmuje teraz zakresy IP w notacji CIDR (na przykład \`192.168.1.0/24\`); istniejące wpisy są w miarę możliwości konwertowane, więc sprawdź je po aktualizacji. Przed aktualizacją sprawdź ograniczenia korzystające z wewnętrznego adresu serwera StartOS: Helpdesk używa teraz adresu klienta, gdy StartOS może go przekazać. Aktualizuje framework Frappe do wersji 16.68.0. [Informacje o wydaniu Frappe](https://github.com/frappe/frappe/releases/tag/v16.68.0)

**Aktualizacja z wersji starszej niż 16.3.0:** Jeśli inny użytkownik loguje się za pomocą adresu e-mail konta \`Administrator\`, ustaw dla \`Administrator\` osobny adres, na który możesz odbierać pocztę. Aktualizacja może zmienić współdzielony adres, przez co kody logowania wysyłane e-mailem mogą przestać docierać.`,
    fr_FR: `Met à jour Frappe Helpdesk vers 16.4.0. [Notes de version de Helpdesk](https://github.com/frappe/helpdesk/releases/tag/v16.4.0)

**Nouveautés**

- Les avis d’échec de livraison, certains autres messages automatiques et les e-mails des expéditeurs bloqués apparaissent désormais dans **Suspended emails**, où les responsables peuvent les récupérer sous forme de tickets ou les supprimer. Ils peuvent aussi marquer un ticket comme spam et bloquer son expéditeur, ou gérer la liste dans **Settings → Blocked Senders**.
- L’éditeur de réponse peut être ouvert dans une fenêtre flottante.

**Corrections**

- Les réponses enregistrées pouvaient lire des données que l’agent n’avait pas le droit de voir.
- La règle d’attribution d’une équipe sans agent n’est plus réactivée.
- Les pièces jointes des réponses conservent leur propre nom de fichier.

**À vérifier après la mise à jour**

- Les réponses enregistrées ne peuvent plus utiliser que les champs du ticket et de l’agent lui-même. Modifiez celles qui appellent des fonctions Frappe.
- Le champ de ticket \`via_customer_portal\` est remplacé par \`source\` (\`Portal\` si la case était cochée, \`Email\` sinon). Helpdesk met à jour les vues enregistrées et les conditions lorsque c’est possible. Mettez à jour les règles d’attribution, conditions de niveau de service, scripts, rapports et webhooks personnalisés qui utilisent encore l’ancien champ. L’avis **Fieldname changed** de Helpdesk indique les personnalisations détectées.

La nouvelle intégration WhatsApp n’est pas disponible sur StartOS.

**Framework Frappe 16.68.0**

Corrige plusieurs failles de sécurité : les utilisateurs connectés pouvaient exécuter des requêtes de base de données forgées via les cartes numériques du tableau de bord, les noms d’enregistrements dans les vues en liste pouvaient être interprétés comme balisage de la page, certaines actions pouvaient être déclenchées par de simples liens, les connexions OAuth pouvaient contourner leur vérification PKCE, des utilisateurs envoyant des fichiers de même nom pouvaient écraser les envois des autres, et les clients pouvaient falsifier leur adresse IP pour échapper aux verrouillages de connexion et aux limites de requêtes. Les envois de fichiers sont désormais limités en fréquence. **Restrict IP** sur les utilisateurs accepte désormais des plages d’adresses IP en notation CIDR (par exemple \`192.168.1.0/24\`) ; les entrées existantes sont converties lorsque c’est possible, vérifiez-les donc après la mise à jour. Avant la mise à jour, vérifiez les restrictions qui utilisent l’adresse interne du serveur StartOS : Helpdesk utilise désormais l’adresse du client lorsque StartOS peut la fournir. Met à jour le framework Frappe vers 16.68.0. [Notes de version de Frappe](https://github.com/frappe/frappe/releases/tag/v16.68.0)

**Mise à jour depuis une version antérieure à 16.3.0:** Si un autre utilisateur se connecte avec l’adresse e-mail de \`Administrator\`, attribuez à \`Administrator\` une autre adresse qui reçoit du courrier. La mise à jour peut remplacer l’adresse partagée et empêcher la réception des codes de connexion par e-mail.`,
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
