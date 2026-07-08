<?php

declare(strict_types=1);

error_reporting(E_ALL);
ini_set('display_errors', '0');

// Autoloader
spl_autoload_register(function (string $class) {
    $prefix = 'App\\';
    $baseDir = dirname(__DIR__) . '/src/';

    if (str_starts_with($class, $prefix)) {
        $relativeClass = substr($class, strlen($prefix));
        $file = $baseDir . str_replace('\\', '/', $relativeClass) . '.php';
        if (file_exists($file)) {
            require_once $file;
        }
    }
});

// Load helpers
require_once dirname(__DIR__) . '/src/Helpers/functions.php';

use App\Core\{Router, Request, Database};
use App\Controllers\{
    ProductController,
    CategoryController,
    OrderController,
    DiscountController,
    AuthController,
    NotificationController,
    TicketController,
    PaymentController
};

// Parse CORS
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

// Handle migration command
if (PHP_SAPI === 'cli' && isset($argv[1]) && $argv[1] === '--migrate') {
    Database::runMigrations();
    Database::seed();
    echo "Done.\n";
    exit;
}

$router = new Router();
$request = new Request();

// Health
$router->get('/api/health', function () {
    json_response(['status' => 'ok', 'timestamp' => date('c')]);
});

// Products
$router->get('/api/products', [ProductController::class, 'index']);
$router->get('/api/products/{id}', [ProductController::class, 'show']);
$router->post('/api/products', [ProductController::class, 'store']);
$router->put('/api/products/{id}', [ProductController::class, 'update']);
$router->patch('/api/products/{id}', [ProductController::class, 'update']);
$router->delete('/api/products/{id}', [ProductController::class, 'destroy']);

// Categories
$router->get('/api/categories', [CategoryController::class, 'index']);
$router->get('/api/categories/{id}', [CategoryController::class, 'show']);
$router->post('/api/categories', [CategoryController::class, 'store']);
$router->put('/api/categories/{id}', [CategoryController::class, 'update']);
$router->patch('/api/categories/{id}', [CategoryController::class, 'update']);
$router->delete('/api/categories/{id}', [CategoryController::class, 'destroy']);

// Orders
$router->get('/api/orders', [OrderController::class, 'index']);
$router->get('/api/orders/{id}', [OrderController::class, 'show']);
$router->post('/api/orders', [OrderController::class, 'store']);
$router->patch('/api/orders/{id}/status', [OrderController::class, 'updateStatus']);

// Discounts
$router->get('/api/discounts', [DiscountController::class, 'index']);
$router->post('/api/discounts', [DiscountController::class, 'store']);
$router->put('/api/discounts/{id}', [DiscountController::class, 'update']);
$router->patch('/api/discounts/{id}', [DiscountController::class, 'update']);
$router->delete('/api/discounts/{id}', [DiscountController::class, 'destroy']);

// Auth
$router->post('/api/auth/send-otp', [AuthController::class, 'sendOtp']);
$router->post('/api/auth/verify-otp', [AuthController::class, 'verifyOtp']);
$router->post('/api/auth/complete-profile', [AuthController::class, 'completeProfile']);

// Notifications
$router->get('/api/notifications', [NotificationController::class, 'index']);
$router->post('/api/notifications', [NotificationController::class, 'store']);

// Tickets
$router->get('/api/tickets', [TicketController::class, 'index']);
$router->post('/api/tickets', [TicketController::class, 'store']);

// Payment
$router->post('/api/payment/request', [PaymentController::class, 'request']);
$router->post('/api/payment/verify', [PaymentController::class, 'verify']);

// Auto-run migrations on first request (if needed)
try {
    Database::connect();
    Database::runMigrations();
} catch (\Throwable $e) {
    // Silently handle - migrations will run on next request
}

// Dispatch
$router->dispatch($request);
