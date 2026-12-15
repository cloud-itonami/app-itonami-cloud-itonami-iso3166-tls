export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-tls" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.timorlestemarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Tls" as const;
export const ONTOLOGY_DISPLAY_NAME = "Timor-Leste Public-Sector Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the ISO 3166-1 TLS (Timor-Leste) public-procurement market-entry compliance actor, modelling statute citations, governor checks, procurement phases, and the append-only audit led" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/timor-leste-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "StatuteCitation": "citationId",
  "GovernorCheck": "checkId",
  "ProcurementPhase": "phaseId",
  "MarketEntryRecord": "recordId",
  "AuditLedgerEntry": "ledgerEntryId",
  "CultureFact": "factId"
} as const;
export const ACTION_BINDINGS = {
  "register-market-entry": {
    "objectType": "MarketEntryRecord",
    "primaryKey": "recordId"
  },
  "advance-procurement-phase": {
    "objectType": "ProcurementPhase",
    "primaryKey": "phaseId"
  },
  "execute-governor-check": {
    "objectType": "GovernorCheck",
    "primaryKey": "checkId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  },
  "verify-culture-fact": {
    "objectType": "CultureFact",
    "primaryKey": "factId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
