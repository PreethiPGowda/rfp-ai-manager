export const INSERT_PROPOSAL = `
  INSERT INTO proposals (
    id,
    rfp_id,
    vendor_id,
    raw_text,
    total_price,
    currency,
    delivery_days,
    payment_terms,
    warranty_terms,
    ai_summary,
    ai_score
  ) VALUES (
    $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11
  )
  RETURNING
    id,
    rfp_id AS "rfpId",
    vendor_id AS "vendorId",
    raw_text AS "rawText",
    total_price AS "totalPrice",
    currency,
    delivery_days AS "deliveryDays",
    payment_terms AS "paymentTerms",
    warranty_terms AS "warrantyTerms",
    ai_summary AS "aiSummary",
    ai_score AS "aiScore",
    created_at AS "createdAt",
    updated_at AS "updatedAt";
`;

export const SELECT_PROPOSALS_BY_RFP = `
  SELECT
    p.id,
    p.rfp_id AS "rfpId",
    p.vendor_id AS "vendorId",
    p.raw_text AS "rawText",
    p.total_price AS "totalPrice",
    p.currency,
    p.delivery_days AS "deliveryDays",
    p.payment_terms AS "paymentTerms",
    p.warranty_terms AS "warrantyTerms",
    p.ai_summary AS "aiSummary",
    p.ai_score AS "aiScore",
    p.created_at AS "createdAt",
    p.updated_at AS "updatedAt",

    v.name AS "vendorName",
    v.email AS "vendorEmail",
    v.company_name AS "vendorCompanyName"
  FROM proposals p
  JOIN vendors v ON v.id = p.vendor_id
  WHERE p.rfp_id = $1
  ORDER BY p.created_at DESC;
`;
