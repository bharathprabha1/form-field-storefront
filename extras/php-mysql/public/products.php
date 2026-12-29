<?php
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    header('Allow: GET');
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}
$q = $_GET['q'] ?? '';
$sort = $_GET['sort'] ?? 'name';
if (!is_string($q) || strlen($q) > 120 || !is_string($sort)) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid query']);
    exit;
}
$orders = ['name' => 'name ASC', 'low' => 'price ASC', 'high' => 'price DESC'];
if (!isset($orders[$sort])) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid sort']);
    exit;
}
try {
    $pdo = new PDO(
        'mysql:host=' . getenv('DB_HOST') . ';dbname=' . getenv('DB_NAME') . ';charset=utf8mb4',
        getenv('DB_USER'), getenv('DB_PASSWORD'),
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_EMULATE_PREPARES => false]
    );
    $stmt = $pdo->prepare('SELECT id, name, category, price, detail FROM products WHERE LOCATE(:q, name) > 0 OR LOCATE(:q2, category) > 0 ORDER BY ' . $orders[$sort] . ' LIMIT 100');
    $stmt->execute(['q' => $q, 'q2' => $q]);
    $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);
    foreach ($rows as &$row) { $row['price'] = (float) $row['price']; }
    unset($row);
    echo json_encode($rows, JSON_THROW_ON_ERROR);
} catch (Throwable $error) {
    error_log('Catalogue lookup failed: ' . $error->getMessage());
    http_response_code(503);
    echo json_encode(['error' => 'Catalogue unavailable']);
}
