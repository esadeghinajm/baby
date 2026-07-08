<?php

declare(strict_types=1);

namespace App\Services;

class PaymentService
{
    private string $merchantId;
    private string $baseUrl;
    private string $gateUrl;

    public function __construct()
    {
        $this->merchantId = env('ZARINPAL_MERCHANT_ID', 'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx');
        $sandbox = env('ZARINPAL_SANDBOX', true);

        if ($sandbox) {
            $this->baseUrl = 'https://sandbox.zarinpal.com/pg/rest/WebGate';
            $this->gateUrl = 'https://sandbox.zarinpal.com/pg/StartPay';
        } else {
            $this->baseUrl = 'https://www.zarinpal.com/pg/rest/WebGate';
            $this->gateUrl = 'https://www.zarinpal.com/pg/StartPay';
        }
    }

    public function requestPayment(int $amount, string $description, string $callbackUrl, ?string $mobile = null): array
    {
        $data = [
            'MerchantID' => $this->merchantId,
            'Amount' => $amount,
            'Description' => $description,
            'CallbackURL' => $callbackUrl,
        ];
        if ($mobile) $data['Mobile'] = $mobile;

        $ch = curl_init("{$this->baseUrl}/PaymentRequest.json");
        curl_setopt_array($ch, [
            CURLOPT_POST => true,
            CURLOPT_POSTFIELDS => json_encode($data),
            CURLOPT_HTTPHEADER => ['Content-Type: application/json'],
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_TIMEOUT => 30,
            CURLOPT_SSL_VERIFYPEER => false,
        ]);
        $response = curl_exec($ch);
        $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);

        if ($httpCode !== 200) {
            throw new \RuntimeException('ZarinPal connection failed');
        }

        $result = json_decode($response, true);

        if (($result['Status'] ?? 0) !== 100) {
            throw new \RuntimeException("ZarinPal error: {$result['Status']}");
        }

        return [
            'status' => $result['Status'],
            'authority' => $result['Authority'],
            'url' => "{$this->gateUrl}/{$result['Authority']}",
        ];
    }

    public function verifyPayment(string $authority, int $amount): bool
    {
        $data = [
            'MerchantID' => $this->merchantId,
            'Authority' => $authority,
            'Amount' => $amount,
        ];

        $ch = curl_init("{$this->baseUrl}/PaymentVerification.json");
        curl_setopt_array($ch, [
            CURLOPT_POST => true,
            CURLOPT_POSTFIELDS => json_encode($data),
            CURLOPT_HTTPHEADER => ['Content-Type: application/json'],
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_TIMEOUT => 30,
            CURLOPT_SSL_VERIFYPEER => false,
        ]);
        $response = curl_exec($ch);
        curl_close($ch);

        $result = json_decode($response, true);
        return ($result['Status'] ?? 0) === 100;
    }
}
