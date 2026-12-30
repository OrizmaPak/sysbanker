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
$userhtml = $userhtml . "<div class='container-fluid my-3'>
<h4 align='center' style='color:#003;'>COLLECTIONS</h4>
<div class='d-flex justify-content-end m-2'>
<div class='modal fade' id='excelmodal' tabindex='-1' role='dialog'>
    <div class='modal-dialog modal-dialog-centered' role='document'>
        <div class='modal-content'>
            <div class='modal-header'>
                <h5 class='modal-title'>Bulk Collection Entry</h5>
                    <button type='button' class='close' data-dismiss='modal' aria-label='Close'>
                        <span aria-hidden='true'>&times;</span>
                    </button>
            </div>
            <div class='modal-body'>
                <form id='excelfileform'>
                    <input type='file' id='excelfile' class='form-control' name='excelfile' accept='.xlsx, .xls'/>
                </form>
            <small class='text-danger'>* select excel file to upload (xls only), please use provided excel template</small><br/>
            <small>If your don't have the template, click <a href='templates/collections_template.xls' download>here</a> to download</small><br/>
            <small>Note: After populating this template with your data.Ensure to remove the headings before uploading</small>
            <button class='btn btn-sm text-white w-100 btn-primary' id='uploadbtn'>Upload file&nbsp;<i class='fa fa-upload'></i></button>
            </div>
        </div>
    </div>
</div>
<button class='btn btn-sm text-white' id='uploadfromexcelbtn' data-toggle='modal' data-target='#excelmodal'>Upload from Excel&nbsp;<i class='fa fa-upload'></i></button>
</div>
<div class='shadow p-1 mb-3 rounded'>

<div class='col-lg-12'>";
$userhtml .= "<form id='collectionform'><div class='row'>
                <div class='col-md-3'>
                    <div class='form-group'><label for='date'>Date&#58;</label>
                        <input type='date' id='date' name='date[]' class='form-control date' title='Select Date' value='" . date('Y-m-d') . "'/>
                    </div>
                </div>
                <div class='col-md-3'>
                    <div class='form-group'><label for='date'>Account&nbsp;Number&#58;</label>
                       <input type='text' id='accountnumber' name='accountnumber[]' placeholder='Account Number' class='form-control accountnumber' title='Account Number' />
                       <small class='text-center'></small>
                    </div>
                </div>
                <div class='col-md-3'>
                    <div class='form-group'><label for='credit'>Credit&#58;</label>
                        <input type='text' id='credit' name='credit[]' class='form-control credit' placeholder='Amount' title='Enter Credit Amount' />
                    </div>
                </div>
                <div class='col-md-3'>
                    <div class='form-group'><label for='description'>Description&#58;</label>
                       <input type='text' id='description' name='description[]' class='form-control description' title='Enter description' placeholder='Description'/>
                    </div>
                </div>
                
            </div></form>";

$userhtml .= "<hr /><div align='center' class='my-2'>
<button type='button' id='addInput' name='add' class='btn btn-sm btn-success w-25 text-white'><span class='fa fa-plus'></span>&nbsp;Add</button>
<button type='button' id='savebutton' name='savebutton' class='btn btn-sm btn-primary w-25' title='click to save the data.'>Save&nbsp;<i class='fa fa-floppy-o'></i></button></div></div>";
$userhtml .= "</div></div>";
$userhtml .= "<div class='my-2'>
  <h6><span class='text-danger'>*</span> Instructions: </h6>
  <ol>
    <small><li>Collections works for saving account and loan repayment <b>ONLY</b></li></small>
    <small><li>Use the upload from excel button to add bulk collections</li></small>
    <small><li>supply account number, amount and description</li></small>
    <small><li>Click on the Add button to to create a new row</li></small>
    <small><li>Click on the save button to submit collection</li></small>
  </ol>
</div>";

echo $userhtml;
