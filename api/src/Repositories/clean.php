<?php
	function clean(&$arr) {
		for($i = 0; $i < count($arr); $i++):
			foreach($arr[$i] as $j => $val):
				if(is_numeric($j)):
					unset($arr[$i][$j]);
				endif;
			endforeach;
		endfor;
	}
?>