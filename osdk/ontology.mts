import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-tls under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objStatuteCitation = defineObject({
  apiName: "StatuteCitation",
  displayName: "Statute Citation",
  pluralDisplayName: "Statute Citations",
  description: "A single legal instrument (Decreto-Lei, Lei, or Regulation) cited in the Timor-Leste procurement framework, sourced from the Jornal da República.",
  primaryKeyPropertyApiName: "citationId",
  titlePropertyApiName: "citationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    citationId: str(),
    gazetteReference: str(),
    enactedDate: ts(),
    instrumentType: str(),
    isCurrentlyInForce: bool(),
    checkId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorCheck = defineObject({
  apiName: "GovernorCheck",
  displayName: "Governor Check",
  pluralDisplayName: "Governor Checks",
  description: "A single eligibility or compliance check executed by the market-entry compliance governor (seven total for TLS).",
  primaryKeyPropertyApiName: "checkId",
  titlePropertyApiName: "checkId",
  implementsInterfaces: interfaceMapping,
  properties: {
    checkId: str(),
    checkName: str(),
    statuteBasis: str(),
    valueCeilingUsd: dbl(),
    isBlocking: bool(),
    factId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementPhase = defineObject({
  apiName: "ProcurementPhase",
  displayName: "Procurement Phase",
  pluralDisplayName: "Procurement Phases",
  description: "A discrete phase in the market-entry / public-procurement lifecycle managed by the langgraph-clj StateGraph.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    sequenceOrder: int(),
    isTerminal: bool(),
    enteredAt: ts(),
    recordId: str(),
    ledgerEntryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryRecord = defineObject({
  apiName: "MarketEntryRecord",
  displayName: "Market-Entry Record",
  pluralDisplayName: "Market-Entry Records",
  description: "An entity seeking to register for public-sector procurement in Timor-Leste, tracked through the compliance pipeline.",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "recordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    recordId: str(),
    entityName: str(),
    registrationDate: ts(),
    estimatedContractValueUsd: dbl(),
    isDebarred: bool(),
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
  description: "An append-only immutable record in the audit ledger capturing state transitions and governor decisions.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    eventTimestamp: ts(),
    eventType: str(),
    actorIdentity: str(),
    payloadHash: str(),
    recordId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCultureFact = defineObject({
  apiName: "CultureFact",
  displayName: "Culture Fact",
  pluralDisplayName: "Culture Facts",
  description: "A contextual fact about Timor-Leste's legal and administrative culture, used by the LLM advisor for grounded reasoning.",
  primaryKeyPropertyApiName: "factId",
  titlePropertyApiName: "factId",
  implementsInterfaces: interfaceMapping,
  properties: {
    factId: str(),
    factText: str(),
    sourceUrl: str(),
    confidenceScore: dbl(),
    verifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkGovernorCheckGroundedBy = defineLink({
  apiName: "governorCheckGroundedBy",
  one: {
    object: objGovernorCheck,
    metadata: {
      apiName: "groundingChecks",
      displayName: "groundingChecks",
      pluralDisplayName: "groundingChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteCitation,
    metadata: {
      apiName: "groundedChecks",
      displayName: "groundedChecks",
      pluralDisplayName: "groundedChecks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "checkId",
});

export const linkMarketEntryRecordTraversesPhase = defineLink({
  apiName: "marketEntryRecordTraversesPhase",
  one: {
    object: objMarketEntryRecord,
    metadata: {
      apiName: "phaseHistory",
      displayName: "phaseHistory",
      pluralDisplayName: "phaseHistory",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementPhase,
    metadata: {
      apiName: "traversingRecords",
      displayName: "traversingRecords",
      pluralDisplayName: "traversingRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "recordId",
});

export const linkAuditLedgerEntryRecordsTransition = defineLink({
  apiName: "auditLedgerEntryRecordsTransition",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "recordedTransitions",
      displayName: "recordedTransitions",
      pluralDisplayName: "recordedTransitions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementPhase,
    metadata: {
      apiName: "transitionEntries",
      displayName: "transitionEntries",
      pluralDisplayName: "transitionEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ledgerEntryId",
});

export const linkCultureFactInformsGovernorCheck = defineLink({
  apiName: "cultureFactInformsGovernorCheck",
  one: {
    object: objCultureFact,
    metadata: {
      apiName: "informingFacts",
      displayName: "informingFacts",
      pluralDisplayName: "informingFacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorCheck,
    metadata: {
      apiName: "informedChecks",
      displayName: "informedChecks",
      pluralDisplayName: "informedChecks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "factId",
});

export const linkMarketEntryRecordGeneratesLedgerEntry = defineLink({
  apiName: "marketEntryRecordGeneratesLedgerEntry",
  one: {
    object: objMarketEntryRecord,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "generatingRecords",
      displayName: "generatingRecords",
      pluralDisplayName: "generatingRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "recordId",
});

export const actionRegisterMarketEntry = defineCreateObjectAction({
  objectType: objMarketEntryRecord,
  apiName: "register-market-entry",
  displayName: "Register Market Entry",
  description: "Creates a new market-entry record for an entity seeking public-procurement registration in Timor-Leste.",
  status: "active",
  parameterConfiguration: {
    recordId: reqStr(),
    entityName: reqStr(),
    registrationDate: reqTs(),
    estimatedContractValueUsd: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceProcurementPhase = defineCreateObjectAction({
  objectType: objProcurementPhase,
  apiName: "advance-procurement-phase",
  displayName: "Advance Procurement Phase",
  description: "Transitions a market-entry record to the next procurement phase in the StateGraph lifecycle.",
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

export const actionExecuteGovernorCheck = defineCreateObjectAction({
  objectType: objGovernorCheck,
  apiName: "execute-governor-check",
  displayName: "Execute Governor Check",
  description: "Runs a single governor eligibility check against a market-entry record and records the outcome.",
  status: "active",
  parameterConfiguration: {
    checkId: reqStr(),
    checkName: reqStr(),
    statuteBasis: reqStr(),
    valueCeilingUsd: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Entry",
  description: "Appends an immutable entry to the audit ledger capturing a state transition or governor decision.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    eventTimestamp: reqTs(),
    eventType: reqStr(),
    actorIdentity: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyCultureFact = defineCreateObjectAction({
  objectType: objCultureFact,
  apiName: "verify-culture-fact",
  displayName: "Verify Culture Fact",
  description: "Marks a culture fact as independently verified against its primary government source.",
  status: "active",
  parameterConfiguration: {
    factId: reqStr(),
    factText: reqStr(),
    sourceUrl: reqStr(),
    confidenceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
