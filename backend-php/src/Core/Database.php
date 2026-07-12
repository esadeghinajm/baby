<?php

declare(strict_types=1);

namespace App\Core;

use PDO;
use PDOException;

class Database
{
    private static ?PDO $instance = null;

    public static function connect(): PDO
    {
        if (self::$instance !== null) return self::$instance;

        $driver = env('DB_DRIVER', 'sqlite');

        try {
            if ($driver === 'sqlite') {
                $dbPath = dirname(__DIR__, 2) . '/' . (env('DB_PATH', 'database/data.sqlite'));
                $dir = dirname($dbPath);
                if (!is_dir($dir)) mkdir($dir, 0755, true);

                self::$instance = new PDO("sqlite:{$dbPath}");
                self::$instance->exec('PRAGMA journal_mode=WAL');
                self::$instance->exec('PRAGMA foreign_keys=ON');
            } else {
                $host = env('DB_HOST', 'localhost');
                $port = env('DB_PORT', '3306');
                $name = env('DB_NAME', 'baba');
                $user = env('DB_USER', 'root');
                $pass = env('DB_PASS', '');

                self::$instance = new PDO(
                    "mysql:host={$host};port={$port};dbname={$name};charset=utf8mb4",
                    $user,
                    $pass,
                    [PDO::MYSQL_ATTR_INIT_COMMAND => "SET NAMES utf8mb4"]
                );
            }

            self::$instance->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
            self::$instance->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
            self::$instance->setAttribute(PDO::ATTR_EMULATE_PREPARES, false);
        } catch (PDOException $e) {
            if (env('APP_DEBUG', false)) {
                json_error('Database connection failed: ' . $e->getMessage(), 500);
            } else {
                json_error('Internal server error', 500);
            }
        }

        return self::$instance;
    }

    public static function query(string $sql, array $params = []): \PDOStatement
    {
        $stmt = self::connect()->prepare($sql);
        $stmt->execute($params);
        return $stmt;
    }

    public static function fetch(string $sql, array $params = []): ?array
    {
        $result = self::query($sql, $params)->fetch();
        return $result ?: null;
    }

    public static function fetchAll(string $sql, array $params = []): array
    {
        return self::query($sql, $params)->fetchAll();
    }

    public static function insert(string $table, array $data): string
    {
        $columns = implode(', ', array_keys($data));
        $placeholders = implode(', ', array_fill(0, count($data), '?'));
        self::query("INSERT INTO {$table} ({$columns}) VALUES ({$placeholders})", array_values($data));
        return self::connect()->lastInsertId();
    }

    public static function update(string $table, array $data, string $where, array $whereParams = []): int
    {
        $sets = implode(', ', array_map(fn($k) => "{$k} = ?", array_keys($data)));
        self::query("UPDATE {$table} SET {$sets} WHERE {$where}", [...array_values($data), ...$whereParams]);
        return self::query("SELECT changes()")->fetchColumn();
    }

    public static function delete(string $table, string $where, array $params = []): int
    {
        self::query("DELETE FROM {$table} WHERE {$where}", $params);
        return self::query("SELECT changes()")->fetchColumn();
    }

    public static function runMigrations(): void
    {
        $db = self::connect();

        // Create migrations table
        $db->exec("CREATE TABLE IF NOT EXISTS migrations (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL UNIQUE,
            executed_at TEXT DEFAULT (datetime('now'))
        )");

        $migrationsDir = dirname(__DIR__, 2) . '/migrations';
        if (!is_dir($migrationsDir)) return;

        $files = glob($migrationsDir . '/*.sql');
        sort($files);

        $executed = $db->query("SELECT name FROM migrations")->fetchAll(PDO::FETCH_COLUMN);

        foreach ($files as $file) {
            $name = basename($file);
            if (in_array($name, $executed)) continue;

            $sql = file_get_contents($file);
            $db->exec($sql);
            $db->prepare("INSERT INTO migrations (name) VALUES (?)")->execute([$name]);

            echo "Migrated: {$name}\n";
        }
    }

