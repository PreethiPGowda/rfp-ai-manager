export const INSERT_RFP_VENDOR_INVITE = `
  INSERT INTO rfp_vendor_invites (
    id, rfp_id, vendor_id, status, sent_at, responded_at
  ) VALUES (
    $1, $2, $3, $4, NULL, NULL
  )
  ON CONFLICT (rfp_id, vendor_id) DO NOTHING
  RETURNING
    id,
    rfp_id AS "rfpId",
    vendor_id AS "vendorId",
    status,
    sent_at AS "sentAt",
    responded_at AS "respondedAt",
    created_at AS "createdAt",
    updated_at AS "updatedAt";
`;

export const SELECT_INVITES_FOR_RFP = `
  SELECT
    iv.id,
    iv.rfp_id AS "rfpId",
    iv.vendor_id AS "vendorId",
    iv.status,
    iv.sent_at AS "sentAt",
    iv.responded_at AS "respondedAt",
    iv.created_at AS "createdAt",
    iv.updated_at AS "updatedAt",

    v.name AS "vendorName",
    v.email AS "vendorEmail",
    v.phone AS "vendorPhone",
    v.company_name AS "vendorCompanyName"
  FROM rfp_vendor_invites iv
  JOIN vendors v ON v.id = iv.vendor_id
  WHERE iv.rfp_id = $1
  ORDER BY v.name;
`;

export const UPDATE_INVITE_STATUS_SENT = `
  UPDATE rfp_vendor_invites
  SET
    status = 'SENT',
    sent_at = NOW(),
    updated_at = NOW()
  WHERE id = $1;
`;

export const SELECT_RFP_FOR_EMAIL = `
  SELECT
    id,
    title,
    description,
    budget,
    currency,
    delivery_by AS "deliveryBy",
    payment_terms AS "paymentTerms",
    warranty_terms AS "warrantyTerms"
  FROM rfps
  WHERE id = $1;
`;
