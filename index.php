<?php
declare(strict_types=1);

/**
 * RutaFácil - Punto de entrada PHP
 * Sirve la interfaz principal HTML5 y permite persistencia mediante api/fleet.php
 */
header('Content-Type: text/html; charset=UTF-8');

$htmlPath = __DIR__ . '/index.html';
if (is_file($htmlPath)) {
    readfile($htmlPath);
    exit;
}

http_response_code(404);
echo 'No se encontró index.html';
