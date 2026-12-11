import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '16.3.0:1',
  releaseNotes: {
    en_US: `Frappe Helpdesk stops without waiting for a running health check to finish.

**Updating from a version older than 16.3.0:** If another user signs in with the email address on \`Administrator\`, give \`Administrator\` a separate, working email address. The update can replace the shared address, and sign-in codes sent by email may stop arriving.`,
    es_ES: `Frappe Helpdesk se detiene sin esperar a que termine una comprobación de estado en curso.

**Si actualiza desde una versión anterior a la 16.3.0:** Si otro usuario inicia sesión con la dirección de correo de \`Administrator\`, asigna a \`Administrator\` otra dirección que pueda recibir correo. La actualización puede sustituir la dirección compartida, y los códigos de inicio de sesión por correo podrían dejar de llegar.`,
    de_DE: `Frappe Helpdesk wird beendet, ohne auf den Abschluss einer laufenden Statusprüfung zu warten.

**Beim Update von einer Version vor 16.3.0:** Verwendet ein anderer Benutzer die E-Mail-Adresse von \`Administrator\` zur Anmeldung, hinterlegen Sie für \`Administrator\` eine andere erreichbare E-Mail-Adresse. Das Update kann die gemeinsam verwendete Adresse ersetzen. Anmeldecodes per E-Mail kommen dann möglicherweise nicht mehr an.`,
    pl_PL: `Frappe Helpdesk zatrzymuje się bez czekania na zakończenie trwającego sprawdzania stanu.

**Aktualizacja z wersji starszej niż 16.3.0:** Jeśli inny użytkownik loguje się za pomocą adresu e-mail konta \`Administrator\`, ustaw dla \`Administrator\` osobny adres, na który możesz odbierać pocztę. Aktualizacja może zmienić współdzielony adres, przez co kody logowania wysyłane e-mailem mogą przestać docierać.`,
    fr_FR: `Frappe Helpdesk s’arrête sans attendre la fin d’une vérification d’état en cours.

**Mise à jour depuis une version antérieure à 16.3.0:** Si un autre utilisateur se connecte avec l’adresse e-mail de \`Administrator\`, attribuez à \`Administrator\` une autre adresse qui reçoit du courrier. La mise à jour peut remplacer l’adresse partagée et empêcher la réception des codes de connexion par e-mail.`,
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
