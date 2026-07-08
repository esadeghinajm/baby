<?php

declare(strict_types=1);

namespace App\Middleware;

use App\Core\Request;

class CorsMiddleware
{
    public function handle(Request $request): void
    {
        $origin = env('CORS_ORIGIN', '*');
        header("Access-Control-Allow-Origin: {$origin}");
        header('Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS');
        header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');
        header('Access-Control-Allow-Credentials: true');
    }
}
