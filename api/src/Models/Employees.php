<?php 
declare(Strict_types=1);
namespace Models;

class Employees
{
    private $filter;
    private $limit;

    private $name;
    private $lastName;
    private $id;
    private $usuario;
    private $idcard;
    private $email;
    private $role; 
    private $department; 
    private $contract; 
    private $pass;

    function getFilter()
    {
        return $this->filter;
    }
    function getLimit()
    {
        return $this->limit;
    }
    function getName()
    {
        return $this->name;
    }
    function getLastName()
    {
        return $this->lastName;
    }
    function getEmail()
    {
        return $this->email;
    }
    
    function getRole()
    {
        return $this->role;
    }
    
    function getDept()
    {
        return $this->department;
    }
    
    function getContract()
    {
        return $this->contract;
    }
    
    function getPass()
    {
        return $this->pass;
    }
    function getId()
    {
        return $this->id;
    }
    function getUsuario()
    {
        return $this->usuario;
    }
    function getIdCard()
    {
        return $this->idcard;
    }

    /*****/

    function setFilter($value)
    {
        $this->filter = $value;
    }
    function setLimit($value)
    {
        $this->limit = $value;
    }
    function setName($value)
    {
        $this->name = $value;
    }
    function setLastName($value)
    {
        $this->lastName = $value;
    }
    function setId($value)
    {
        $this->id = $value;
    }
    function setUsuario($value)
    {
        $this->usuario = $value;
    }
    function setIdCard($value)
    {
        $this->idcard = $value;
    }
    function setEmail($value)
    {
        $this->email = $value;
    }
    function setRole($value)
    {
        $this->role = $value;
    }
    function setDept($value)
    {
        $this->department = $value;
    }
    function setContract($value)
    {
        $this->contract = $value;
    }
    function setPass($value)
    {
        $this->pass = $value;
    }
}