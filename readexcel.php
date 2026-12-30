<?PHP
include 'PHPExcel/IOFactory.php';
include 'scripts/FunctionsPage.php';
$inputFileName = 'savings1.xls';

echo 'Loading file ',pathinfo($inputFileName,PATHINFO_BASENAME),' using IOFactory to identify the format
';
$objPHPExcel = PHPExcel_IOFactory::load($inputFileName);

$sheetData = $objPHPExcel->getActiveSheet()->toArray(null,true,true,true);

	$db = mysql_connect("localhost", "root","");
	mysql_select_db("wbank", $db)
	or die (mysql_error());
	
	//echo 'Hello';
foreach ($sheetData as $row) {
	$strvalue = explode("/", trim($row['G']));
	$gender = '-';

	if($strvalue[1] != null){
		$gender = $strvalue[1];
	}
	$dd = $row['O'];
	$bdd = explode("/", $dd);
	$cdd = $bdd[2] . "-" . $bdd[0] . "-" . $bdd[1];
	//$ef = $row['N'] . "";
	//$strefile = explode("\", $ef);
	//$ic = count($strefile)-1;
	$filename ='-'; // $strefile[$ic];

	$query = "INSERT INTO savings VALUES ('" . trim($row['L']) ."','" . trim($row['Q']) . "','" . trim($row['S']) . "','2001-3-3','" . ($row['R']+1) 
	. "','HEADOFFICE','" . trim($row['I']) . "','" . trim($row['J']) . "','-','" . trim($row['H']) . "','" . trim($row['A']) . "','" . trim($row['B']) . "','" . trim($row['C']) 
	. "','" . trim($row['D']) . "','-','" . $row['E'] . "','" . $strvalue[0] . "','" . $gender . "','-','-','" . $filename . "','" . trim($row['P']) . "','0','-','ici')";

	
	//$query = "INSERT INTO inventory(itemid,itemdescription,itemclass,unitcost,unitprice,beginbalance,entrydate,location,status,department) VALUES('" . trim($row['C']) . "', '" . trim($row['D']) . "','Stock-Item','0','0','0','2013-08-29','HEADOFFICE','OPEN','" . $row['A'] . "')";


	mysql_query($query) or die (mysql_error());

}
echo "Successful";

?>
