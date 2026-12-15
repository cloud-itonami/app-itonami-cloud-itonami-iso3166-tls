import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerMarketEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityName: {
      displayName: 'EntityName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    estimatedContractValueUsd: {
      displayName: 'EstimatedContractValueUsd';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isDebarred: {
      displayName: 'IsDebarred';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    recordId: {
      displayName: 'RecordId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a new market-entry record for an entity seeking public-procurement registration in Timor-Leste.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityName: ActionParam.PrimitiveType<'string'>;

    readonly estimatedContractValueUsd: ActionParam.PrimitiveType<'double'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDebarred?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly recordId: ActionParam.PrimitiveType<'string'>;

    readonly registrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new market-entry record for an entity seeking public-procurement registration in Timor-Leste.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerMarketEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerMarketEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new market-entry record for an entity seeking public-procurement registration in Timor-Leste.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityName
 * @param {ActionParam.PrimitiveType<"double">} estimatedContractValueUsd
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDebarred]
 * @param {ActionParam.PrimitiveType<"string">} recordId
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerMarketEntry extends ActionDefinition<registerMarketEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerMarketEntry';
    description: 'Creates a new market-entry record for an entity seeking public-procurement registration in Timor-Leste.';
    displayName: 'Register Market Entry';
    modifiedEntities: {
      MarketEntryRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: registerMarketEntry.ParamsDefinition;
    rid: 'ri.action.register-market-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-market-entry';

    signatures: registerMarketEntry.Signatures;
  };
  apiName: 'registerMarketEntry';
  type: 'action';
  unsanitizedApiName: 'register-market-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerMarketEntry: registerMarketEntry = {
  apiName: 'registerMarketEntry',
  type: 'action',
  unsanitizedApiName: 'register-market-entry',
  osdkMetadata: $osdkMetadata,
};
