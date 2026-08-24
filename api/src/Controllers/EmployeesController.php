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
	private Conn $conn;

	public function __construct()
	{
		$this->conn = new Conn('dbkairos');
	}

	private function get_performance_metrics($employee_id) {
		// Simulación de métricas de rendimiento
		return [
			'ticketsResolved' => rand(50, 500),
			'pendingTickets' => rand(0, 20),
			'avgTime' => rand(1, 5) . ' hrs',
			'csatRating' => round(rand(30, 50) / 10, 1),
			'resolutionRate' => rand(70, 100) . '%'
		];
	}

	private function get_stats_metrics($res) {
		$activeAgents = 0;
		foreach ($res as &$employee) {
			$activeAgents += ($employee['status'] === 'Activo') ? 1 : 0;
		}
		return [
			'totalEmployees' => count($res),
			'activeAgents' => $activeAgents,
			'avgResolutionTime' => round(rand(1, 5) + rand(0, 9)/10, 1) . ' hrs',
			'avgRating' => round(rand(30, 50) / 10, 1)
		];
	}

	public function get_list_employees(Employees $data){
		$sql = "SELECT employees.id, users.id as usuario, employees.first_name, employees.last_name, CONCAT(first_name, ' ', last_name) AS name, email, role, 
						position as department, emp_status as status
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
			$employee['performance'] = $this->get_performance_metrics($employee['id']);
		}

		$dataEmployees = [
			'stats' => $this->get_stats_metrics($res),
			'employees' => $res
		];

		if (is_array($res) && count($res) > 0) {
			return ['state' => 'success', 'result' => $dataEmployees];
		} else {
			return ['state' => 'no', 'result' => []];
		}
	}

	public function get_employee_data(Employees $data){

		$sql = "SELECT employees.id, users.id as usuario, employees.first_name, employees.last_name, CONCAT(first_name, ' ', last_name) AS name, email, role, 
						phone, position as department, users.password as prevpassword,
						identitycard, contracttype,
						DATE(employees.created_at) as joinDate, emp_status as status
					FROM employees
						INNER JOIN users ON employees.user_id = users.id
					WHERE users.is_active = true
						AND employees.id = :emp
				ORDER BY employees.created_at DESC";
		$params = [
			'emp' => str_replace('EMP-', '', $data->getId())
		];
		$res = $this->conn->sql($sql, $params);
		
		if (is_array($res) && count($res) > 0) {
			
			$employee = $res[0]; // Obtener el primer (y único) registro del resultado
			if($employee['id'] > 9) {
				$employee['id'] = 'EMP-'.$employee['id'];
			} else {
				$employee['id'] = 'EMP-0'.$employee['id'];
			}
			if($employee['prevpassword'] != '' && $employee['prevpassword'] != null) {
				$employee['prevpassword'] = '********';
			} else {
				$employee['prevpassword'] = '';
			}
			$employee['performance'] = $this->get_performance_metrics($employee['id']);
	
			$dataEmployees = [
				'stats' => $this->get_stats_metrics($res),
				'employees' => $employee
			];

			return ['state' => 'success', 'result' => $dataEmployees];
		} else {
			return ['state' => 'Error', 'result' => []];
		}
	}

    /**SET**/
	private function save_user(Employees $data){
		$this->conn->begin();

		$params = [
			'username' => $data->getEmail(),
			'pass' => $data->getPass(),
			'usrole' => $data->getRole(),
		];
	
		if($data->getUsuario() && $data->getUsuario() != null) {
			$params['id'] = $data->getUsuario();
			$sql = "UPDATE users 
					SET username = :username, password = :pass, role = :usrole, updated_at = default 
					WHERE id = :id 
					RETURNING *";
		} else {
			$sql = "INSERT INTO users 
						(id, username, password, role, is_active, created_at, updated_at) 
					VALUES 
						(default, :username, :pass, :usrole, default, default, default) returning *";
		}

		$res = $this->conn->sql($sql, $params);
		
		if (is_array($res) && count($res) > 0) {
			$this->conn->commit();
			return ['state' => 'success', 'result' => $res];
		} else {
			$this->conn->rollback();
			return ['state' => 'Error', 'result' => []];
		}
	}

	public function set_employee(Employees $data)
	{
		$user = $this->save_user($data);
		if ($user['state'] == 'success') {
			$this->conn->begin();

			$params = [
				'userid' => $user['result'][0]['id'],
				'firstname' => $data->getName(),
				'lastname' => $data->getLastName(),
				'email' => $data->getEmail(),
				// 'phone' => NULL,
				'position' => $data->getDept(),
				'identitycard' => $data->getIdCard(),
				'contracttype' => $data->getContract()
			];
			var_dump($params);
			if($data->getId() != "" && $data->getId() != null) {
				$sql = "UPDATE employees 
							SET user_id = :userid, first_name = :firstname, last_name = :lastname, email = :email, 
							phone = NULL, position = :position, updated_at = default, identitycard = :identitycard, contracttype = :contracttype 
						WHERE id = :id 
						RETURNING *";
				$params['id'] = str_replace('EMP-', '', $data->getId());
			} else {
				$sql = "INSERT INTO employees 
							(id, user_id, first_name, last_name, email, phone, position, created_at, updated_at, contracttype, identitycard ) 
						VALUES 
							(default, :userid, :firstname, :lastname, :email, NULL, :position, default, default, :contracttype, :identitycard) returning *";
			}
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

    public function __destruct()
	{
		$this->conn->close();
	}
}