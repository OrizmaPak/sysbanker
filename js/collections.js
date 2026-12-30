function addRow() {
  const row = document.getElementById("collectionform");
  let id = `file${Math.ceil(Math.random() * 20000000000000)}`;

  const template = `<div class='row addedRow mb-4' style='position:relative'; id='${id}'>
                <div class='col-md-3'>
                    <div class='form-group'>
                        <input type='date' id='date' name='date[]' data-id='${id}' class='form-control date' title='Select Date' value='${new Date()
    .toISOString()
    .substring(0, 10)}'/>
                    </div>
                </div>
                <div class='col-md-3'>
                    <div class='form-group'>
                       <input type='text' id='accountnumber' name='accountnumber[]' placeholder='Account Number' class='form-control accountnumber' title='Account Number' />
                       <small class='text-center'></small>
                    </div>
                </div>
                <div class='col-md-3'>
                    <div class='form-group'>
                        <input type='text' id='credit' name='credit[]' placeholder='Amount' class='form-control credit' title='Enter Credit Amount' />
                    </div>
                </div>
                <div class='col-md-3'>
                    <div class='form-group'>
                       <input type='text' id='description' name='description[]' class='form-control description' title='Enter description' placeholder='Description'/>
                    </div>
                </div>
                 <button id='${id}' onclick="removeField('${id}')" style='position:absolute;bottom:-17px;right:15px;' class='btn btn-sm btn-danger rbtn'><i class="fa fa-minus-circle" aria-hidden="true" ></i> Remove</button>
            </div>`;

  row.insertAdjacentHTML("beforeend", template);
}

function removeField(id) {
  const row = document.querySelectorAll(".addedRow");
  row.forEach((item) => {
    if (item.id === id) {
      document.getElementById("collectionform").removeChild(document.getElementById(id));
    }
  });
}

function validateAddCollections() {
  let errors = 0;
  let mssg = "";
  const digitRegex = /^[0-9]+$/;
  const descriptions = document.querySelectorAll(".description");
  const accountnumbers = document.querySelectorAll(".accountnumber");
  const accountname = document.querySelectorAll(".accountname");
  const dates = document.querySelectorAll(".date");
  const credits = document.querySelectorAll(".credit");

  descriptions.forEach((description, index) => {
    if (description.value.trim() === "") {
      mssg += `Description ${index + 1} is empty<br/>`;
      errors++;
      description.classList.add("border-danger");
    } else {
      description.classList.remove("border-danger");
    }
  });

  accountnumbers.forEach((accountnumber, index) => {
    if (accountnumber.value.trim() == "") {
      mssg += `Account number ${index + 1} is not valid<br/>`;
      errors++;
      accountnumber.classList.add("border-danger");
    } else {
      if (accountnumber.nextElementSibling.innerHTML === "Does Not Exist") {
        mssg += `Account number ${index + 1} is does not match any record<br/>`;
        errors++;
        accountnumber.classList.add("border-danger");
      } else {
        accountnumber.classList.remove("border-danger");
      }
    }
  });

  dates.forEach((date, index) => {
    if (date.value.trim() === "") {
      mssg += `Date ${index + 1} is empty<br/>`;
      errors++;
      date.classList.add("border-danger");
    } else {
      date.classList.remove("border-danger");
    }
  });

  credits.forEach((credit, index) => {
    if (credit.value.trim() !== "") {
      if (!digitRegex.test(credit.value)) {
        mssg += `Credit ${index + 1} is empty<br/>`;
        errors++;
        credit.classList.add("border-danger");
      } else {
        credit.classList.remove("border-danger");
      }
    }
  });

  if (errors > 0) {
    toastr.error(mssg);
    return false;
  } else {
    return true;
  }
}

async function openAddCollections() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("collections.php");
  const addInput = document.getElementById("addInput");
  const savebutton = document.getElementById("savebutton");
  const uploadbtn = document.getElementById("uploadbtn");

  window.addEventListener("click", (e) => {
    if (e.target.id === "accountnumber") {
      e.target.addEventListener("change", async (e) => {
        const today = new Date();

        const params = new FormData();
        params.append("accountnumber", e.target.value);
        params.append("curdate", `${today.getFullYear()}-${today.getMonth()}-${today.getDay()}`);
        const result = await httpRequest("scripts/retrieveaccountinfo.php", params);
        var userdata = $.parseXML(result);
        e.target.nextElementSibling.innerHTML = userdata.getElementsByTagName("accountname")[0].firstChild.nodeValue;
      });
    }
  });

  addInput.addEventListener("click", (e) => {
    e.preventDefault();
    addRow();
  });
  savebutton.addEventListener("click", (e) => {
    e.preventDefault();
    saveAddCollections();
  });

  uploadbtn.addEventListener("click", (e) => {
    e.preventDefault();
    addBulkCollections();
  });
}

