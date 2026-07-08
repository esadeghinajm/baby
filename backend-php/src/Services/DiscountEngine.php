<?php

declare(strict_types=1);

namespace App\Services;

use App\Core\Database;

class DiscountEngine
{
    public function getApplicableDiscount(string $productId, string $categoryId): ?array
    {
        $discounts = Database::fetchAll(
            "SELECT * FROM discounts WHERE active = 1 AND (scope = 'global' OR (scope = 'product' AND product_id = ?) OR (scope = 'category' AND category_id = ?)) ORDER BY priority DESC",
            [$productId, $categoryId]
        );

        foreach ($discounts as $discount) {
            if (!$discount['permanent']) {
                $now = date('c');
                if ($discount['start_date'] && $now < $discount['start_date']) continue;
                if ($discount['end_date'] && $now > $discount['end_date']) continue;
            }
            return $discount;
        }

        return null;
    }

    public function applyDiscount(int $price, array $discount, int $quantity = 1): int
    {
        $total = $price * $quantity;

        if ($discount['type'] === 'percentage') {
            return (int) round($total * (1 - $discount['value'] / 100));
        }

        return max(0, $total - ($discount['value'] * $quantity));
    }

    public function calculateDiscountAmount(int $price, array $discount, int $quantity = 1): int
    {
        $total = $price * $quantity;
        $discountedTotal = $this->applyDiscount($price, $discount, $quantity);
        return $total - $discountedTotal;
    }
}
