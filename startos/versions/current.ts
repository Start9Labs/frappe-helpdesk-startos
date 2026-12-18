import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '16.3.0:3',
  releaseNotes: {
    en_US: `Fixes several security flaws: users could open email conversations from mail accounts they are not linked to, visitors could see emails in portal comment lists, sessions of disabled users could still be resumed, and unfinished HTML in text fields could be rendered as page markup. Updates the Frappe framework to 16.67.0. [Frappe release notes](https://github.com/frappe/frappe/releases/tag/v16.66.0)

**Updating from a version older than 16.3.0:** If another user signs in with the email address on \`Administrator\`, give \`Administrator\` a separate, working email address. The update can replace the shared address, and sign-in codes sent by email may stop arriving.`,
    es_ES: `Corrige varios fallos de seguridad: los usuarios podían abrir conversaciones de correo de cuentas a las que no están vinculados, los visitantes podían ver correos en las listas de comentarios del portal, las sesiones de usuarios deshabilitados aún podían reanudarse y el HTML incompleto en campos de texto podía interpretarse como código de la página. Actualiza el framework Frappe a la versión 16.67.0. [Notas de la versión de Frappe](https://github.com/frappe/frappe/releases/tag/v16.66.0)

**Si actualiza desde una versión anterior a la 16.3.0:** Si otro usuario inicia sesión con la dirección de correo de \`Administrator\`, asigna a \`Administrator\` otra dirección que pueda recibir correo. La actualización puede sustituir la dirección compartida, y los códigos de inicio de sesión por correo podrían dejar de llegar.`,
    de_DE: `Behebt mehrere Sicherheitslücken: Benutzer konnten E-Mail-Unterhaltungen aus Postfächern öffnen, mit denen sie nicht verknüpft sind, Besucher konnten E-Mails in Kommentarlisten des Portals sehen, Sitzungen deaktivierter Benutzer ließen sich weiterhin fortsetzen, und unvollständiges HTML in Textfeldern konnte als Seiten-Markup dargestellt werden. Aktualisiert das Frappe-Framework auf 16.67.0. [Frappe-Versionshinweise](https://github.com/frappe/frappe/releases/tag/v16.66.0)

**Beim Update von einer Version vor 16.3.0:** Verwendet ein anderer Benutzer die E-Mail-Adresse von \`Administrator\` zur Anmeldung, hinterlegen Sie für \`Administrator\` eine andere erreichbare E-Mail-Adresse. Das Update kann die gemeinsam verwendete Adresse ersetzen. Anmeldecodes per E-Mail kommen dann möglicherweise nicht mehr an.`,
    pl_PL: `Naprawia kilka błędów bezpieczeństwa: użytkownicy mogli otwierać korespondencję e-mail z kont pocztowych, z którymi nie są powiązani, odwiedzający mogli widzieć wiadomości e-mail na listach komentarzy portalu, sesje wyłączonych użytkowników nadal można było wznowić, a niedomknięty HTML w polach tekstowych mógł być interpretowany jako kod strony. Aktualizuje framework Frappe do wersji 16.67.0. [Informacje o wydaniu Frappe](https://github.com/frappe/frappe/releases/tag/v16.66.0)

**Aktualizacja z wersji starszej niż 16.3.0:** Jeśli inny użytkownik loguje się za pomocą adresu e-mail konta \`Administrator\`, ustaw dla \`Administrator\` osobny adres, na który możesz odbierać pocztę. Aktualizacja może zmienić współdzielony adres, przez co kody logowania wysyłane e-mailem mogą przestać docierać.`,
    fr_FR: `Corrige plusieurs failles de sécurité : les utilisateurs pouvaient ouvrir des conversations e-mail de comptes de messagerie auxquels ils ne sont pas liés, les visiteurs pouvaient voir des e-mails dans les listes de commentaires du portail, les sessions d’utilisateurs désactivés pouvaient encore être reprises, et du HTML incomplet dans les champs de texte pouvait être interprété comme balisage de la page. Met à jour le framework Frappe vers 16.67.0. [Notes de version de Frappe](https://github.com/frappe/frappe/releases/tag/v16.66.0)

**Mise à jour depuis une version antérieure à 16.3.0:** Si un autre utilisateur se connecte avec l’adresse e-mail de \`Administrator\`, attribuez à \`Administrator\` une autre adresse qui reçoit du courrier. La mise à jour peut remplacer l’adresse partagée et empêcher la réception des codes de connexion par e-mail.`,
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
