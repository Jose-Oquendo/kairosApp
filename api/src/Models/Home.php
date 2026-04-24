<?php 
declare(Strict_types=1);
namespace Models;

class Home
{
    private $id;
    private $usr;
    private $pass;
    private $dsd; 
    private $txt; 

    function getId()
    {
        return $this->id;
    }
    function getUser()
    {
        return $this->usr;
    }
    function getPass()
    {
        return $this->pass;
    }
    function getDsd()
    {
        return $this->dsd;
    }
    function getTxt()
    {
        return $this->txt;
    }

    /*****/

    function setId($value)
    {
        $this->id = $value;
    }
    function setUser($value)
    {
        $this->usr = $value;
    }
    function setPass($value)
    {
        $this->pass = $value;
    }
    function setDsd($value)
    {
        $this->dsd = $value;
    }
    function setTxt($value)
    {
        $this->txt = $value;
    }
}