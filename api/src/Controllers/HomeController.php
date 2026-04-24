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
	private $conn;

	public function __construct()
	{
		$this->conn = new Conn('dbkairos');
	}

	public function login($model){
		if($model->getUser() == 'admin@admin' && $model->getPass() == 'admin') {
			return [
				"text" => "success",
				"result" => [
					"token" => "fake-jwt-token",
					"user" => [	
						"id" => 1,
						"name" => "Admin User",
						"email" => "admin@example.com"
					]
				]
			];
		} else {
			return [
				"text" => "error",
				"result" => "Invalid email or password"
			];
		}
	}

    /**SET**/

	/**UP**/


    public function __destruct()
	{
		$this->conn->close();
	}
}