async function addBulkCollections() {
  const excelfile = document.getElementById("excelfile");
  const uploadbtn = document.getElementById("uploadbtn");
  let mssg = "";
  let errors = 0;

  if (excelfile.value.trim().length < 1) {
    errors++;
    excelfile.classList.add("border-danger");
    mssg += `Please select file to upload<br/>`;
  }

  if (excelfile.value.trim().length > 1) {
    let filetype = excelfile.value.substring(excelfile.value.lastIndexOf(".") + 1).toLowerCase();
    ["xls", "xlsx", "XLS", "XLSX"].includes(filetype)
      ? excelfile.classList.remove("border-danger")
      : (errors++, excelfile.classList.add("border-danger"), (mssg += `Document format must be xls<br/>`));
  }

  if (errors > 0) {
    toastr.error(mssg);
    return;
  }

  excelfile.classList.remove("border-danger");

  try {
    const params = new FormData();
    params.append("excelfile", excelfile.files[0]);
    params.append("filename", excelfile.files[0].name);

    uploadbtn.innerHTML = `<i class="spinner-border spinner-border-sm" role="status"></i>&nbsp;&nbsp;processing...`;
    uploadbtn.disabled = true;
    const result = await httpJsonRequest("scripts/bulkcollectionscript.php", params);
    uploadbtn.innerHTML = `Upload file&nbsp;<i class='fa fa-upload'></i>`;
    uploadbtn.disabled = false;

    if (result.status) {
      toastr.success(result.message);
      document.getElementById("excelfileform").reset();
    } else {
      toastr.warning(result.message);
      showResponse(result.log);
    }
  } catch (error) {
    console.error(error);
    uploadbtn.innerHTML = `Upload file&nbsp;<i class='fa fa-upload'></i>`;
    uploadbtn.dsabled = false;
  }
}

async function saveAddCollections() {
  if (!validateAddCollections()) return;

  const params = new FormData(document.getElementById("collectionform"));
  showLoader();
  const result = await httpJsonRequest("scripts/collectionscript.php", params);
  hideLoader();

  if (result.status) {
    toastr.success(result.message);
    openAddCollections();
  } else {
    toastr.warning(result.message);
    showResponse(result.log);
  }
}

async function openApproveCollections() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("approvecollections.php");
  const collectiontotal = document.getElementById("collectiontotal");
  const totalamount = document.getElementById("totalamount");
  const resetbtn = document.getElementById("resetbtn");
  const selectall = document.getElementById("selectall");
  const approvebtn = document.getElementById("approvebtn");
  const declinebtn = document.getElementById("declinebtn");
  const collectorname = document.getElementById("collectorname");
  const confirmbtn = document.getElementById("confirm-btn");
  const actiontype = document.getElementById("actiontype");

  collectiontotal.innerHTML = totalamount.value;

  collectorname.addEventListener("change", (e) => {
    getCollectorsCollection();
  });

  resetbtn.addEventListener("click", (e) => {
    e.preventDefault();
    document.querySelectorAll(".checkbox").forEach((checkbox) => {
      checkbox.checked = false;
    });
  });

  selectall.addEventListener("click", (e) => {
    e.preventDefault();
    document.querySelectorAll(".checkbox").forEach((checkbox) => {
      checkbox.checked = true;
    });
  });

  approvebtn.addEventListener("click", (e) => {
    e.preventDefault();
    let checkcount = 0;
    document.querySelectorAll(".checkbox").forEach((checkbox) => {
      if (checkbox.checked === true) {
        checkcount++;
      }
    });
    if (checkcount === 0) {
      toastr.warning("Please select a collection to approve");
      return;
    }
    actiontype.value = "approve";
    alertConfirm();
  });

  declinebtn.addEventListener("click", (e) => {
    e.preventDefault();
    let checkcount = 0;
    document.querySelectorAll(".checkbox").forEach((checkbox) => {
      if (checkbox.checked === true) {
        checkcount++;
      }
    });
    if (checkcount === 0) {
      toastr.warning("Please select a collection to decline");
      return;
    }
    actiontype.value = "decline";
    alertConfirm();
  });

  confirmbtn.addEventListener("click", (e) => {
    approveCollections();
  });
}

