export const INSERT_VENDOR = `
  INSERT INTO vendors (
    id, name, email, phone, company_name, notes
  ) VALUES (
    $1, $2, $3, $4, $5, $6
  )
  RETURNING
    id,
    name,
    email,
    phone,
    company_name AS "companyName",
    notes,
    created_at AS "createdAt",
    updated_at AS "updatedAt";
`;

export const SELECT_ALL_VENDORS = `
  SELECT
    id,
    name,
    email,
    phone,
    company_name AS "companyName",
    notes,
    created_at AS "createdAt",
    updated_at AS "updatedAt"
  FROM vendors
  ORDER BY created_at DESC;
`;

export const SELECT_VENDOR_BY_ID = `
  SELECT
    id,
    name,
    email,
    phone,
    company_name AS "companyName",
    notes,
    created_at AS "createdAt",
    updated_at AS "updatedAt"
  FROM vendors
  WHERE id = $1;
`;

export const UPDATE_VENDOR_BY_ID = `
  UPDATE vendors
  SET
    name = COALESCE($2, name),
    email = COALESCE($3, email),
    phone = COALESCE($4, phone),
    company_name = COALESCE($5, company_name),
    notes = COALESCE($6, notes),
    updated_at = NOW()
  WHERE id = $1
  RETURNING
    id,
    name,
    email,
    phone,
    company_name AS "companyName",
    notes,
    created_at AS "createdAt",
    updated_at AS "updatedAt";
`;

export const DELETE_VENDOR_BY_ID = `
  DELETE FROM vendors
  WHERE id = $1;
`;