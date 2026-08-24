<?php
declare(Strict_types=1);
date_default_timezone_set('America/Bogota');
// header('Access-Control-Allow-Origin: *');
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
header('Accept: application/json');
header('Content-Type: application/json');


include_once '../Controllers/EmployeesController.php';
include_once '../Models/Employees.php';

use Controllers\EmployeesController;
use Models\Employees as Model;

class MainEmployees
{
	public $method;
	public $controller;
	public $visor;

	public function __construct()
	{
		$this->method = $_SERVER['REQUEST_METHOD'];
		$this->controller = new EmployeesController();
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
		$option = $_GET['op'] ?? null;
		if(isset($_GET['data'])) {
			$item = $_GET['data'];
		} else {
			$item = $_GET;
		}
		
		$query = [
            "state" => "",
            "result" => ""
        ];
		$model = new Model;
		if ( isset($option) && $option == 'listEmployees' ) {
			$model->setFilter($item['filter']);
			$model->setLimit($item['limit']);
			$query = $this->controller->get_list_employees($model);
		} else if ( isset($option) && $option == 'EmployeeInfo' ) {
			$model->setId($item['idemployee']);
			$query = $this->controller->get_employee_data($model);
		}

		return ['message' => $query['state'], 'payload' => $query['result']];
	}

	private function post() {
		$item = json_decode(file_get_contents('php://input'), true);
		$option = $item['op'] ?? null;
		if(isset($item['data'])) {
			$item = $item['data'];
		}
		
		$query = [
            "state" => "",
            "result" => ""
        ];
		$model = new Model;
		
		if( isset($option) && $option == 'newEmployee') {
			$model->setName($item['name']);
			$model->setLastName($item['lastName']);
			$model->setId($item['id']);
			$model->setUsuario($item['usuario']);
			$model->setIdCard($item['identityCard']);
			$model->setEmail($item['email']);
			$model->setRole($item['role']);
			$model->setDept($item['department']);
			$model->setContract($item['contractType']);
			$model->setPass($item['password']);

			$query = $this->controller->set_employee($model);
		}
		// if ( isset($option) && $option == 'setEvidences' ) {
		// 	$model->setId($item['consecutive']);
		// 	$model->setSuc($item['suc']);
		// 	$query = $this->controller->set_evidences($model, $_FILES['files']);
		// }
		return ['message' => $query['state'], 'payload' => $query['result']];
	}

	private function put() {
		// $item = json_decode(file_get_contents('php://input'), true);
		// $option = $item['op'] ?? null;
		// if(isset($item['data'])) {
		// 	$item = $item['data'];
		// }

		// $query = [
        //     "state" => "",
        //     "result" => ""
        // ];
		// $model = new Model;
		// if ( isset($option) && $option == 'updateEmployee') {
		// 	$model->setName($item['name']);
		// 	$model->setLastName($item['lastName']);		
		// 	$model->setId($item['id']);
		// 	$model->setIdCard($item['identityCard']);
		// 	$model->setEmail($item['email']);
		// 	$model->setRole($item['role']);
		// 	$model->setUsuario($item['usuario']);
		// 	$model->setDept($item['department']);
		// 	$model->setContract($item['contractType']);
		// 	$model->setPass($item['tempPassword']);
		// 	$query = $this->controller->set_employee($model);
		// } 
		// return ['message' => $query['state'], 'payload' => $query['result']];
		return ['message' => '', 'payload' => ''];
	}

	private function delete() {
		// $item = json_decode(file_get_contents('PHP://input'), true);
		// $query = [];
		// $controller = new Controller;
		// $model = new Model;
		// if ( isset($option) && $option == 'option') {
		// 	$model->setVars($item['var']);
		// 	$query = $this->controller->FunctionName($model);
		// } 
		// return ['message' => $query['text'], 'payload' => $query['result']];
		return ['message' => '', 'payload' => ''];
	}
}

$main = new MainEmployees();
echo json_encode($main->execute(), JSON_PRETTY_PRINT);
