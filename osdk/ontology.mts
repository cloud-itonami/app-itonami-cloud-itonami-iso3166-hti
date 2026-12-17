import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objHaitiMarketEntryActor = defineObject({
  apiName: "HaitiMarketEntryActor",
  displayName: "Market-Entry Actor",
  pluralDisplayName: "Market-Entry Actors",
  description: "A registered business entity seeking market-entry authorization in Haiti, tracked through MCI registration and DGI tax enrollment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    nif: str(),
    registrationDate: ts(),
    isActive: bool(),
    entryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementThresholdRegime = defineObject({
  apiName: "ProcurementThresholdRegime",
  displayName: "Procurement Threshold Regime",
  pluralDisplayName: "Procurement Threshold Regimes",
  description: "A category-gated seuil-de-passation threshold defined under Art. 3/4/5/6 of Loi CL 06 2009-009 and the governing Arrêté.",
  primaryKeyPropertyApiName: "regimeId",
  titlePropertyApiName: "regimeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    regimeId: str(),
    articleReference: str(),
    thresholdAmount: dbl(),
    categoryCode: str(),
    effectiveDate: ts(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatuteProvision = defineObject({
  apiName: "StatuteProvision",
  displayName: "Statute Provision",
  pluralDisplayName: "Statute Provisions",
  description: "A single legal provision from Haiti's procurement or market-entry statutes, parsed and governed for compliance checking.",
  primaryKeyPropertyApiName: "provisionId",
  titlePropertyApiName: "provisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    provisionId: str(),
    sourceDocument: str(),
    articleNumber: str(),
    provisionText: str(),
    isVerified: bool(),
    regimeId: str(),
    ruleId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCompliancePhase = defineObject({
  apiName: "CompliancePhase",
  displayName: "Compliance Phase",
  pluralDisplayName: "Compliance Phases",
  description: "A discrete phase in the market-entry compliance workflow, modeled after the phase.kotoba state machine.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    sequenceOrder: int(),
    isTerminal: bool(),
    enteredAt: ts(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceRule = defineObject({
  apiName: "GovernanceRule",
  displayName: "Governance Rule",
  pluralDisplayName: "Governance Rules",
  description: "A governance constraint enforced by the market-entry-compliance-governor, derived from statute provisions and threshold regimes.",
  primaryKeyPropertyApiName: "ruleId",
  titlePropertyApiName: "ruleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ruleId: str(),
    ruleType: str(),
    enforcementLevel: str(),
    lastEvaluatedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit record of a compliance decision or state transition, required by the blueprint's audit-ledger technology.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    actionPerformed: str(),
    actorEntityId: str(),
    occurredAt: ts(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkActorSubjectToRegime = defineLink({
  apiName: "actorSubjectToRegime",
  one: {
    object: objHaitiMarketEntryActor,
    metadata: {
      apiName: "applicableRegimes",
      displayName: "applicableRegimes",
      pluralDisplayName: "applicableRegimes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementThresholdRegime,
    metadata: {
      apiName: "subjectActors",
      displayName: "subjectActors",
      pluralDisplayName: "subjectActors",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegimeDerivedFromProvision = defineLink({
  apiName: "regimeDerivedFromProvision",
  one: {
    object: objProcurementThresholdRegime,
    metadata: {
      apiName: "sourceProvisions",
      displayName: "sourceProvisions",
      pluralDisplayName: "sourceProvisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteProvision,
    metadata: {
      apiName: "derivedRegimes",
      displayName: "derivedRegimes",
      pluralDisplayName: "derivedRegimes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "regimeId",
});

export const linkActorInCompliancePhase = defineLink({
  apiName: "actorInCompliancePhase",
  one: {
    object: objHaitiMarketEntryActor,
    metadata: {
      apiName: "currentPhases",
      displayName: "currentPhases",
      pluralDisplayName: "currentPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompliancePhase,
    metadata: {
      apiName: "inPhaseActors",
      displayName: "inPhaseActors",
      pluralDisplayName: "inPhaseActors",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernanceRuleEnforcesProvision = defineLink({
  apiName: "governanceRuleEnforcesProvision",
  one: {
    object: objGovernanceRule,
    metadata: {
      apiName: "enforcedProvisions",
      displayName: "enforcedProvisions",
      pluralDisplayName: "enforcedProvisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteProvision,
    metadata: {
      apiName: "enforcingRules",
      displayName: "enforcingRules",
      pluralDisplayName: "enforcingRules",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ruleId",
});

export const linkAuditEntryRecordsActorAction = defineLink({
  apiName: "auditEntryRecordsActorAction",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "relatedActors",
      displayName: "relatedActors",
      pluralDisplayName: "relatedActors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHaitiMarketEntryActor,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entryId",
});

export const actionRegisterMarketEntryActor = defineCreateObjectAction({
  objectType: objHaitiMarketEntryActor,
  apiName: "register-market-entry-actor",
  displayName: "Register Market-Entry Actor",
  description: "Create a new market-entry actor record upon MCI business registration, assigning NIF and initial compliance phase.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalName: reqStr(),
    nif: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceCompliancePhase = defineCreateObjectAction({
  objectType: objCompliancePhase,
  apiName: "advance-compliance-phase",
  displayName: "Advance Compliance Phase",
  description: "Transition a market-entry actor to the next compliance phase, validating governance rules before allowing progression.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    sequenceOrder: reqInt(),
    isTerminal: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateProcurementThreshold = defineCreateObjectAction({
  objectType: objProcurementThresholdRegime,
  apiName: "evaluate-procurement-threshold",
  displayName: "Evaluate Procurement Threshold",
  description: "Check whether a proposed procurement falls above or below the category-gated seuil-de-passation threshold.",
  status: "active",
  parameterConfiguration: {
    regimeId: reqStr(),
    articleReference: reqStr(),
    thresholdAmount: reqDbl(),
    categoryCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "seal-audit-ledger-entry",
  displayName: "Seal Audit Ledger Entry",
  description: "Mark an audit ledger entry as immutable, preventing further modification and ensuring compliance trail integrity.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    actionPerformed: reqStr(),
    actorEntityId: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateGovernanceRule = defineCreateObjectAction({
  objectType: objGovernanceRule,
  apiName: "activate-governance-rule",
  displayName: "Activate Governance Rule",
  description: "Enable or disable a governance rule based on statute amendments or regulatory updates.",
  status: "active",
  parameterConfiguration: {
    ruleId: reqStr(),
    ruleType: reqStr(),
    enforcementLevel: reqStr(),
    lastEvaluatedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
