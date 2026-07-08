<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Core\{Request, Database};
use App\Services\PaymentService;

class PaymentController
{
    public function request(Request $request): void
    {
        $data = $request->validate([
            'order_id' => ['required'],
            'amount' => ['required', 'numeric'],
        ]);

        $order = Database::fetch('SELECT * FROM orders WHERE id = ?', [$data['order_id']]);
        if (!$order) {
            json_error('Order not found', 404);
        }

        $payment = new PaymentService();
        $callbackUrl = $request->input('callback_url', env('APP_URL', 'http://localhost:3000') . '/payment/callback');

        try {
            $result = $payment->requestPayment(
                (int) $data['amount'],
                "Order #{$data['order_id']} - baba & babe",
                $callbackUrl,
                $request->input('mobile')
            );

            json_response([
                'authority' => $result['authority'],
                'url' => $result['url'],
            ]);
        } catch (\RuntimeException $e) {
            json_error($e->getMessage(), 502);
        }
    }

    public function verify(Request $request): void
    {
        $data = $request->validate([
            'authority' => ['required'],
            'amount' => ['required', 'numeric'],
        ]);

        $payment = new PaymentService();

        try {
            $verified = $payment->verifyPayment($data['authority'], (int) $data['amount']);
            json_response(['verified' => $verified]);
        } catch (\RuntimeException $e) {
            json_error($e->getMessage(), 502);
        }
    }
}
