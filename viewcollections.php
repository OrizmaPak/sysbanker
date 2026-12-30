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
logActivity("Viewed recent collections");
$data = getRecentCollections();

$grid = "<h4 style='font-family: \' Verdana, Geneva, Tahoma, sans-serif\'; class='text-center text-uppercase mb-sm-1'>Collections</h4>
    <div class=''>
    <form class='shadow p-2 card bg-info text-white' id='collectionsreportform'>
    <div class='row'>
      <div class='form-group col-6 col-md-4'>
        <label for='startdate'><i class='fa fa-calendar'></i>&nbsp;Start Date</label>
        <input type='date' name='startdate' id='startdate' class='form-control' value=''>
      </div>
      <div class='form-group col-6 col-md-4'>
        <label for='enddate'><i class='fa fa-calendar'></i>&nbsp;End Date</label>
        <input type='date' name='enddate' id='enddate' class='form-control' value=''>
      </div>
      <div class='form-group col-md-4 col-12'>
      <label for='term'>Enter search term</label>
      <input type='text' name='term' id='term' class='form-control' placeholder='Enter collector name'>
    </div>
    </div>
    <div class='d-flex justify-content-center'>
    <button type='submit' id='searchbtn' name='searchbtn' class='btn btn-sm btn-primary m-1 w-25'><i class='fa fa-search'></i>&nbsp;search</button>
  </div>
  </form>
  </div>
            <div class='container-fluid' id='collection-wrapper'>";
$grid .= "<div class='table-responsive' style='height: calc(100vh - 300px); overflow-y: auto;font-size: 13px'>";
if ($data["status"]) {
  $grid .= "<table id='resulttable' name='resulttable' class='table table-sm table-bordered table-hover text-center'>";
  $grid .= "<thead>
    <tr>
    <th>Date</th>
    <th>Account&nbsp;Number</th>
    <th>Account&nbsp;Name</th>
    <th>Account&nbsp;Category</th>
    <th>Amount</th>
    <th>Description</th>
    <th>Collector</th>
    <th>Status</th>
    </tr>
</thead>";
  $grid .= "<tbody>";
  if (count($data["data"]) > 0) {
    for ($i = 0; $i < count($data["data"]); $i++) {
      $category = $data["data"][$i]['accountname'] == null ? "NO MATCH" : $data["data"][$i]['accountcategory'];
      $accountname = $data["data"][$i]['accountname'] == null ? "NO MATCH" : $data["data"][$i]['accountname'];
      $grid .= "<tr>
                    <td>" . $data["data"][$i]['collectiondate'] . "</td>
                    <td>" . $data["data"][$i]['accountnumber'] . "</td>
                    <td>" . $accountname . "</td>
                    <td>" . $category . "</td>
                    <td>" . number_format($data["data"][$i]['credit'], 2) . "</td>
                    <td>" . $data["data"][$i]['description'] . "</td>
                    <td>" . $data["data"][$i]['username'] . "</td>
                    <td>" . $data["data"][$i]['status'] . "</td>
                 </tr>";
    }
  } else {
    $grid .= "<tr class='text-center p-2'>COLLECTION LIST IS EMPTY</tr>";
  }
} else {
  $grid .= "<tr class='text-center p-2'>COLLECTION LIST IS EMPTY</tr>";
}

$prevclick = $data['pageno'] > 1 ? "nextCollectionPage(" . ($data['pageno'] - 1) . ")" : "";
$prevdisabled = ($data['pageno'] - 1 > 0) ? "" : "disabled";
$startdisabled = ($data['pageno'] != 1) ? "" : "disabled";

$grid .= "</tbody></table></div><nav aria-label='Page navigation'>
<ul class='pagination justify-content-center mt-1'>
<span class='text-weight-bold m-2'><b>PAGE " . $data['pageno'] . " OF " . $data["totalpages"] . "</b></span>&nbsp;
  <li id='prevbtn' class='page-item' onclick='nextCollectionPage(1)'>
    <button class='page-link' href='#' aria-label='Previous' $startdisabled>
      <span aria-hidden='true'><i style='font-size: 10px' class='fa fa-fast-backward text-sm text-primary'></i></span>
    </button>
  </li>
  <li id='prevbtn' class='page-item' onclick=$prevclick>
    <button class='page-link' href='#' aria-label='Previous' $prevdisabled>
      <span aria-hidden='true'>&laquo;</span>
    </button>
  </li>";

if (($data['pageno'] - 2) > 0) {
  $grid .= "<li class='page-item' onclick='nextCollectionPage(" . ($data['pageno'] - 2) . ")'>
  <a class='page-link' href='#'>
    " . ($data['pageno'] - 2) . "
  </a>
</li>";
}

if (($data['pageno'] - 1) > 0 && $data['pageno'] != 1) {
  $grid .= "<li class='page-item' onclick='nextCollectionPage(" . ($data['pageno'] - 1) . ")'>
<a class='page-link' href='#'>
  " . ($data['pageno'] - 1) . "
</a>
</li>";
}

$grid .= "<li class='page-item active'>
<a class='page-link' href='#'>
  " . ($data['pageno']) . "
</a>
</li>";

if (($data['pageno'] + 1) < $data["totalpages"] || ($data['pageno'] + 1) == $data["totalpages"]) {
  $grid .= "<li class='page-item' onclick='nextCollectionPage(" . ($data['pageno'] + 1) . ")'>
<a class='page-link' href='#'>
  " . ($data['pageno'] + 1) . "
</a>
</li>";
}

if (($data['pageno'] + 2) < $data["totalpages"]) {
  $grid .= "<li class='page-item' onclick='nextCollectionPage(" . ($data['pageno'] + 2) . ")'>
<a class='page-link' href='#'>
  " . ($data['pageno'] + 2) . "
</a>
</li>";
}

$nextclick = $data['pageno'] < $data["totalpages"] ? "nextCollectionPage(" . ($data['pageno'] + 1) . ")" : "";
$nextdisabled = ($data['pageno'] + 1 > $data["totalpages"]) ? "disabled" : "";
$enddisabled = ($data['pageno'] == $data["totalpages"]) ? "disabled" : "";

$grid .= "<li id='nextbtn' class='page-item' onclick=$nextclick>
    <button class='page-link' href='#' aria-label='Next' $nextdisabled>
      <span aria-hidden='true'>&raquo;</span>
    </button>
  </li>
  <li id='nextbtn' class='page-item' onclick='nextCollectionPage(" . $data["totalpages"] . ")'>
    <button class='page-link' href='#' aria-label='Next' $enddisabled>
      <span aria-hidden='true'><i style='font-size: 10px' class='fa fa-fast-forward text-sm text-primary'></i></span>
    </button>
  </li>
</ul>
</nav></div>";

echo $grid;
