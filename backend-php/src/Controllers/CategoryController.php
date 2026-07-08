<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Core\{Request, Database};

class CategoryController
{
    public function index(Request $request): void
    {
        $categories = Database::fetchAll('SELECT * FROM categories ORDER BY sort_order ASC');
        foreach ($categories as &$cat) {
            $cat['parent_id'] = $cat['parent_id'] ?: null;
        }
        json_response(['categories' => $categories]);
    }

    public function show(Request $request): void
    {
        $category = Database::fetch('SELECT * FROM categories WHERE id = ?', [$request->param('id')]);
        if (!$category) {
            json_error('Category not found', 404);
        }
        $category['parent_id'] = $category['parent_id'] ?: null;
        json_response($category);
    }

    public function store(Request $request): void
    {
        $data = $request->validate([
            'name' => ['required'],
            'slug' => ['required'],
        ]);

        $data['id'] = $request->input('id', 'cat-' . uuid());
        $data['image'] = $request->input('image', '');
        $data['sort_order'] = $request->input('sort_order', 0);
        $data['parent_id'] = $request->input('parent_id');

        Database::insert('categories', $data);
        json_response(Database::fetch('SELECT * FROM categories WHERE id = ?', [$data['id']]), 201);
    }

    public function update(Request $request): void
    {
        $id = $request->param('id');
        $existing = Database::fetch('SELECT * FROM categories WHERE id = ?', [$id]);
        if (!$existing) {
            json_error('Category not found', 404);
        }

        $allowed = ['name', 'name_fa', 'description', 'description_fa', 'slug', 'image', 'sort_order', 'parent_id'];
        $updates = [];
        foreach ($allowed as $field) {
            $value = $request->input($field);
            if ($value !== null) {
                $updates[$field] = $value;
            }
        }

        if (!empty($updates)) {
            Database::update('categories', $updates, 'id = ?', [$id]);
        }

        json_response(Database::fetch('SELECT * FROM categories WHERE id = ?', [$id]));
    }

    public function destroy(Request $request): void
    {
        $id = $request->param('id');
        $deleted = Database::delete('categories', 'id = ?', [$id]);
        if ($deleted === 0) {
            json_error('Category not found', 404);
        }
        json_response(['message' => 'Category deleted'], 200);
    }
}
