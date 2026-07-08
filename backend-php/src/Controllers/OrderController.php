<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Core\{Request, Database};
use App\Services\DiscountEngine;

class OrderController
{
    public function index(Request $request): void
    {
        $orders = Database::fetchAll('SELECT * FROM orders ORDER BY created_at DESC');
        foreach ($orders as &$order) {
            $order['items'] = json_decode($order['items'] ?? '[]', true) ?: [];
            $order['total'] = (int) $order['total'];
            $order['discount'] = (int) $order['discount'];
            $order['final_total'] = (int) $order['final_total'];
        }
        json_response(['orders' => $orders]);
    }

    public function show(Request $request): void
    {
        $order = Database::fetch('SELECT * FROM orders WHERE id = ?', [$request->param('id')]);
        if (!$order) {
            json_error('Order not found', 404);
        }
        $order['items'] = json_decode($order['items'] ?? '[]', true) ?: [];
        $order['total'] = (int) $order['total'];
        $order['discount'] = (int) $order['discount'];
        $order['final_total'] = (int) $order['final_total'];
        json_response($order);
    }

    public function store(Request $request): void
    {
        $data = $request->validate([
            'items' => ['required'],
            'shipping_address' => ['required'],
            'postal_code' => ['required'],
        ]);

        $items = $request->input('items');
        if (!is_array($items) || empty($items)) {
            json_error('Items must be a non-empty array');
        }

        $subtotal = 0;
        foreach ($items as &$item) {
            $product = Database::fetch('SELECT * FROM products WHERE id = ?', [$item['product_id']]);
            if (!$product) {
                json_error("Product {$item['product_id']} not found");
            }
            $price = $item['price'] ?? (int) $product['price'];
            $item['price'] = $price;
            $subtotal += $price * ($item['quantity'] ?? 1);
        }

        $discountEngine = new DiscountEngine();
        $discountAmount = 0;
        $discountId = $request->input('discount_id');
        if ($discountId) {
            $discount = Database::fetch('SELECT * FROM discounts WHERE id = ? AND active = 1', [$discountId]);
            if ($discount) {
                $discountAmount = $discountEngine->calculateDiscountAmount($subtotal, $discount);
            }
        }

        $finalTotal = $subtotal - $discountAmount;
        $orderId = 'ord-' . uuid();

        // Deduct stock
        foreach ($items as $item) {
            Database::query(
                'UPDATE products SET stock = MAX(0, stock - ?) WHERE id = ?',
                [$item['quantity'] ?? 1, $item['product_id']]
            );
        }

        Database::insert('orders', [
            'id' => $orderId,
            'items' => json_encode($items, JSON_UNESCAPED_UNICODE),
            'total' => $subtotal,
            'discount' => $discountAmount,
            'final_total' => $finalTotal,
            'status' => 'pending-payment',
            'shipping_address' => $data['shipping_address'],
            'postal_code' => $data['postal_code'],
            'notes' => $request->input('notes', ''),
            'created_at' => date('c'),
            'updated_at' => date('c'),
        ]);

        $order = Database::fetch('SELECT * FROM orders WHERE id = ?', [$orderId]);
        $order['items'] = json_decode($order['items'], true);
        $order['total'] = (int) $order['total'];
        $order['discount'] = (int) $order['discount'];
        $order['final_total'] = (int) $order['final_total'];

        json_response($order, 201);
    }

    public function updateStatus(Request $request): void
    {
        $id = $request->param('id');
        $status = $request->input('status');
        $trackingCode = $request->input('tracking_code');

        $validStatuses = ['pending-payment', 'processing', 'shipped', 'delivered', 'cancelled', 'returned'];
        if (!in_array($status, $validStatuses)) {
            json_error('Invalid status. Allowed: ' . implode(', ', $validStatuses));
        }

        $existing = Database::fetch('SELECT * FROM orders WHERE id = ?', [$id]);
        if (!$existing) {
            json_error('Order not found', 404);
        }

        $updates = ['status' => $status, 'updated_at' => date('c')];
        if ($trackingCode) {
            $updates['tracking_code'] = $trackingCode;
        }

        Database::update('orders', $updates, 'id = ?', [$id]);
        $order = Database::fetch('SELECT * FROM orders WHERE id = ?', [$id]);
        $order['items'] = json_decode($order['items'] ?? '[]', true) ?: [];
        $order['total'] = (int) $order['total'];
        $order['discount'] = (int) $order['discount'];
        $order['final_total'] = (int) $order['final_total'];

        json_response($order);
    }
}
