<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=UTF-8');

$dataFile = __DIR__ . '/../data/fleet.json';

if (!is_file($dataFile)) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Archivo de datos no encontrado.'], JSON_UNESCAPED_UNICODE);
    exit;
}

function readFleetData(string $path): array {
    $raw = file_get_contents($path);
    $decoded = json_decode($raw ?: '{}', true);
    if (!is_array($decoded)) {
        return ['resolvedTodayBase' => 14, 'units' => [], 'routes' => [], 'alerts' => [], 'reports' => []];
    }
    return $decoded;
}

function writeFleetData(string $path, array $data): bool {
    $encoded = json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
    if ($encoded === false) {
        return false;
    }
    return file_put_contents($path, $encoded, LOCK_EX) !== false;
}

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if ($method === 'GET') {
    echo json_encode([
        'ok' => true,
        'backend' => 'php',
        'data' => readFleetData($dataFile),
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

if ($method !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Método no permitido.'], JSON_UNESCAPED_UNICODE);
    exit;
}

$input = json_decode(file_get_contents('php://input') ?: '{}', true);
if (!is_array($input) || empty($input['action'])) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Solicitud inválida.'], JSON_UNESCAPED_UNICODE);
    exit;
}

$action = (string)$input['action'];
$data = readFleetData($dataFile);

switch ($action) {
    case 'create_route':
        $name = trim((string)($input['name'] ?? ''));
        $endpoints = trim((string)($input['endpoints'] ?? ''));
        $activeUnits = max(1, (int)($input['activeUnits'] ?? 4));
        $intervalMinutes = max(2, (int)($input['intervalMinutes'] ?? 8));

        if ($name === '' || $endpoints === '') {
            http_response_code(400);
            echo json_encode(['ok' => false, 'error' => 'Nombre y corredor requeridos.'], JSON_UNESCAPED_UNICODE);
            exit;
        }

        $newRoute = [
            'id' => 'r-' . time(),
            'shortcutIndex' => count($data['routes'] ?? []) + 1,
            'name' => $name,
            'endpoints' => $endpoints,
            'status' => 'normal',
            'activeUnits' => $activeUnits,
            'intervalMinutes' => $intervalMinutes,
            'svgPath' => 'M 100 350 Q 290 250 470 220 T 680 150',
        ];
        $data['routes'][] = $newRoute;
        break;

    case 'update_route':
        $routeId = (string)($input['id'] ?? '');
        $status = ($input['status'] ?? 'normal') === 'desvio' ? 'desvio' : 'normal';
        $interval = max(2, (int)($input['intervalMinutes'] ?? 8));
        $detourNote = trim((string)($input['detourNote'] ?? ''));

        foreach ($data['routes'] as &$route) {
            if (($route['id'] ?? '') === $routeId) {
                $route['status'] = $status;
                $route['intervalMinutes'] = $interval;
                if ($status === 'desvio') {
                    $route['detourNote'] = $detourNote !== '' ? $detourNote : 'Desvío operativo activo';
                } else {
                    unset($route['detourNote']);
                }
            }
        }
        unset($route);
        break;

    case 'register_unit':
        $economicRaw = trim((string)($input['economicNumber'] ?? ''));
        $plate = trim((string)($input['plate'] ?? 'A-000-VER'));
        $operator = trim((string)($input['operator'] ?? ''));
        $routeName = trim((string)($input['routeName'] ?? 'Ruta 01 · Barra Norte'));

        if ($economicRaw === '' || $operator === '') {
            http_response_code(400);
            echo json_encode(['ok' => false, 'error' => 'Número económico y operador requeridos.'], JSON_UNESCAPED_UNICODE);
            exit;
        }

        $cleanNum = preg_replace('/^U-/i', '', $economicRaw);
        $newUnit = [
            'id' => 'U-' . $cleanNum,
            'economicNumber' => $cleanNum,
            'plate' => $plate !== '' ? $plate : 'A-000-VER',
            'operator' => $operator,
            'shift' => 'Turno Matutino',
            'routeName' => $routeName,
            'corridor' => 'Terminal Centro Tuxpan',
            'speedKmh' => 38,
            'lastGps' => 'Hace 5 seg',
            'status' => 'en-ruta',
            'passengers' => 12,
            'mapPosition' => ['x' => 52, 'y' => 40],
        ];
        array_unshift($data['units'], $newUnit);
        break;

    case 'dispatch_unit':
        $unitId = (string)($input['unitId'] ?? '');
        $routeName = trim((string)($input['routeName'] ?? ''));

        foreach ($data['units'] as &$unit) {
            if (($unit['id'] ?? '') === $unitId) {
                if ($routeName !== '') {
                    $unit['routeName'] = $routeName;
                }
                $unit['status'] = 'en-ruta';
                $unit['speedKmh'] = (!empty($unit['speedKmh']) && $unit['speedKmh'] > 0) ? $unit['speedKmh'] : 35;
                $unit['lastGps'] = 'Hace 2 seg';
            }
        }
        unset($unit);
        break;

    case 'resolve_alert':
        $alertId = (string)($input['alertId'] ?? '');
        foreach ($data['alerts'] as &$alert) {
            if (($alert['id'] ?? '') === $alertId) {
                $alert['category'] = 'resueltas';
                $alert['unread'] = false;
            }
        }
        unset($alert);
        break;

    case 'mark_alerts_read':
        foreach ($data['alerts'] as &$alert) {
            $alert['unread'] = false;
        }
        unset($alert);
        break;

    default:
        http_response_code(400);
        echo json_encode(['ok' => false, 'error' => 'Acción desconocida.'], JSON_UNESCAPED_UNICODE);
        exit;
}

if (!writeFleetData($dataFile, $data)) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'No se pudo guardar en fleet.json.'], JSON_UNESCAPED_UNICODE);
    exit;
}

echo json_encode([
    'ok' => true,
    'backend' => 'php',
    'data' => $data,
], JSON_UNESCAPED_UNICODE);
