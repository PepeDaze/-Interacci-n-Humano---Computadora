<?php
declare(strict_types=1);

$dataFile = __DIR__ . '/../data/fleet.json';
$range = $_GET['range'] ?? '7d';
if (!in_array($range, ['today', '7d', 'month'], true)) {
    $range = '7d';
}

$raw = is_file($dataFile) ? file_get_contents($dataFile) : '{}';
$data = json_decode($raw ?: '{}', true);
$routes = $data['reports'][$range]['routes'] ?? [];

header('Content-Type: text/csv; charset=UTF-8');
header('Content-Disposition: attachment; filename="rutafacil_reporte_' . $range . '.csv"');

$output = fopen('php://output', 'w');
// BOM para Excel en español
fwrite($output, "\xEF\xBB\xBF");

fputcsv($output, [
    'Código',
    'Ruta',
    'Corredor',
    'Unidades',
    'Pasajeros',
    'Retraso Promedio (min)',
    'Puntualidad (%)',
    'Estado',
]);

foreach ($routes as $row) {
    fputcsv($output, [
        $row['code'] ?? '',
        $row['name'] ?? '',
        $row['corridor'] ?? '',
        $row['units'] ?? 0,
        $row['passengers'] ?? 0,
        $row['avgDelayMin'] ?? 0,
        $row['punctualityPct'] ?? 0,
        $row['statusLabel'] ?? '',
    ]);
}

fclose($output);
exit;