    public static function seed(): void
    {
        $count = self::fetch("SELECT COUNT(*) as c FROM products")['c'] ?? 0;
        if ($count > 0) return;

        $products = [
            [
                'id' => 'prod-1', 'name' => 'Organic Muslin Swaddle Set',
                'name_fa' => 'ست قنداق موسلین ارگانیک',
                'description' => 'Ultra-soft, pre-washed muslin swaddles made from 100% GOTS-certified organic cotton.',
                'description_fa' => 'قنداق‌های فوق‌العاده نرم موسلین از پنبه ارگانیک با گواهی GOTS.',
                'price' => 850000, 'compare_price' => 1050000, 'stock' => 28,
                'images' => '[{"id":"img-1","url":"https://images.unsplash.com/photo-1522771930-78848d9293e8?w=800&q=80","alt":"Organic muslin swaddle"}]',
                'colors' => '[{"hex":"#f5e6d3","name":"Cream","name_fa":"کرم"},{"hex":"#d4c5a9","name":"Sand","name_fa":"شنی"}]',
                'category_id' => 'cat-1', 'age_stages' => '["0-3m","3-6m"]',
                'milestones' => '["tactile","sleeping"]',
                'tags' => '["swaddle","organic","cotton"]',
                'featured' => 1, 'new_arrival' => 0, 'created_at' => '2025-12-01T00:00:00Z',
            ],
            [
                'id' => 'prod-2', 'name' => 'Wooden Rainbow Stacker',
                'name_fa' => 'رنگین‌کمان چوبی چیدنی',
                'description' => 'Hand-crafted wooden rainbow stacker from sustainable European beechwood.',
                'description_fa' => 'رنگین‌کمان چوبی چیدنی دست‌ساز از چوب راش اروپایی.',
                'price' => 1200000, 'compare_price' => null, 'stock' => 15,
                'images' => '[{"id":"img-2","url":"https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=800&q=80","alt":"Wooden rainbow stacker"}]',
                'colors' => '[{"hex":"#a8c5a0","name":"Sage","name_fa":"مریم‌گلی"}]',
                'category_id' => 'cat-2', 'age_stages' => '["6-9m","9-12m"]',
                'milestones' => '["motor-skills","visual","tactile"]',
                'tags' => '["wooden","montessori","stacker"]',
                'featured' => 1, 'new_arrival' => 1, 'created_at' => '2026-03-15T00:00:00Z',
            ],
            [
                'id' => 'prod-3', 'name' => 'Silicone Weaning Set',
                'name_fa' => 'ست غذا خوری سیلیکونی',
                'description' => 'Complete weaning set with suction plate, divided tray, bowl, and silicone spoon.',
                'description_fa' => 'ست کامل غذاخوری شامل بشقاب مکنده، سینی تقسیم و قاشق سیلیکونی.',
                'price' => 680000, 'compare_price' => 820000, 'stock' => 3,
                'images' => '[{"id":"img-3","url":"https://images.unsplash.com/photo-1630393521839-a7a0dc5d6aed?w=800&q=80","alt":"Silicone weaning set"}]',
                'colors' => '[{"hex":"#f5c8b0","name":"Blush","name_fa":"صورتی"},{"hex":"#b5d0c0","name":"Mint","name_fa":"نعنایی"}]',
                'category_id' => 'cat-3', 'age_stages' => '["6-9m","9-12m"]',
                'milestones' => '["motor-skills","tactile"]',
                'tags' => '["feeding","silicone","weaning"]',
                'featured' => 1, 'new_arrival' => 0, 'created_at' => '2026-01-20T00:00:00Z',
            ],
            [
                'id' => 'prod-4', 'name' => 'Bamboo Sleep Sack 2.5 TOG',
                'name_fa' => 'کیف خواب بامبو ۲.۵ توگ',
                'description' => 'Ultra-soft bamboo viscose sleep sack with 2.5 TOG rating.',
                'description_fa' => 'کیف خواب فوق‌العاده نرم از ویسکوز بامبو با درجه ۲.۵ توگ.',
                'price' => 980000, 'compare_price' => null, 'stock' => 0,
                'images' => '[{"id":"img-4","url":"https://images.unsplash.com/photo-1595503241227-11b025502eb4?w=800&q=80","alt":"Bamboo sleep sack"}]',
                'colors' => '[{"hex":"#e8ddd0","name":"Natural","name_fa":"طبیعی"}]',
                'category_id' => 'cat-4', 'age_stages' => '["0-3m","3-6m","6-9m"]',
                'milestones' => '["sleeping"]',
                'tags' => '["sleep","bamboo","sack"]',
                'featured' => 0, 'new_arrival' => 0, 'created_at' => '2026-02-10T00:00:00Z',
            ],
            [
                'id' => 'prod-5', 'name' => 'Teething Silicone Necklace',
                'name_fa' => 'گردنبند سیلیکونی دندان‌گیری',
                'description' => 'Stylish, safe silicone teething necklace for parents.',
                'description_fa' => 'گردنبند دندان‌گیری سیلیکونی شیک و ایمن برای والدین.',
                'price' => 350000, 'compare_price' => null, 'stock' => 42,
                'images' => '[{"id":"img-5","url":"https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=800&q=80","alt":"Teething necklace"}]',
                'colors' => '[{"hex":"#e0c8b0","name":"Caramel","name_fa":"کارامل"},{"hex":"#c0b0a0","name":"Greige","name_fa":"گریژ"}]',
                'category_id' => 'cat-5', 'age_stages' => '["0-3m","3-6m","6-9m","9-12m"]',
                'milestones' => '["teething","tactile"]',
                'tags' => '["teething","silicone","accessory"]',
                'featured' => 0, 'new_arrival' => 1, 'created_at' => '2026-05-01T00:00:00Z',
            ],
            [
                'id' => 'prod-6', 'name' => 'Montessori Sensory Board',
                'name_fa' => 'تخته حسی مونته‌سوری',
                'description' => 'Handcrafted busy board with 8 sensory activities.',
                'description_fa' => 'تخته بازی دست‌ساز با ۸ فعالیت حسی.',
                'price' => 1450000, 'compare_price' => 1700000, 'stock' => 8,
                'images' => '[{"id":"img-6","url":"https://images.unsplash.com/photo-1598128558393-70ff21433be0?w=800&q=80","alt":"Montessori busy board"}]',
                'colors' => '[{"hex":"#c0b0a0","name":"Natural Wood","name_fa":"چوب طبیعی"}]',
                'category_id' => 'cat-2', 'age_stages' => '["6-9m","9-12m"]',
                'milestones' => '["motor-skills","tactile","visual"]',
                'tags' => '["montessori","sensory","busy-board"]',
                'featured' => 1, 'new_arrival' => 0, 'created_at' => '2026-03-01T00:00:00Z',
            ],
            [
                'id' => 'prod-7', 'name' => 'Knit Organic Bear Bonnet',
                'name_fa' => 'کلاه بافتنی خرسی ارگانیک',
                'description' => 'Hand-knit organic cotton bear bonnet with adorable ear details.',
                'description_fa' => 'کلاه خرسی بافتنی از پنبه ارگانیک با جزئیات گوش بامزه.',
                'price' => 420000, 'compare_price' => null, 'stock' => 20,
                'images' => '[{"id":"img-7","url":"https://images.unsplash.com/photo-1522771930-78848d9293e8?w=800&q=80","alt":"Bear bonnet"}]',
                'colors' => '[{"hex":"#f0e0d0","name":"Almond","name_fa":"بادامی"}]',
                'category_id' => 'cat-1', 'age_stages' => '["0-3m","3-6m","6-9m"]',
                'milestones' => '["tactile","visual"]',
                'tags' => '["knit","bonnet","organic","hat"]',
                'featured' => 0, 'new_arrival' => 1, 'created_at' => '2026-04-20T00:00:00Z',
            ],
            [
                'id' => 'prod-8', 'name' => 'Bamboo Hooded Towel Set',
                'name_fa' => 'ست حوله هودی بامبو',
                'description' => 'Ultra-plush bamboo hooded bath towel set.',
                'description_fa' => 'ست حوله هودی بامبو فوق‌العاده نرم.',
                'price' => 750000, 'compare_price' => 890000, 'stock' => 0,
                'images' => '[{"id":"img-8","url":"https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=800&q=80","alt":"Hooded towel set"}]',
                'colors' => '[{"hex":"#f5f0e8","name":"Cloud","name_fa":"ابری"}]',
                'category_id' => 'cat-5', 'age_stages' => '["0-3m","3-6m","6-9m","9-12m"]',
                'milestones' => '["tactile"]',
                'tags' => '["bath","bamboo","towel"]',
                'featured' => 0, 'new_arrival' => 0, 'created_at' => '2026-02-01T00:00:00Z',
            ],
            [
                'id' => 'prod-9', 'name' => 'Minimalist Gift Box - Newborn Essentials',
                'name_fa' => 'جعبه هدیه مینیمال - ملزومات نوزاد',
                'description' => 'Curated gift box with organic muslin swaddle, knit bonnet, silicone teether, and wooden rattle.',
                'description_fa' => 'جعبه هدیه انتخابی شامل قنداق موسلین، کلاه بافتنی، دندان‌گیر و جغجغه چوبی.',
                'price' => 2200000, 'compare_price' => 2650000, 'stock' => 10,
                'images' => '[{"id":"img-9","url":"https://images.unsplash.com/photo-1513889961551-628c1e5e2ee9?w=800&q=80","alt":"Gift box"}]',
                'colors' => '[]',
                'category_id' => 'cat-6', 'age_stages' => '["0-3m","3-6m"]',
                'milestones' => '["tactile","visual","auditory"]',
                'tags' => '["gift","box","newborn","essentials"]',
                'featured' => 1, 'new_arrival' => 1, 'created_at' => '2026-05-15T00:00:00Z',
            ],
            [
                'id' => 'prod-10', 'name' => 'Wooden Rattle & Teether Set',
                'name_fa' => 'ست جغجغه و دندان‌گیر چوبی',
                'description' => 'Set of three hand-carved wooden rattles with silicone teether rings.',
                'description_fa' => 'ست سه تایی جغجغه چوبی دست‌تراش با حلقه‌های دندان‌گیری سیلیکونی.',
                'price' => 550000, 'compare_price' => null, 'stock' => 25,
                'images' => '[{"id":"img-10","url":"https://images.unsplash.com/photo-1598128558393-70ff21433be0?w=800&q=80","alt":"Wooden rattle set"}]',
                'colors' => '[{"hex":"#d4a080","name":"Terracotta","name_fa":"سفالی"}]',
                'category_id' => 'cat-2', 'age_stages' => '["0-3m","3-6m","6-9m"]',
                'milestones' => '["auditory","tactile","motor-skills"]',
                'tags' => '["rattle","teether","wooden","set"]',
                'featured' => 0, 'new_arrival' => 0, 'created_at' => '2026-01-05T00:00:00Z',
            ],
        ];

        $insertSql = "INSERT INTO products (id, name, name_fa, description, description_fa, price, compare_price, stock, images, colors, category_id, age_stages, milestones, tags, featured, new_arrival, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";

        foreach ($products as $p) {
            self::query($insertSql, [
                $p['id'], $p['name'], $p['name_fa'], $p['description'], $p['description_fa'],
                $p['price'], $p['compare_price'], $p['stock'], $p['images'], $p['colors'],
                $p['category_id'], $p['age_stages'], $p['milestones'], $p['tags'],
                $p['featured'], $p['new_arrival'], $p['created_at'],
            ]);
        }

        $categories = [
            ['id' => 'cat-1', 'name' => 'Clothing & Swaddles', 'name_fa' => 'پوشاک و قنداق', 'slug' => 'clothing', 'order' => 1],
            ['id' => 'cat-2', 'name' => 'Wooden Toys', 'name_fa' => 'اسباب‌بازی چوبی', 'slug' => 'toys', 'order' => 2],
            ['id' => 'cat-3', 'name' => 'Feeding Essentials', 'name_fa' => 'لوازم تغذیه', 'slug' => 'feeding', 'order' => 3],
            ['id' => 'cat-4', 'name' => 'Nursery', 'name_fa' => 'اتاق کودک', 'slug' => 'nursery', 'order' => 4],
            ['id' => 'cat-5', 'name' => 'Bath & Care', 'name_fa' => 'حمام و مراقبت', 'slug' => 'bath', 'order' => 5],
            ['id' => 'cat-6', 'name' => 'Gift Sets', 'name_fa' => 'ست هدیه', 'slug' => 'gifts', 'order' => 6],
        ];

        $catSql = "INSERT INTO categories (id, name, name_fa, slug, image, sort_order) VALUES (?, ?, ?, ?, ?, ?)";
        foreach ($categories as $c) {
            self::query($catSql, [$c['id'], $c['name'], $c['name_fa'], $c['slug'], '', $c['order']]);
        }

        $discounts = [
            ['id' => 'disc-1', 'name' => 'Welcome 10% Off', 'scope' => 'global', 'type' => 'percentage', 'value' => 10, 'priority' => 1, 'active' => 1, 'permanent' => 1],
            ['id' => 'disc-2', 'name' => 'Wooden Toys Sale', 'scope' => 'category', 'type' => 'percentage', 'value' => 15, 'category_id' => 'cat-2', 'priority' => 2, 'active' => 1, 'permanent' => 0],
            ['id' => 'disc-3', 'name' => 'Swaddle Bundle', 'scope' => 'product', 'type' => 'fixed', 'value' => 100000, 'product_id' => 'prod-1', 'priority' => 3, 'active' => 1, 'permanent' => 1],
        ];

        $discSql = "INSERT INTO discounts (id, name, scope, type, value, category_id, product_id, priority, active, permanent) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
        foreach ($discounts as $d) {
            self::query($discSql, [$d['id'], $d['name'], $d['scope'], $d['type'], $d['value'], $d['category_id'] ?? null, $d['product_id'] ?? null, $d['priority'], $d['active'], $d['permanent']]);
        }

        echo "Database seeded successfully.\n";
    }
}
