import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.4.5:1',

  releaseNotes: {
    en_US: `Integrated lightweight Khatru Nostr relay with Relay Manager, private and public connectivity, pair-scoped access controls, editable NWC budgets and permissions, own Zap receipts, configurable encrypted notifications, simplified setup, improved upgrade compatibility and container security hardening. Dedicated StartOS relay interface. Android Companion remains at 1.2.2.\n\n[Full release notes](https://github.com/Alex71btc/lndk-pay/releases/tag/v0.4.5.1)`,
    de_DE: `Integrierter ressourcenschonender Khatru-Nostr-Relay mit Relay Manager, privaten und öffentlichen Verbindungen, verbindungsbezogener Zugriffskontrolle, bearbeitbaren NWC-Budgets und Berechtigungen, eigenen Zap Receipts, konfigurierbaren verschlüsselten Benachrichtigungen, vereinfachter Einrichtung, verbesserter Update-Kompatibilität und Container-Sicherheitshärtung. Separate StartOS-Relay-Schnittstelle. Android Companion bleibt bei 1.2.2.\n\n[Vollständige Versionshinweise](https://github.com/Alex71btc/lndk-pay/releases/tag/v0.4.5.1)`,
    es_ES: `Relay Nostr Khatru integrado y ligero con gestor de relay, conectividad privada y pública, controles de acceso por conexión, presupuestos y permisos NWC editables, recibos Zap propios, notificaciones cifradas configurables, configuración simplificada, mejor compatibilidad de actualización y seguridad del contenedor. Interfaz de relay independiente en StartOS. Android Companion sigue en 1.2.2.\n\n[Notas de la versión completas](https://github.com/Alex71btc/lndk-pay/releases/tag/v0.4.5.1)`,
    fr_FR: `Relais Nostr Khatru intégré et léger avec gestionnaire de relais, connectivité privée et publique, contrôles d'accès par connexion, budgets et permissions NWC modifiables, reçus Zap propres, notifications chiffrées configurables, configuration simplifiée, compatibilité des mises à jour et sécurité du conteneur renforcées. Interface de relais dédiée dans StartOS. Android Companion reste en 1.2.2.\n\n[Notes de version complètes](https://github.com/Alex71btc/lndk-pay/releases/tag/v0.4.5.1)`,
    pl_PL: `Zintegrowany lekki relay Nostr Khatru z menedżerem relay, łącznością prywatną i publiczną, kontrolą dostępu dla połączeń, edytowalnymi budżetami i uprawnieniami NWC, własnymi potwierdzeniami Zap, konfigurowalnymi szyfrowanymi powiadomieniami, uproszczoną konfiguracją, lepszą zgodnością aktualizacji i wzmocnionym bezpieczeństwem kontenera. Osobny interfejs relay w StartOS. Android Companion pozostaje w wersji 1.2.2.\n\n[Pełne informacje o wydaniu](https://github.com/Alex71btc/lndk-pay/releases/tag/v0.4.5.1)`,
  },

  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
