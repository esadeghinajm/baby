<?php

declare(strict_types=1);

namespace App\Services;

class SmsService
{
    private string $provider;
    private string $apiKey;

    public function __construct()
    {
        $this->provider = env('SMS_PROVIDER', 'kavenegar');
        $this->apiKey = env('SMS_API_KEY', '');
    }

    public function send(string $to, string $message, ?string $template = null, array $tokens = []): bool
    {
        if ($this->provider === 'kavenegar') {
            return $this->sendKavenegar($to, $message, $template, $tokens);
        }
        return $this->sendFarazSms($to, $message);
    }

    public function sendOtp(string $phone, string $code): bool
    {
        return $this->send($phone, "Your verification code: {$code}", 'otp', ['token' => $code]);
    }

    public function sendOrderStatus(string $phone, string $orderId, string $status, ?string $trackingCode = null): bool
    {
        $message = "Order #{$orderId} status: {$status}";
        if ($trackingCode) $message .= ". Tracking: {$trackingCode}";
        return $this->send($phone, $message);
    }

    private function sendKavenegar(string $to, string $message, ?string $template, array $tokens): bool
    {
        if (empty($this->apiKey)) return false;

        $params = ['receptor' => $to, 'message' => $message];
        if ($template) {
            $params['template'] = $template;
            foreach ($tokens as $k => $v) $params[$k] = $v;
        }

        $ch = curl_init("https://api.kavenegar.com/v1/{$this->apiKey}/verify/lookup.json");
        curl_setopt_array($ch, [
            CURLOPT_POST => true,
            CURLOPT_POSTFIELDS => http_build_query($params),
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_TIMEOUT => 15,
        ]);
        curl_exec($ch);
        $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);

        return $httpCode === 200;
    }

    private function sendFarazSms(string $to, string $message): bool
    {
        if (empty($this->apiKey)) return false;

        $ch = curl_init('https://api.farazsms.com/v1/send');
        curl_setopt_array($ch, [
            CURLOPT_POST => true,
            CURLOPT_POSTFIELDS => json_encode(['to' => $to, 'message' => $message]),
            CURLOPT_HTTPHEADER => [
                'Content-Type: application/json',
                "Authorization: Bearer {$this->apiKey}",
            ],
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_TIMEOUT => 15,
        ]);
        curl_exec($ch);
        $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);

        return $httpCode === 200;
    }
}
