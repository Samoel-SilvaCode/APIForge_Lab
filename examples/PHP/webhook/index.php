<?php
header('Content-Type: application/json');
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { http_response_code(405); exit; }
$evento = json_decode(file_get_contents('php://input'), true);
if (empty($evento['id'])) { http_response_code(400); exit; }
echo json_encode(['recebido'=>true,'tipo'=>$evento['type'] ?? null]);
