-- =========================================
-- USERS
-- =========================================
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- =========================================
-- RFPs
-- =========================================
CREATE TABLE IF NOT EXISTS rfps (
  id UUID PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  budget NUMERIC,
  currency TEXT,
  delivery_by DATE,
  payment_terms TEXT,
  warranty_terms TEXT,

  status TEXT NOT NULL,
  created_by UUID REFERENCES users(id),

  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- =========================================
-- RFP LINE ITEMS
-- =========================================
CREATE TABLE IF NOT EXISTS rfp_line_items (
  id UUID PRIMARY KEY,
  rfp_id UUID REFERENCES rfps(id) ON DELETE CASCADE,

  description TEXT NOT NULL,
  quantity INT NOT NULL,
  unit TEXT,
  required_specs JSONB,

  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- =========================================
-- VENDORS
-- =========================================
CREATE TABLE IF NOT EXISTS vendors (
  id UUID PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  company_name TEXT,
  notes TEXT,

  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- =========================================
-- RFP - VENDOR INVITES (link table)
-- =========================================
CREATE TABLE IF NOT EXISTS rfp_vendor_invites (
  id UUID PRIMARY KEY,
  rfp_id UUID NOT NULL REFERENCES rfps(id) ON DELETE CASCADE,
  vendor_id UUID NOT NULL REFERENCES vendors(id) ON DELETE CASCADE,

  status TEXT NOT NULL, 
  sent_at TIMESTAMP,
  responded_at TIMESTAMP,

  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),

  UNIQUE (rfp_id, vendor_id)
);

-- =========================================
-- PROPOSALS (vendor responses)
-- =========================================
CREATE TABLE IF NOT EXISTS proposals (
  id UUID PRIMARY KEY,
  rfp_id UUID NOT NULL REFERENCES rfps(id) ON DELETE CASCADE,
  vendor_id UUID NOT NULL REFERENCES vendors(id) ON DELETE CASCADE,

  raw_text TEXT NOT NULL,  

  total_price NUMERIC,     
  currency TEXT,
  delivery_days INT,
  payment_terms TEXT,
  warranty_terms TEXT,

  ai_summary TEXT,              
  ai_score NUMERIC,               

  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
