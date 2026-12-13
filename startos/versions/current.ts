import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '16.3.0:2',
  releaseNotes: {
    en_US: `Fixes a permission flaw that let signed-in users read settings fields their role is not allowed to see. Updates the Frappe framework to 16.65.0 and the bundled database and cache. [Frappe release notes](https://github.com/frappe/frappe/releases/tag/v16.64.0)

**Updating from a version older than 16.3.0:** If another user signs in with the email address on \`Administrator\`, give \`Administrator\` a separate, working email address. The update can replace the shared address, and sign-in codes sent by email may stop arriving.`,
    es_ES: `Corrige un fallo de permisos que permitía a usuarios con sesión iniciada leer campos de configuración que su rol no puede ver. Actualiza el framework Frappe a la versión 16.65.0, además de la base de datos y la caché incluidas. [Notas de la versión de Frappe](https://github.com/frappe/frappe/releases/tag/v16.64.0)

**Si actualiza desde una versión anterior a la 16.3.0:** Si otro usuario inicia sesión con la dirección de correo de \`Administrator\`, asigna a \`Administrator\` otra dirección que pueda recibir correo. La actualización puede sustituir la dirección compartida, y los códigos de inicio de sesión por correo podrían dejar de llegar.`,
    de_DE: `Behebt einen Berechtigungsfehler, durch den angemeldete Benutzer Einstellungsfelder lesen konnten, die ihre Rolle nicht sehen darf. Aktualisiert das Frappe-Framework auf 16.65.0 sowie die mitgelieferte Datenbank und den Cache. [Frappe-Versionshinweise](https://github.com/frappe/frappe/releases/tag/v16.64.0)

**Beim Update von einer Version vor 16.3.0:** Verwendet ein anderer Benutzer die E-Mail-Adresse von \`Administrator\` zur Anmeldung, hinterlegen Sie für \`Administrator\` eine andere erreichbare E-Mail-Adresse. Das Update kann die gemeinsam verwendete Adresse ersetzen. Anmeldecodes per E-Mail kommen dann möglicherweise nicht mehr an.`,
    pl_PL: `Naprawia błąd uprawnień, który pozwalał zalogowanym użytkownikom odczytywać pola ustawień niedostępne dla ich roli. Aktualizuje framework Frappe do wersji 16.65.0 oraz dołączoną bazę danych i pamięć podręczną. [Informacje o wydaniu Frappe](https://github.com/frappe/frappe/releases/tag/v16.64.0)

**Aktualizacja z wersji starszej niż 16.3.0:** Jeśli inny użytkownik loguje się za pomocą adresu e-mail konta \`Administrator\`, ustaw dla \`Administrator\` osobny adres, na który możesz odbierać pocztę. Aktualizacja może zmienić współdzielony adres, przez co kody logowania wysyłane e-mailem mogą przestać docierać.`,
    fr_FR: `Corrige une faille de permissions qui permettait aux utilisateurs connectés de lire des champs de paramètres que leur rôle ne peut pas voir. Met à jour le framework Frappe vers 16.65.0, ainsi que la base de données et le cache fournis. [Notes de version de Frappe](https://github.com/frappe/frappe/releases/tag/v16.64.0)

**Mise à jour depuis une version antérieure à 16.3.0:** Si un autre utilisateur se connecte avec l’adresse e-mail de \`Administrator\`, attribuez à \`Administrator\` une autre adresse qui reçoit du courrier. La mise à jour peut remplacer l’adresse partagée et empêcher la réception des codes de connexion par e-mail.`,
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
