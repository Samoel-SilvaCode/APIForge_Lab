<?php
header('Content-Type: application/json');
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if (in_array($origin, ['http://localhost:5173','http://127.0.0.1:5173'], true)) {
    header('Access-Control-Allow-Origin: '.$origin); header('Vary: Origin');
    header('Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type, Authorization');
}
function reply($status, $value = null) {
    http_response_code($status);
    if ($status !== 204) echo json_encode($value, JSON_UNESCAPED_UNICODE);
    exit;
}
$m = $_SERVER['REQUEST_METHOD'];
if ($m === 'OPTIONS') reply(204);
$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
if (!preg_match('~^/produtos(?:/([0-9]+))?$~D', $path, $match)) reply(404,['erro'=>'Rota inexistente']);
$id = isset($match[1]) ? (int)$match[1] : null;
// SQLite preserva dados entre requisições; arquivo apenas local.
$db = new PDO('sqlite:'.__DIR__.'/produtos.sqlite');
$db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
$db->exec('CREATE TABLE IF NOT EXISTS produtos (id INTEGER PRIMARY KEY AUTOINCREMENT, nome TEXT NOT NULL, preco REAL NOT NULL)');
function find($db, $id) {
    $q=$db->prepare('SELECT * FROM produtos WHERE id=?'); $q->execute([$id]);
    return $q->fetch(PDO::FETCH_ASSOC);
}
if ($m === 'GET') {
    if ($id === null) reply(200,$db->query('SELECT * FROM produtos')->fetchAll(PDO::FETCH_ASSOC));
    $p=find($db,$id); reply($p?200:404,$p?:['erro'=>'Não encontrado']);
}
if ($m === 'DELETE' && $id !== null) {
    $q=$db->prepare('DELETE FROM produtos WHERE id=?'); $q->execute([$id]);
    if (!$q->rowCount()) reply(404,['erro'=>'Não encontrado']); reply(204);
}
if (!(($m==='POST' && $id===null) || (in_array($m,['PUT','PATCH']) && $id!==null))) reply(405,['erro'=>'Método não permitido']);
$b=json_decode(file_get_contents('php://input'),true);
if (!is_array($b)) reply(400,['erro'=>'JSON inválido']);
if ($m==='PATCH') {
    $old=find($db,$id); if (!$old) reply(404,['erro'=>'Não encontrado']);
    if (!array_key_exists('nome',$b) && !array_key_exists('preco',$b)) reply(400,['erro'=>'Informe um campo']);
    $b=array_replace($old,$b);
}
if (!is_string($b['nome']??null) || trim($b['nome'])==='' || !(is_int($b['preco']??null)||is_float($b['preco']??null)) || $b['preco']<0) reply(400,['erro'=>'Nome e preço válidos obrigatórios']);
if ($m==='POST') {
    $q=$db->prepare('INSERT INTO produtos(nome,preco) VALUES(?,?)'); $q->execute([$b['nome'],$b['preco']]);
    $id=(int)$db->lastInsertId(); header('Location: /produtos/'.$id); reply(201,find($db,$id));
}
if (!find($db,$id)) reply(404,['erro'=>'Não encontrado']);
$q=$db->prepare('UPDATE produtos SET nome=?,preco=? WHERE id=?'); $q->execute([$b['nome'],$b['preco'],$id]); reply(200,find($db,$id));
