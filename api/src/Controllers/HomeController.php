<?php
declare(Strict_types=1);
namespace Controllers;

require_once '../Repositories/conn.php';
require_once '../Repositories/clean.php';
include_once '../Models/Home.php';
use Models\Home;
use Conn;

class HomeController extends Home
{
	private Conn $conn;

	public function __construct()
	{
		$this->conn = new Conn('dbkairos');
	}

	public function login(Home $model){
		$params = [
			'username' => $model->getUser(),
			'pass' => $model->getPass(),
		];
		$sql = "SELECT em.id as employee, em.email, em.first_name, em.last_name, us.role FROM users as us
				INNER JOIN employees as em ON us.id = em.user_id
			WHERE us.username = :username AND us.password = :pass";
		
		$res = $this->conn->sql($sql, $params);

		if (is_array($res) && count($res) > 0) {
			$res = $res[0];
			$token = bin2hex(random_bytes(32));

			$sql_act = "UPDATE employees SET emp_status = 'Activo' WHERE id = :employee_id";
			$parmas_act = ['employee_id' => $res['employee']];
			$res_act = $this->conn->sql($sql_act, $parmas_act);

			return [
				'state' => 'success', 
				"text" => "success",
				'result' => [
					"token" => "fake-jwt-token $token",
					"role" => $res['role'],
					"user" => [	
						"id" => $res['employee'],
						"name" => $res['first_name'] . ' ' . $res['last_name'],
						"email" => $res['email']
					]
				]
			];
		} else {
			return ['state' => 'no', "text" => "error", 'result' => "Invalid email or password"];
		}
	}

	public function logout(Home $model){
		$sql_act = "UPDATE employees SET emp_status = 'Ausente' WHERE email = :employee";
		$parmas_act = ['employee' => $model->getUser()];
		$res_act = $this->conn->sql($sql_act, $parmas_act);

		if ($res_act) {
			return ['state' => 'success', "text" => "success", 'result' => "Cesion cerrada."];
		} else {
			return ['state' => 'no', "text" => "error", 'result' => "Invalid email or password"];
		}
	}

    /**SET**/

	/**UP**/


    public function __destruct()
	{
		$this->conn->close();
	}
}