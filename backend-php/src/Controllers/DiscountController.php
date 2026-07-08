<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Core\{Request, Database};

class DiscountController
{
    public function index(Request $request): void
    {
        $discounts = Database::fetchAll('SELECT * FROM discounts ORDER BY priority DESC');
        $discounts = array_map(function ($d) {
            $d['active'] = (bool) $d['active'];
            $d['permanent'] = (bool) $d['permanent'];
            $d['value'] = (int) $d['value'];
            $d['priority'] = (int) $d['priority'];
            return $d;
        }, $discounts);
        json_response(['discounts' => $discounts]);
    }

    public function store(Request $request): void
    {
        $data = $request->validate([
            'name' => ['required'],
            'scope' => ['required'],
            'type' => ['required'],
            'value' => ['required', 'numeric'],
        ]);

        $data['id'] = 'disc-' . uuid();
        $data['active'] = $request->input('active', true) ? 1 : 0;
        $data['permanent'] = $request->input('permanent', true) ? 1 : 0;
        $data['priority'] = $request->input('priority', 0);
        $data['category_id'] = $request->input('category_id');
        $data['product_id'] = $request->input('product_id');
        $data['start_date'] = $request->input('start_date');
        $data['end_date'] = $request->input('end_date');

        Database::insert('discounts', $data);
        json_response(Database::fetch('SELECT * FROM discounts WHERE id = ?', [$data['id']]), 201);
    }

    public function update(Request $request): void
    {
        $id = $request->param('id');
        $existing = Database::fetch('SELECT * FROM discounts WHERE id = ?', [$id]);
        if (!$existing) {
            json_error('Discount not found', 404);
        }

        $allowed = ['name', 'scope', 'type', 'value', 'priority', 'active', 'permanent', 'category_id', 'product_id', 'start_date', 'end_date'];
        $updates = [];
        foreach ($allowed as $field) {
            $value = $request->input($field);
            if ($value !== null) {
                if (in_array($field, ['active', 'permanent'])) {
                    $updates[$field] = $value ? 1 : 0;
                } else {
                    $updates[$field] = $value;
                }
            }
        }

        if (!empty($updates)) {
            Database::update('discounts', $updates, 'id = ?', [$id]);
        }

        json_response(Database::fetch('SELECT * FROM discounts WHERE id = ?', [$id]));
    }

    public function destroy(Request $request): void
    {
        $id = $request->param('id');
        $deleted = Database::delete('discounts', 'id = ?', [$id]);
        if ($deleted === 0) {
            json_error('Discount not found', 404);
        }
        json_response(['message' => 'Discount deleted'], 200);
    }
}
