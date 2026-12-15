export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-hti" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.htimarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Hti" as const;
export const ONTOLOGY_DISPLAY_NAME = "Haiti Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for Haiti's public-sector market-entry compliance and CNMP procurement threshold regime under Loi CL 06 2009-009 and the Arrêté du 23 février 2026." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/hti-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "HaitiMarketEntryActor": "entityId",
  "ProcurementThresholdRegime": "regimeId",
  "StatuteProvision": "provisionId",
  "CompliancePhase": "phaseId",
  "GovernanceRule": "ruleId",
  "AuditLedgerEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "register-market-entry-actor": {
    "objectType": "HaitiMarketEntryActor",
    "primaryKey": "entityId"
  },
  "advance-compliance-phase": {
    "objectType": "CompliancePhase",
    "primaryKey": "phaseId"
  },
  "evaluate-procurement-threshold": {
    "objectType": "ProcurementThresholdRegime",
    "primaryKey": "regimeId"
  },
  "seal-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  },
  "activate-governance-rule": {
    "objectType": "GovernanceRule",
    "primaryKey": "ruleId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
