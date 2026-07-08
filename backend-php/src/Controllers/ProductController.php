<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Core\{Request, Database};

class ProductController
{
    public function index(Request $request): void
    {
        $conditions = [];
        $params = [];

        $category = $request->input('category');
        if ($category) {
            $conditions[] = 'category_id = ?';
            $params[] = $category;
        }

        $ageStage = $request->input('age_stage');
        if ($ageStage) {
            $conditions[] = "age_stages LIKE ?";
            $params[] = "%{$ageStage}%";
        }

        $milestone = $request->input('milestone');
        if ($milestone) {
            $conditions[] = "milestones LIKE ?";
            $params[] = "%{$milestone}%";
        }

        $search = $request->input('search');
        if ($search) {
            $conditions[] = "(name LIKE ? OR name_fa LIKE ? OR description LIKE ?)";
            $searchParam = "%{$search}%";
            $params[] = $searchParam;
            $params[] = $searchParam;
            $params[] = $searchParam;
        }

        $minPrice = $request->input('min_price');
        if ($minPrice !== null) {
            $conditions[] = 'price >= ?';
            $params[] = (int) $minPrice;
        }

        $maxPrice = $request->input('max_price');
        if ($maxPrice !== null) {
            $conditions[] = 'price <= ?';
            $params[] = (int) $maxPrice;
        }

        $where = '';
        if (!empty($conditions)) {
            $where = 'WHERE ' . implode(' AND ', $conditions);
        }

        $sort = $request->input('sort', 'newest');
        $orderBy = 'created_at DESC';
        if ($sort === 'price_asc') $orderBy = 'price ASC';
        elseif ($sort === 'price_desc') $orderBy = 'price DESC';

        $products = Database::fetchAll("SELECT * FROM products {$where} ORDER BY {$orderBy}", $params);

        $products = array_map([$this, 'formatProduct'], $products);

        json_response(['products' => $products, 'total' => count($products)]);
    }

    public function show(Request $request): void
    {
        $product = Database::fetch('SELECT * FROM products WHERE id = ?', [$request->param('id')]);
        if (!$product) {
            json_error('Product not found', 404);
        }
        json_response($this->formatProduct($product));
    }

    public function store(Request $request): void
    {
        $data = $request->validate([
            'name' => ['required'],
            'price' => ['required', 'numeric'],
            'stock' => ['required', 'numeric'],
            'category_id' => ['required'],
        ]);

        $id = $request->input('id', uuid());
        $data['id'] = $id;
        $data['images'] = $request->input('images', '[]');
        $data['colors'] = $request->input('colors', '[]');
        $data['age_stages'] = $request->input('age_stages', '[]');
        $data['milestones'] = $request->input('milestones', '[]');
        $data['tags'] = $request->input('tags', '[]');
        $data['featured'] = $request->input('featured', 0) ? 1 : 0;
        $data['new_arrival'] = $request->input('new_arrival', 0) ? 1 : 0;
        $data['created_at'] = date('c');

        Database::insert('products', $data);
        json_response(Database::fetch('SELECT * FROM products WHERE id = ?', [$id]), 201);
    }

    public function update(Request $request): void
    {
        $id = $request->param('id');
        $existing = Database::fetch('SELECT * FROM products WHERE id = ?', [$id]);
        if (!$existing) {
            json_error('Product not found', 404);
        }

        $allowed = ['name', 'name_fa', 'description', 'description_fa', 'price', 'compare_price', 'stock', 'images', 'colors', 'category_id', 'age_stages', 'milestones', 'tags', 'material', 'material_fa', 'featured', 'new_arrival'];
        $updates = [];
        foreach ($allowed as $field) {
            $value = $request->input($field);
            if ($value !== null) {
                $updates[$field] = $value;
            }
        }

        if (!empty($updates)) {
            Database::update('products', $updates, 'id = ?', [$id]);
        }

        json_response(Database::fetch('SELECT * FROM products WHERE id = ?', [$id]));
    }

    public function destroy(Request $request): void
    {
        $id = $request->param('id');
        $deleted = Database::delete('products', 'id = ?', [$id]);
        if ($deleted === 0) {
            json_error('Product not found', 404);
        }
        json_response(['message' => 'Product deleted'], 200);
    }

    private function formatProduct(array $product): array
    {
        $product['images'] = json_decode($product['images'] ?? '[]', true) ?: [];
        $product['colors'] = json_decode($product['colors'] ?? '[]', true) ?: [];
        $product['age_stages'] = json_decode($product['age_stages'] ?? '[]', true) ?: [];
        $product['milestones'] = json_decode($product['milestones'] ?? '[]', true) ?: [];
        $product['sensory_milestones'] = $product['milestones'];
        $product['tags'] = json_decode($product['tags'] ?? '[]', true) ?: [];
        unset($product['milestones']);
        $product['featured'] = (bool) $product['featured'];
        $product['new_arrival'] = (bool) $product['new_arrival'];
        $product['compare_price'] = $product['compare_price'] ? (int) $product['compare_price'] : null;
        $product['price'] = (int) $product['price'];
        $product['stock'] = (int) $product['stock'];
        return $product;
    }
}
