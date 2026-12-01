<?php
require 'vendor/autoload.php';
use GraphQL\GraphQL;
use GraphQL\Type\Definition\{ObjectType, Type};
use GraphQL\Type\Schema;
$produto = new ObjectType(['name'=>'Produto','fields'=>['id'=>Type::int(),'nome'=>Type::string()]]);
$query = new ObjectType(['name'=>'Query','fields'=>[
    'produtos'=>['type'=>Type::listOf($produto),'resolve'=>fn()=>[['id'=>1,'nome'=>'Teclado']]]
]]);
$input = json_decode(file_get_contents('php://input'), true);
$result = GraphQL::executeQuery(new Schema(['query'=>$query]), $input['query'] ?? '');
header('Content-Type: application/json');
echo json_encode($result->toArray());
