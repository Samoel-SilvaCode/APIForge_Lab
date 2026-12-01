<?php
header('Content-Type: text/xml; charset=utf-8');
libxml_use_internal_errors(true);
$xml = simplexml_load_string(file_get_contents('php://input'), 'SimpleXMLElement', LIBXML_NONET);
if ($xml === false) { http_response_code(400); exit; }
$a = $xml->xpath('//*[local-name()="a"]');
$b = $xml->xpath('//*[local-name()="b"]');
if (!$a || !$b) { http_response_code(400); exit; }
$r = (int)$a[0] + (int)$b[0];
echo '<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/"><soap:Body><SomarResponse><resultado>'.$r.'</resultado></SomarResponse></soap:Body></soap:Envelope>';
