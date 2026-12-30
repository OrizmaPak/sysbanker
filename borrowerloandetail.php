<?php
include "scripts/FunctionsPage.php";
$borrowerslist = getAllBorrowers();
$bl = "";
$count = 0;

if (count($borrowerslist["individual"]) > 0) {
	$count++;
	for ($i = 0; $i < count($borrowerslist["individual"]); $i++) {
		$bl .= '<div>
			<div class="d-flex w-100 m-0 p-1 justify-content-between list-group-item list-group-item-action align-items-start">
				<div class="borrower w-75">
					<h6 class="borrower-title text-left">
					' . $borrowerslist["individual"][$i]["lastname"] .
			" " . $borrowerslist["individual"][$i]["firstname"] .
			" " . $borrowerslist["individual"][$i]["othernames"] .
			'</h6>
					<small class="text-muted">Registered at : ' . $borrowerslist["individual"][$i]["created_at"] . '</small>
				</div>
				<div class="btn-group">
					<button class="btn btn-transparent" data-toggle="dropdown">
						<i class="fa fa-ellipsis-v"></i>
					</button>
					<div class="dropdown-menu dropdown-menu-right">
						<a href="#" class="dropdown-item" onclick=\'displayBorrowerDetail("' . $borrowerslist["individual"][$i]["idnumber"] . '")\'>Borrower Info</a>
						<a href="#" class="dropdown-item" onclick=\'displayBorrowerLoanDetail("' . $borrowerslist["individual"][$i]["idnumber"] . '")\'>Loans History</a>
					</div>
				</div>
			</div>
			</div>';
	}
}
if (count($borrowerslist["corporate"]) > 0) {
	$count++;
	for ($i = 0; $i < count($borrowerslist["corporate"]); $i++) {
		$bl .= '<div>
			<div class="d-flex w-100 m-0 p-1 justify-content-between list-group-item list-group-item-action align-items-start">
				<div class="borrower w-75">
					<h6 class="borrower-title text-left">
					' . $borrowerslist["corporate"][$i]["businessname"] .
			'</h6>
					<small class="text-muted">Registered at : ' . $borrowerslist["individual"][$i]["created_at"] . '</small>
				</div>
				<div class="btn-group">
					<button class="btn btn-transparent" data-toggle="dropdown">
						<i class="fa fa-ellipsis-v"></i>
					</button>
					<div class="dropdown-menu dropdown-menu-right">
						<a href="#" class="dropdown-item" onclick=\'displayBorrowerDetail("' . $borrowerslist["corporate"][$i]["registrationnumber"] . '")\'>Borrower Info</a>
						<a href="#" class="dropdown-item" onclick=\'displayBorrowerLoanDetail("' . $borrowerslist["corporate"][$i]["registrationnumber"] . '")\'>Loan History</a>
					</div>
				</div>
			</div>
			</div>';
	}
}
if (count($borrowerslist["group"]) > 0) {
	$count++;
	for ($i = 0; $i < count($borrowerslist["group"]); $i++) {
		$bl .= '<div>
			<div class="d-flex w-100 m-0 p-1 justify-content-between list-group-item list-group-item-action align-items-start">
				<div class="borrower w-75">
					<h6 class="borrower-title text-left">
					' . $borrowerslist["group"][$i]["groupname"] .
			'</h6>
					<small class="text-muted">Registered at : ' . $borrowerslist["group"][$i]["created_at"] . '</small>
				</div>
				<div class="btn-group">
					<button class="btn btn-transparent" data-toggle="dropdown">
						<i class="fa fa-ellipsis-v"></i>
					</button>
					<div class="dropdown-menu dropdown-menu-right">
						<a href="#" class="dropdown-item" onclick=\'displayBorrowerDetail("' . $borrowerslist["group"][$i]["groupname"] . '")\'>Borrower Info</a>
						<a href="#" class="dropdown-item" onclick=\'displayBorrowerLoanDetail("' . $borrowerslist["group"][$i]["groupname"] . '")\'>Loans History</a>
					</div>
				</div>
			</div>
			</div>';
	}
}

if ($count == 0) {
	$bl .= '<div>
		<div class="d-flex w-100 m-0 p-1 justify-content-between list-group-item list-group-item-action align-items-start">
			Borrowers List is Empty
		</div>
		</div>';
}

$userhtml = '<div id="view-container" class="row bg-light">
		<div id="borrower-list" class="col-md-4 border border-right border-light p-0 bg-white" style="margin-top: 50px;height: calc(100vh - 135px); overflow-y: auto; position:relative;">
		<div class="d-flex borrower-search-container bg-info p-2" style="position: fixed; top: 55px; width: 100%;">
		
		<button class="d-block d-md-none btn btn-transparent mx-1" onclick="toggleBorrowerList()"><i class="fa fa-bars text-white" style="font-size: 1.2rem;"></i></button>
			<input type="text" class="form-control" id="borrower_search_text" placeholder="search a borrower ..." style="width: 100%;">
		</div>
			<div id="borrowerlist" class="list-group bg-light">
				<h6 class="text-center">BORROWERS LIST</h6>
			     ' . $bl . '
			</div>			
		</div>
		<div id="detail-area" class="col-12 col-md-8" style="margin-top: 50px;">
			<div class="h-100 d-flex flex-column justify-content-center align-items-center">
				<ol>
					<h6 class="text-left"><span class="text-danger">*</span>Instructions :</h6>
					<li>Click <i class="fa fa-ellipsis-v"></i> Icon of the left Panel.</li>
					<li>Then click on Borrower or Loan detail to view Information</li>
				</ol>
				<img src="images/assets/detail.svg" class="img-fluid w-50">
			</div>
			<div>
    </div>';

echo $userhtml;
