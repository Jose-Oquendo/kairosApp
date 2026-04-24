<?php
declare(Strict_types=1);
namespace Controllers;

require_once '../Repositories/conn.php';
require_once '../Repositories/clean.php';
include_once '../Models/Employees.php';
use Models\Employees;
use Conn;

class EmployeesController extends Employees
{
	private $conn;

	public function __construct()
	{
		$this->conn = new Conn('dbkairos');
	}

	public function get_list_employees($data){
		// return [
		// 	"state" => "success",
		// 	"result" => [
		// 		"stats" => [
		// 			"totalEmployees" => 12,
		// 			"activeAgents" => 8,
		// 			"avgResolutionTime" => "4.2 hrs",
		// 			"avgRating" => 4.6
		// 		],
		// 		"employees" => [		
		// 			[
		// 				"id" => "OP-1001",
		// 				"name" => "Andrea Salgado",
		// 				"email" => "asalgado@kairos.app",
		// 				"role" => "Operador T1",
		// 				"department" => "Atención Peticiones",
		// 				"status" => "Activo",
		// 				"joinDate" => "2025-01-10",
		// 				"performance" => [
		// 					"ticketsResolved" => 345,
		// 					"pendingTickets" => 12,
		// 					"avgTime" => "2.1 hrs",
		// 					"csatRating" => 4.8,
		// 					"resolutionRate" => 92
		// 				]
		// 			],
		// 			[
		// 				"id" => "OP-1002",
		// 				"name" => "Felipe Vargas",
		// 				"email" => "fvargas@kairos.app",
		// 				"role" => "Agente T2",
		// 				"department" => "Soporte Quejas",
		// 				"status" => "Activo",
		// 				"joinDate" => "2025-03-15",
		// 				"performance" => [
		// 					"ticketsResolved" => 142,
		// 					"pendingTickets" => 4,
		// 					"avgTime" => "3.5 hrs",
		// 					"csatRating" => 4.2,
		// 					"resolutionRate" => 88
		// 				]
		// 			],
		// 			[
		// 				"id" => "OP-1003",
		// 				"name" => "Mariana Gómez",
		// 				"email" => "mgomez@kairos.app",
		// 				"role" => "Supervisor",
		// 				"department" => "Gerencia PQRS",
		// 				"status" => "Activo",
		// 				"joinDate" => "2024-11-05",
		// 				"performance" => [
		// 					"ticketsResolved" => 850,
		// 					"pendingTickets" => 0,
		// 					"avgTime" => "1.5 hrs",
		// 					"csatRating" => 4.9,
		// 					"resolutionRate" => 98
		// 				]
		// 			],
		// 			[
		// 				"id" => "OP-1004",
		// 				"name" => "Esteban Ramos",
		// 				"email" => "eramos@kairos.app",
		// 				"role" => "Operador T1",
		// 				"department" => "Facturación y Reclamos",
		// 				"status" => "Vacaciones",
		// 				"joinDate" => "2026-01-20",
		// 				"performance" => [
		// 					"ticketsResolved" => 45,
		// 					"pendingTickets" => 1,
		// 					"avgTime" => "4.8 hrs",
		// 					"csatRating" => 3.9,
		// 					"resolutionRate" => 75
		// 				]
		// 			]
		// 		]
        //     ]
		// ];

		$sql = "SELECT employees.id, CONCAT(first_name, ' ', last_name) AS name, email, role, phone, position as department, 
						DATE(employees.created_at) as joinDate, estado as status
					FROM employees
						INNER JOIN users ON employees.user_id = users.id
					WHERE users.is_active = true
				ORDER BY employees.created_at DESC";
		$params = [];
		$res = $this->conn->sql($sql, $params);

		foreach ($res as &$employee) {
			if($employee['id'] > 9) {
				$employee['id'] = 'EMP-'.$employee['id'];
			} else {
				$employee['id'] = 'EMP-0'.$employee['id'];
			}
			$employee['performance'] = [
				'ticketsResolved' => rand(50, 500),
				'pendingTickets' => rand(0, 20),
				'avgTime' => rand(1, 5) . ' hrs',
				'csatRating' => round(rand(30, 50) / 10, 1),
				'resolutionRate' => rand(70, 100) . '%'
			];
		}

		$dataEmployees = [
			'stats' => [
				'totalEmployees' => count($res),
				'activeAgents' => count($res), // Asumiendo que todos los empleados listados están activos
				'avgResolutionTime' => round(rand(1, 5) + rand(0, 9)/10, 1) . ' hrs',
				'avgRating' => round(rand(30, 50) / 10, 1)
			],
			'employees' => $res
		];

		if (is_array($res) && count($res) > 0) {
			return ['state' => 'success', 'result' => $dataEmployees];
		} else {
			return ['state' => 'no', 'result' => []];
		}
	}

    /**SET**/
	private function save_user($data){
		$this->conn->begin();
		$sql = "INSERT INTO users 
					(id, username, password_hash, role, is_active, created_at, updated_at) 
				VALUES 
					(default, :username, :pass, :usrole, default, default, default) returning *";
		$params = [
			'username' => $data->getEmail(),
			'pass' => $data->getPass(),
			'usrole' => $data->getRole(),
		];
		$res = $this->conn->sql($sql, $params);

		if (is_array($res) && count($res) > 0) {
			$this->conn->commit();
			return ['state' => 'success', 'result' => $res];
		} else {
			$this->conn->rollback();
			return ['state' => 'no', 'result' => []];
		}
	}
	public function set_new_employee($data)
	{
		$user = $this->save_user($data);
		if ($user['state'] == 'success') {
			$this->conn->begin();
	
			$sql = "INSERT INTO employees 
						(id, user_id, first_name, last_name, email, phone, position, created_at, updated_at) 
					VALUES 
						(default, :userid, :firstname, :lastname, :email, NULL, :position, default, default) returning *";
			$params = [
				'userid' => $user['result'][0]['id'],
				'firstname' => $data->getName(),
				'lastname' => $data->getLastName(),
				'email' => $data->getEmail(),
				// 'phone' => NULL,
				'position' => $data->getDept(),
			];
			$res = $this->conn->sql($sql, $params);
			
			if (is_array($res) && count($res) > 0) {
				$this->conn->commit();
				return ['state' => 'success', 'result' => $res];
			} else {
				$this->conn->rollback();
				return ['state' => 'no', 'result' => []];
			}
		} else {
			return ['state' => 'no', 'result' => []];
		}
	}

	/**UP**/
	public function update_employee($model){
		
	}

    public function __destruct()
	{
		$this->conn->close();
	}
}