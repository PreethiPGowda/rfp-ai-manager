export const INSERT_RFP = `
  INSERT INTO rfps (
    id, title, description, budget, currency, delivery_by,
    payment_terms, warranty_terms, status, created_by
  ) VALUES (
    $1, $2, $3, $4, $5, $6,
    $7, $8, $9, $10
  )
`;

export const INSERT_RFP_LINE_ITEM = `
  INSERT INTO rfp_line_items (
    id, rfp_id, description, quantity, unit, required_specs
  ) VALUES (
    $1, $2, $3, $4, $5, $6
  )
`;

export const SELECT_RFP_BY_ID = `
  SELECT
    r.id,
    r.title,
    r.description,
    r.budget,
    r.currency,
    r.delivery_by AS "deliveryBy",
    r.payment_terms AS "paymentTerms",
    r.warranty_terms AS "warrantyTerms",
    r.status,
    r.created_at AS "createdAt",
    r.updated_at AS "updatedAt"
  FROM rfps r
  WHERE r.id = $1
`;

export const SELECT_RFP_LINE_ITEMS_BY_RFP_ID = `
  SELECT
    id,
    rfp_id AS "rfpId",
    description,
    quantity,
    unit,
    required_specs AS "requiredSpecs",
    created_at AS "createdAt",
    updated_at AS "updatedAt"
  FROM rfp_line_items
  WHERE rfp_id = $1
`;

export const SELECT_RFPS_LIST = `
  SELECT
    id,
    title,
    status,
    created_at AS "createdAt",
    updated_at AS "updatedAt"
  FROM rfps
  ORDER BY created_at DESC
`;