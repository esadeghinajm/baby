CREATE TABLE IF NOT EXISTS products (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    name_fa TEXT DEFAULT '',
    description TEXT DEFAULT '',
    description_fa TEXT DEFAULT '',
    price INTEGER NOT NULL DEFAULT 0,
    compare_price INTEGER DEFAULT NULL,
    stock INTEGER NOT NULL DEFAULT 0,
    images TEXT DEFAULT '[]',
    colors TEXT DEFAULT '[]',
    material TEXT DEFAULT '',
    material_fa TEXT DEFAULT '',
    care_instructions TEXT DEFAULT '',
    care_instructions_fa TEXT DEFAULT '',
    category_id TEXT NOT NULL,
    age_stages TEXT DEFAULT '[]',
    milestones TEXT DEFAULT '[]',
    tags TEXT DEFAULT '[]',
    featured INTEGER DEFAULT 0,
    new_arrival INTEGER DEFAULT 0,
    created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS categories (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    name_fa TEXT DEFAULT '',
    description TEXT DEFAULT '',
    description_fa TEXT DEFAULT '',
    slug TEXT NOT NULL,
    image TEXT DEFAULT '',
    parent_id TEXT DEFAULT NULL,
    sort_order INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS orders (
    id TEXT PRIMARY KEY,
    user_id TEXT DEFAULT '',
    items TEXT NOT NULL DEFAULT '[]',
    total INTEGER NOT NULL DEFAULT 0,
    discount INTEGER DEFAULT 0,
    final_total INTEGER NOT NULL DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'pending-payment',
    tracking_code TEXT DEFAULT NULL,
    shipping_address TEXT NOT NULL DEFAULT '',
    postal_code TEXT DEFAULT '',
    notes TEXT DEFAULT '',
    created_at TEXT DEFAULT (datetime('now')),
    updated_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS discounts (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    scope TEXT NOT NULL DEFAULT 'global',
    type TEXT NOT NULL DEFAULT 'percentage',
    value INTEGER NOT NULL DEFAULT 0,
    category_id TEXT DEFAULT NULL,
    product_id TEXT DEFAULT NULL,
    start_date TEXT DEFAULT NULL,
    end_date TEXT DEFAULT NULL,
    permanent INTEGER DEFAULT 1,
    priority INTEGER DEFAULT 0,
    active INTEGER DEFAULT 1
);

CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    phone TEXT NOT NULL UNIQUE,
    first_name TEXT DEFAULT '',
    last_name TEXT DEFAULT '',
    address TEXT DEFAULT '',
    postal_code TEXT DEFAULT '',
    child_name TEXT DEFAULT '',
    child_gender TEXT DEFAULT 'neutral',
    relationship TEXT DEFAULT '',
    created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS out_of_stock_notifications (
    id TEXT PRIMARY KEY,
    product_id TEXT NOT NULL,
    phone TEXT NOT NULL,
    created_at TEXT DEFAULT (datetime('now')),
    notified INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS support_tickets (
    id TEXT PRIMARY KEY,
    user_id TEXT DEFAULT '',
    subject TEXT NOT NULL,
    message TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'open',
    created_at TEXT DEFAULT (datetime('now')),
    updated_at TEXT DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_stock ON products(stock);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_user ON orders(user_id);
CREATE INDEX IF NOT EXISTS idx_notifications_product ON out_of_stock_notifications(product_id);
CREATE INDEX IF NOT EXISTS idx_users_phone ON users(phone);
