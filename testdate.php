<?php
 //echo "Hi";
 $entrydate = date("Y-m-d") . "";
 //echo("DAYS: " . cal_days_in_month(CAL_GREGORIAN,4,2020)); 
 echo("DAYS: " . cal_days_in_month(CAL_GREGORIAN,date("m",strtotime($entrydate . "")),date("Y"))); 
?>