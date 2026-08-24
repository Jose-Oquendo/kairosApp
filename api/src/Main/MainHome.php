<?php
declare(Strict_types=1);
date_default_timezone_set('America/Bogota');
// header('Access-Control-Allow-Origin: *');
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
header('Accept: application/json');
header('Content-Type: application/json');

include_once '../Controllers/HomeController.php';
include_once '../Models/Home.php';

use Controllers\HomeController;
use Models\Home as Model;

class MainHome
{
	public $method;
	public $controller;
	public $visor;

	public function __construct()
	{
		$this->method = $_SERVER['REQUEST_METHOD'];
		$this->controller = new HomeController();
	}

	public function execute()
	{
		switch ($_SERVER['REQUEST_METHOD']) {
			case 'GET':
				return $this->get();
				break;
			case 'POST':
				return $this->post();
				break;
			case 'PUT':
				return $this->put();
				break;
			case 'DELETE':
				return $this->delete();
				break;
		}
	}

	private function get() {
		$item = json_decode($_GET['data'], true);
		$query = [
            "state" => "",
            "result" => ""
        ];
		$model = new Model;
		// if ( isset($item['op']) && $item['op'] == 'getquery' ) {
		// 	$model->setFilter($item['filter']);
		// 	$model->setSoli($item['soli']);
		// 	$model->setTxt($item['txt']);
		// 	$model->setType($item['aut']);
		// 	$model->setAct($item['est2']);
		// 	$query = $this->controller->get_query($model);
		// }

		return ['message' => $query['state'], 'payload' => $query['result']];
	}

	private function post() {
		$item = json_decode(file_get_contents('php://input'), true);

		$query = [
            "text" => "",
            "result" => ""
        ];
		$model = new Model;
		
		if( isset($item['op']) && $item['op'] == 'login') {
			$model->setUser($item['email']);
			$model->setPass($item['password']);
			$query = $this->controller->login($model);
		} else if( isset($item['op']) && $item['op'] == 'logout') {
			$model->setUser($item['email']);
			$query = $this->controller->logout($model);
		}
		// if ( isset($item['op']) && $item['op'] == 'setEvidences' ) {
		// 	$model->setId($item['consecutive']);
		// 	$model->setSuc($item['suc']);
		// 	$query = $this->controller->set_evidences($model, $_FILES['files']);
		// }
		return ['message' => $query['text'], 'payload' => $query['result']];
	}

	private function put() {
		$item = json_decode(file_get_contents('php://input'), true);
		$query = [
            "text" => "",
            "result" => ""
        ];
		$model = new Model;
		// if ( isset($item['op']) && $item['op'] == 'update_dest') {
		// 	$model->setSoli($item['soli']);
		// 	$model->setSuc($item['suc']);
		// 	$model->setDest($item['destino']);
		// 	$model->setHoy($item['fecha_dest']);
		// 	$model->setEst($item['estado']);
		// 	$query = $this->controller->update_dest($model);
		// } 
		return ['message' => $query['text'], 'payload' => $query['result']];
	}

	private function delete() {
		// $item = json_decode(file_get_contents('PHP://input'), true);
		// $query = [];
		// $controller = new Controller;
		// $model = new Model;
		// if ( isset($item['op']) && $item['op'] == 'option') {
		// 	$model->setVars($item['var']);
		// 	$query = $this->controller->FunctionName($model);
		// } 
		// return ['message' => $query['text'], 'payload' => $query['result']];
		return ['message' => '', 'payload' => ''];
	}
}

$main = new MainHome();
echo json_encode($main->execute(), JSON_PRETTY_PRINT);
