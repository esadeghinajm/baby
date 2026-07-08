<?php

declare(strict_types=1);

namespace App\Core;

class Request
{
    private array $body;
    private array $query;
    private array $params;
    private array $files;

    public function __construct()
    {
        $this->body = [];
        $this->query = $_GET;
        $this->params = [];
        $this->files = $_FILES;

        $contentType = $_SERVER['CONTENT_TYPE'] ?? '';
        $method = $this->method();

        if (in_array($method, ['POST', 'PUT', 'PATCH', 'DELETE'])) {
            if (str_contains($contentType, 'application/json')) {
                $raw = file_get_contents('php://input');
                $decoded = json_decode($raw, true);
                $this->body = is_array($decoded) ? $decoded : [];
            } elseif (str_contains($contentType, 'multipart/form-data')) {
                $this->body = $_POST;
            } else {
                parse_str(file_get_contents('php://input'), $this->body);
            }
        }
    }

    public function method(): string
    {
        $method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
        if ($method === 'POST') {
            $override = $this->header('X-HTTP-Method-Override');
            if ($override) return strtoupper($override);
        }
        return strtoupper($method);
    }

    public function path(): string
    {
        $path = $_SERVER['REQUEST_URI'] ?? '/';
        $pos = strpos($path, '?');
        if ($pos !== false) $path = substr($path, 0, $pos);
        return '/' . trim(urldecode($path), '/');
    }

    public function header(string $key, ?string $default = null): ?string
    {
        $key = 'HTTP_' . strtoupper(str_replace('-', '_', $key));
        return $_SERVER[$key] ?? $default;
    }

    public function input(string $key, mixed $default = null): mixed
    {
        return $this->body[$key] ?? $this->query[$key] ?? $default;
    }

    public function all(): array
    {
        return array_merge($this->query, $this->body);
    }

    public function param(string $key, mixed $default = null): mixed
    {
        return $this->params[$key] ?? $default;
    }

    public function setParams(array $params): void
    {
        $this->params = $params;
    }

    public function file(string $key): ?array
    {
        return $this->files[$key] ?? null;
    }

    public function validate(array $rules): array
    {
        $errors = [];
        $data = $this->all();

        foreach ($rules as $field => $rule) {
            $value = $data[$field] ?? null;

            if (in_array('required', $rule) && ($value === null || $value === '')) {
                $errors[$field][] = "{$field} is required";
                continue;
            }

            if ($value === null) continue;

            if (in_array('numeric', $rule) && !is_numeric($value)) {
                $errors[$field][] = "{$field} must be numeric";
            }
            if (in_array('email', $rule) && !filter_var($value, FILTER_VALIDATE_EMAIL)) {
                $errors[$field][] = "{$field} must be a valid email";
            }
            if (in_array('phone', $rule) && !preg_match('/^09\d{9}$/', (string)$value)) {
                $errors[$field][] = "{$field} must be a valid phone number";
            }
        }

        if (!empty($errors)) {
            json_error('Validation failed', 422, ['errors' => $errors]);
        }

        return $data;
    }
}
