<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Core\{Request, Database};

class NotificationController
{
    public function store(Request $request): void
    {
        $data = $request->validate([
            'product_id' => ['required'],
            'phone' => ['required'],
        ]);

        $notification = [
            'id' => 'notif-' . uuid(),
            'product_id' => $data['product_id'],
            'phone' => $data['phone'],
            'created_at' => date('c'),
            'notified' => 0,
        ];

        Database::insert('out_of_stock_notifications', $notification);
        json_response($notification, 201);
    }

    public function index(Request $request): void
    {
        $notifications = Database::fetchAll('SELECT * FROM out_of_stock_notifications ORDER BY created_at DESC');
        foreach ($notifications as &$n) {
            $n['notified'] = (bool) $n['notified'];
        }
        json_response(['notifications' => $notifications]);
    }
}
