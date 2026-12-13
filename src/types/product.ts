export type ProductAttribute =
  | 'category'
  | 'region'
  | 'industry'
  | 'source'
  | 'author'
  | 'tags'
  | 'reference'
  | 'indicators'
  | 'title'
  | 'type'
  | 'validators';

export interface ProductCore {
  id?: number;
  timestamp?: Date;
  truss_prod_id?: string;
  version?: number;
  latest_version?: number;
  title?: string;
  type: string;
  category: string;
  source: string;
  pub_date?: Date;
  indicators_hash?: string;
  downloads?: number;
  rating?: number;
}

export interface ProductRelations {
  author?: string[];
  industry?: string[];
  region?: string[];
  tags?: string[];
  validators?: string[];
  reference?: string[];
  /**
   * Findings the article states: what happened, who, how, scope, impact. Not actions.
   * Ordered, English, one item per source point. Always present on `GET /product/{id}`
   * (`[]` when empty). On search, present only when the request sets `includeAdvice: true`.
   */
  takeaways?: string[];
  /**
   * Actions that reduce risk or detect activity without fixing the root cause: disable a
   * feature, block a port, hunting guidance, temporary workarounds.
   * Same ordering and presence rules as `takeaways`.
   */
  mitigations?: string[];
  /**
   * Root-cause fix, patch, eradication, or recovery steps: a fixed version, a file or service
   * to remove, key rotation. Same ordering and presence rules as `takeaways`.
   */
  remediations?: string[];
}

/** Public API product shape (search, GET product, etc.). Embedding vectors are internal-only — see `@truss-security/truss-sdk-internal`. */
export interface Product extends ProductCore, ProductRelations {
  indicators?: Record<string, string[]>;
}

export type FilterComparisonOperator = '=' | '!=' | 'LIKE';
export type FilterLogicalOperator = 'AND' | 'OR';

export type FilterAstNode =
  | {
      type: 'comparison';
      attribute: ProductAttribute;
      operator: FilterComparisonOperator;
      value: string;
    }
  | {
      type: 'logical';
      operator: FilterLogicalOperator;
      left: FilterAstNode;
      right: FilterAstNode;
    };