<?php
declare(Strict_types=1);
namespace Controllers;

require_once '../Repositories/conn.php';
require_once '../Repositories/clean.php';
include_once '../Models/Pqrs.php';
use Models\Pqrs;
use Conn;

class PqrsController extends Pqrs
{
	private Conn $conn;

	public function __construct()
	{
		$this->conn = new Conn('dbkairos');
	}

	public function get_client_data(Pqrs $data){

		$sql = "SELECT clients.id, clients.first_name, clients.last_name, CONCAT(clients.first_name, ' ', clients.last_name) AS name, 
						clients.email, clients.phone, clients.phone_2, clients.adress, clients.city, clients.state, clients.country 
						DATE(clients.created_at) as joinDate, clients.client_status as status
					FROM clients
					WHERE clients.client_status = 'Active'
					AND clients.id = :client
				LIMIT 1";

		$params = [
			'client' => $data->getIdCard()
		];
		$res = $this->conn->sql($sql, $params);
		
		if (is_array($res) && count($res) > 0) {
			
			$client = $res[0]; 

			return ['state' => 'success', 'result' => $client];
		} else {
			return ['state' => 'Error', 'result' => []];
		}
	}

    /**SET**/
	// public function set_client(Pqrs $data)
	// {
	// 	if ($user['state'] == 'success') {
	// 		$this->conn->begin();

	// 		$params = [
	// 			'userid' => $user['result'][0]['id'],
	// 			'firstname' => $data->getName(),
	// 			'lastname' => $data->getLastName(),
	// 			'email' => $data->getEmail(),
	// 			// 'phone' => NULL,
	// 			'position' => $data->getDept(),
	// 			'identitycard' => $data->getIdCard(),
	// 			'contracttype' => $data->getContract()
	// 		];
	// 		var_dump($params);
	// 		if($data->getId() != "" && $data->getId() != null) {
	// 			$sql = "UPDATE clients 
	// 						SET user_id = :userid, first_name = :firstname, last_name = :lastname, email = :email, 
	// 						phone = NULL, position = :position, updated_at = default, identitycard = :identitycard, contracttype = :contracttype 
	// 					WHERE id = :id 
	// 					RETURNING *";
	// 			$params['id'] = str_replace('EMP-', '', $data->getId());
	// 		} else {
	// 			$sql = "INSERT INTO clients 
	// 						(id, user_id, first_name, last_name, email, phone, position, created_at, updated_at, contracttype, identitycard ) 
	// 					VALUES 
	// 						(default, :userid, :firstname, :lastname, :email, NULL, :position, default, default, :contracttype, :identitycard) returning *";
	// 		}
	// 		$res = $this->conn->sql($sql, $params);
			
	// 		if (is_array($res) && count($res) > 0) {
	// 			$this->conn->commit();
	// 			return ['state' => 'success', 'result' => $res];
	// 		} else {
	// 			$this->conn->rollback();
	// 			return ['state' => 'no', 'result' => []];
	// 		}
	// 	} else {
	// 		return ['state' => 'no', 'result' => []];
	// 	}
	// }

    public function __destruct()
	{
		$this->conn->close();
	}
}