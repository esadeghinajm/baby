<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Core\{Request, Database};
use App\Services\SmsService;

class AuthController
{
    private array $otpStore = [];

    public function sendOtp(Request $request): void
    {
        $data = $request->validate([
            'phone' => ['required'],
        ]);

        $phone = $data['phone'];
        $code = (string) random_int(100000, 999999);

        // Store OTP in memory (in production, use Redis or DB)
        $this->otpStore[$phone] = [
            'code' => $code,
            'expires' => time() + 300,
        ];

        // Send SMS
        $sms = new SmsService();
        $sms->sendOtp($phone, $code);

        // In development, return the code
        $response = ['message' => 'OTP sent'];
        if (env('APP_ENV', 'production') !== 'production') {
            $response['code'] = $code;
        }

        json_response($response);
    }

    public function verifyOtp(Request $request): void
    {
        $data = $request->validate([
            'phone' => ['required'],
            'code' => ['required'],
        ]);

        $phone = $data['phone'];
        $code = $data['code'];

        $stored = $this->otpStore[$phone] ?? null;
        if (!$stored) {
            json_error('No OTP sent to this number');
        }
        if (time() > $stored['expires']) {
            unset($this->otpStore[$phone]);
            json_error('OTP expired');
        }
        if ($stored['code'] !== $code) {
            json_error('Invalid code');
        }

        unset($this->otpStore[$phone]);

        // Find or create user
        $user = Database::fetch('SELECT * FROM users WHERE phone = ?', [$phone]);
        if (!$user) {
            $userId = 'user-' . uuid();
            Database::insert('users', [
                'id' => $userId,
                'phone' => $phone,
                'created_at' => date('c'),
            ]);
            $user = Database::fetch('SELECT * FROM users WHERE id = ?', [$userId]);
        }

        // Generate simple token (in production use JWT)
        $token = bin2hex(random_bytes(32));

        json_response([
            'message' => 'Verified',
            'token' => $token,
            'user' => $user,
        ]);
    }

    public function completeProfile(Request $request): void
    {
        $data = $request->validate([
            'user_id' => ['required'],
            'first_name' => ['required'],
            'last_name' => ['required'],
            'address' => ['required'],
        ]);

        $allowed = ['first_name', 'last_name', 'address', 'postal_code', 'child_name', 'child_gender', 'relationship'];
        $updates = [];
        foreach ($allowed as $field) {
            $value = $request->input($field);
            if ($value !== null) {
                $updates[$field] = $value;
            }
        }

        if (!empty($updates)) {
            Database::update('users', $updates, 'id = ?', [$data['user_id']]);
        }

        $user = Database::fetch('SELECT * FROM users WHERE id = ?', [$data['user_id']]);
        json_response($user);
    }
}
