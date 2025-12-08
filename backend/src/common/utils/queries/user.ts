export const SELECT_USER_BY_ID = `
  SELECT id
  FROM users
  WHERE id = $1
`;

export const INSERT_USER = `
  INSERT INTO users (id, email, name)
  VALUES ($1, $2, $3)
`;