async function getCollectorsCollection() {
  const collectorname = document.getElementById("collectorname");
  const collectiontotal = document.getElementById("collectiontotal");

  const loadingcollections = document.getElementById("loadingcollections");
  const collectioncontainer = document.getElementById("collections-container");
  const param = new FormData();
  param.append("collector", collectorname.options[collectorname.selectedIndex].value);
  loadingcollections.classList.remove("hide");
  collectioncontainer.innerHTML = await httpPost("collectorscollection.php", param);

  collectiontotal.innerHTML = document.getElementById("totalamount").value;
  loadingcollections.classList.add("hide");
}

function getCollectionApprovalParams() {
  const params = new FormData();
  const checkboxes = document.querySelectorAll(".checkbox");
  let checkids = "";

  checkboxes.forEach((checkbox) => {
    if (checkbox.checked === true) {
      checkids += checkids === "" ? checkbox.value : `|${checkbox.value}`;
    }
  });

  params.append("collections", checkids);
  return params;
}

async function approveCollections() {
  closeConfirm();
  showLoader();
  const actiontype = document.getElementById("actiontype");
  let url = "";

  if (actiontype.value == "approve") url = "approvecollectionscript.php";
  if (actiontype.value == "decline") url = "declinecollectionscript.php";
  const result = await httpJsonRequest(`scripts/${url}`, getCollectionApprovalParams());
  hideLoader();
  getCollectorsCollection();
  showResponse(result.message);
}

async function openViewCollections() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("viewcollections.php");
  const searchbtn = document.getElementById("searchbtn");

  searchbtn.addEventListener("click", (e) => {
    e.preventDefault();
    nextCollectionPage(1);
  });
}

async function nextCollectionPage(pageno) {
  const params = new FormData();
  params.append("startdate", document.getElementById("startdate").value);
  params.append("enddate", document.getElementById("enddate").value);
  params.append("term", document.getElementById("term").value);
  params.append("pageno", pageno);

  showLoader();
  const result = await httpRequest("scripts/viewcollectionsscript.php", params);
  hideLoader();
  document.getElementById("collection-wrapper").innerHTML = result;
}

async function openCollectionsReport() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("collectionsreport.php");
  const searchbtn = document.getElementById("searchbtn");
  const term = document.getElementById("term");
  // const printbtn = document.getElementById("printbtn");

  term.addEventListener("input", (e) => {
    if (e.target.value === "") {
      $(`#reporttype option[value='ALL']`).prop("selected", true);
    } else {
      $(`#reporttype option[value='COLLECTOR']`).prop("selected", true);
    }
  });

  // printbtn.addEventListener("click", (e) => {
  //   e.preventDefault();
  //   printResult();
  // });

  searchbtn.addEventListener("click", (e) => {
    e.preventDefault();
    generateCollectionReport();
  });

  // var exportdoc = document.getElementById("exportbutton");
  // exportdoc.addEventListener("click", (e) => {
  //   e.preventDefault();
  //   exportExcel("#resulttable", `collectionsreport${new Date().toLocaleString().split(",")[0].replace(/["/"]/g, "_")}`);
  // });
}

async function generateCollectionReport() {
  const reporttype = document.getElementById("reporttype");
  const term = document.getElementById("term");

  if (reporttype.options[reporttype.selectedIndex].value == "COLLECTOR" && term.value.trim() === "") {
    toastr.error("collector name is required when a report type is for specific collector");
    return;
  }

  const result = await httpRequest("scripts/collectionsreportscript.php", new FormData(document.getElementById("collectionsreportform")));
  document.getElementById("resultdiv").innerHTML = result;
}

const addcollection = document.getElementById("addcollection");
if (addcollection) addcollection.addEventListener("click", openAddCollections, false);

const approvecollections = document.getElementById("approvecollections");
if (approvecollections) approvecollections.addEventListener("click", openApproveCollections, false);

const viewcollections = document.getElementById("viewcollections");
if (viewcollections) viewcollections.addEventListener("click", openViewCollections, false);

const collectionsreport = document.getElementById("collectionsreport");
if (collectionsreport) collectionsreport.addEventListener("click", openCollectionsReport, false);
