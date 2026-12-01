<?php
require 'vendor/autoload.php';
use Ratchet\MessageComponentInterface;
use Ratchet\ConnectionInterface;
class EchoServer implements MessageComponentInterface {
    public function onOpen(ConnectionInterface $conn) {}
    public function onMessage(ConnectionInterface $from, $msg) {
        $from->send('Echo: ' . $msg);
    }
    public function onClose(ConnectionInterface $conn) {}
    public function onError(ConnectionInterface $conn, \Exception $e) { $conn->close(); }
}
$app = new Ratchet\App('localhost', 8080, '127.0.0.1');
$app->route('/ws', new EchoServer(), ['*']);
$app->run();
