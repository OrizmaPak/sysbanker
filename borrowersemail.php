<?php
session_start();
include 'scripts/FunctionsPage.php';

if (!isset($_SESSION["username"])) {
  exit('<div class="d-flex justify-content-center" style="margin-top: 100px;">
  <div class="w-75">
    <div class="shadow p-2" style="background-color: #fb5656;">
      <h6 class="text-center text-white"><i class="fa fa-exclamation-circle"></i> SESSION EXPIRED</h6>
      <p class="text-center text-white">please Reload and Login or click <a class="text-white" href="login.php">here&nbsp;<i class="fa fa-sign-in text-white"></i></a></p>
    </div>
  </div>
</div>');
}

$userhtml = "";
$userhtml = $userhtml . "<div class='container-fluid' style='font-family: \' Verdana, Geneva,
Tahoma, sans-serif\';'>
<h3 align='center' style='color:#003;'>SEND EMAIL TO BORROWERS</h3>
<div id='userdiv' name='savingsdiv'>
<div id='savingstable' name='savingstable'>
<div id='savingstable1' name='savingstable1'>";

$userhtml.="<div class='row shadow p-3 rounded'>

<div class='col-lg-7'>

<div class='nav nav-tabs' id='myTab' role='tablist'>
    <a class='nav-item nav-link active' id='nav-individual-tab' data-toggle='tab' href='#individual' role='tab' aria-controls='nav-individual' aria-selected='true'>Individual</a>
  
    <a class='nav-item nav-link' id='nav-group-tab' data-toggle='tab' href='#group' role='tab' aria-controls='nav-group' aria-selected='false'>Group</a>
  
    <a class='nav-item nav-link' id='nav-company-tab' data-toggle='tab' href='#company' role='tab' aria-controls='nav-company' aria-selected='false'>Company</a>
</div>

<div class='tableView' style='overflow-y: auto;min-height: 70vh;max-height: 80vh;'>

<div class='tab-content' id='nav-tabContent'>

<!-- Individual Table -->
  <div class='tab-pane fade show active' id='individual' role='tabpanel' aria-labelledby='nav-individual-tab'>
 
<div class='table-responsive border border-light' style='height: calc(100vh - 250px)'>
<table class='table tablehover table-bordered table-sm'>

<thead class=' text-center'>
<tr>
<th></th>
<th>Borrower</th>
<th>Email</th>
</tr>
</thead>
<tbody>";
$individuals = getAllIndividualBorrowers();
if($individuals != null) {
    for($i=0; $i < count($individuals); $i++){
       $userhtml .= "<tr>
                    <td>
                    <div class='form-check form-check-inline'>
                    <label class='form-check-label'>
                    <input class='form-check-input' type='checkbox' name='client' id='client' value='".$individuals[$i]["email"]."'>
                    </label>
                    </div>
                    </td>
                    <td>".$individuals[$i]["nametitle"]." ".$individuals[$i]["lastname"]." ".$individuals[$i]["firstname"]."</td>
                    <td>".$individuals[$i]["email"]."</td>
                    </tr>"; 
    }
} else {
    $userhtml .= "<tr><td colspan='3' class='text-center'>No records found</td></tr>";
}

$userhtml.="</tbody>
</table>
</div>
  <div class='bg-white' style='height: 50px; width: 100%;'>
    <div align='center' class='my-2 mx-auto d-block'>
<input type='button' id='individualreset' name='individualreset' value='Clear' class='btn btn-sm btn-danger'
title='click to reset form.' />

<input type='button' id='individualselect' name='individualselect' value='Select All' class='btn btn-sm btn-primary'
title='click to save the data.' />

</div>
</div>
</div>
<!-- /Individual Table -->

<!-- Group Table -->
  <div class='tab-pane fade' id='group' role='tabpanel' aria-labelledby='nav-group-tab'>
  
<div class='table-responsive border border-light' style='height: calc(100vh - 250px)'>
<table class='table tablehover table-bordered table-sm'>

<thead class='text-center'>
<tr>
<th></th>
<th>Group&nbsp;Name</th>
<th>Leader Email</th>
</tr>
</thead>
<tbody>";

$groups = getAllGroupBorrowers();
if($groups != null) {
    for($i=0; $i < count($groups); $i++){
       $userhtml .= "<tr>
                    <td>
                    <div class='form-check form-check-inline'>
                    <label class='form-check-label'>
                    <input class='form-check-input' type='checkbox' name='client' id='client' value='".$groups[$i]["email"]."'>
                    </label>
                    </div>
                    </td>
                    <td>".$groups[$i]["groupname"]."</td>
                    <td>".$groups[$i]["email"]."</td>
                    </tr>"; 
    }
} else {
    $userhtml .= "<tr><td colspan='3' class='text-center'>No records found</td></tr>";
}

$userhtml .= "</tbody>
</table>
</div>  <div class='bg-white' style='height: 50px; width: 100%;'>
    <div align='center' class='my-2 mx-auto d-block'>
<input type='button' id='groupreset' name='groupreset' value='Clear' class='btn btn-sm btn-danger'
title='click to reset form.' />

<input type='button' id='groupselect' name='groupselect' value='Select All' class='btn btn-sm btn-primary'
title='click to save the data.' />

</div>
</div></div>
<!-- /Group Table -->

<!-- Company Table -->
  <div class='tab-pane fade' id='company' role='tabpanel' aria-labelledby='nav-company-tab'>
  
<div class='table-responsive border border-light' style='height: calc(100vh - 250px)'>
<table class='table tablehover table-bordered table-sm'>

<thead class='text-center'>
<tr>
<th></th>
<th>Business&nbsp;Name</th>
<th>Email</th>
</tr>
</thead>
<tbody>";
$companies = getAllCompanyBorrowers();
if($companies != null) {
    for($i=0; $i < count($companies); $i++){
       $userhtml .= "<tr>
                    <td>
                    <div class='form-check form-check-inline'>
                    <label class='form-check-label'>
                    <input class='form-check-input' type='checkbox' name='client' id='client' value='".$companies[$i]["email"]."'>
                    </label>
                    </div>
                    </td>
                    <td>".$companies[$i]["businessname"]."</td>
                    <td>".$companies[$i]["email"]."</td>
                    </tr>"; 
    }
}else {
    $userhtml .= "<tr><td colspan='3' class='text-center'>No records found</td></tr>";
}

$userhtml .= "</tbody>
</table>
</div>  <div class='bg-white' style='height: 50px; width: 100%;'>
    <div align='center' class='my-2 mx-auto d-block'>
<input type='button' id='companyreset' name='companyreset' value='Clear' class='btn btn-sm btn-danger'
title='click to reset form.' />

<input type='button' id='companyselect' name='companyselect' value='Select All' class='btn btn-sm btn-primary'
title='click to save the data.' />

</div>
</div></div>
<!-- /Company Table -->




<!-- Table -->
</div>
</div></div>";



$userhtml.="
<!-- Input Message -->
<div class='col-lg-5 mt-lg-4 mt-md-2 mt-sm-2'>
<div class=''>
<div class='form-group w-75 mx-auto'>
<label for='subject'>Subject</label>
<input type='text' name='subject' id='subject' placeholder='Subject'
class='form-control' />
</div>
<div class='form-group w-75 mx-auto'>
<label for='message'>Message</label>
<textarea name='message' id='message' rows='8' class='form-control'
placeholder='Message' aria-describedby='Message to customer'></textarea>
</div>
</div>
<!-- Input Message -->

<div class='row mt-2'>
<div class='col-xs-6 mr-2 ml-auto'>
<div class='custom-control custom-switch'>
<input type='checkbox' class='custom-control-input' id='selectall' name='selectall'>
<label class='custom-control-label' for='selectall'>Send&nbsp;To All</label>
</div>
</div>
<div class='col-xs-6 mr-auto'>
<button type='reset' id='reset' name='reset' value='Clear' class='btn btn-danger btn-sm'>Reset
<i class='fa fa-refresh' aria-hidden='true'></i></button>
<button type='submit' id='send' name='send' value='send' class='btn btn-primary btn-sm'>Send <i
class='fa fa-paper-plane' aria-hidden='true'></i></button>
</div>
</div>

<!-- Button -->
<!-- <div class='mx-auto d-block mt-5' align='center'>
<button type='reset' id='reset' name='reset' value='clear' class='btn btn-danger btn-sm'>Reset <i
class='fa fa-refresh' aria-hidden='true'></i></button>
<button type='submit' id='send' name='send' value='send' class='btn btn-primary btn-sm'>Send <i
class='fa fa-paper-plane' aria-hidden='true'></i></button>
</div> -->
<!-- Button -->
";


$userhtml.="
</div>
</div>
</div>
</div>
</div>
</div>";

$userhtml .= "<script type='text/javascript'>";
$userhtml .= "</script>";
echo $userhtml;
