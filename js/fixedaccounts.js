function validateFixedAccountInterest() {
  var flag = 1;
  var mssg = "";
  if (document.getElementById("accountname").value.length < 1) {
    mssg += "Account Name is Invalid <br />";
    flag = 0;
  }

  if (document.getElementById("accountnumber").value.length < 1) {
    mssg += "Invalid Account Number <br />";
    flag = 0;
  }

  if (document.getElementById("amount").value.length < 1 || isNaN(parseFloat(reverseCurrencyFormat(document.getElementById("amount").value)))) {
    mssg += "Invalid amount <br />";
    flag = 0;
  }

  if (document.getElementById("interestrate").value.length < 1 || isNaN(parseFloat(document.getElementById("interestrate").value))) {
    mssg += "Invalid interest rate <br />";
    flag = 0;
  }

  if (document.getElementById("actiontotake").value.length < 1) {
    mssg += "Invalid Account Number <br />";
    flag = 0;
  }

  if (document.getElementById("duration").disabled == false) {
    if (document.getElementById("duration").value.length < 1) {
      mssg += "please fill in next duration <br />";
      flag = 0;
    }
  }

  if (document.getElementById("description").value.length < 1) {
    mssg += "Description is empty <br />";
    flag = 0;
  }
  const othercharge = document.getElementById("othercharges");
  const otherchargedescription = document.getElementById("otherchargedescription");
  if (othercharge.value.length > 1 && othercharge.value.trim() !== "") {
    if (!/[0-9]/.test(reverseCurrencyFormat(othercharge.value))) {
      mssg += "Other charge is invalid <br />";
      flag = 0;
    }

    if (otherchargedescription.value.length < 1) {
      mssg += "Other charge description is empty <br />";
      flag = 0;
    }
  }

  if (flag == 0) {
    toastr.error(mssg);
    return false;
  } else {
    return true;
  }
}

function getFixedAccountInterestParams() {
  var paramstr = new FormData(document.getElementById("fixedinterestform"));
  paramstr.append("duration", document.getElementById("duration").value);
  paramstr.append("durationfactor", document.getElementById("durationfactor").value);
  paramstr.append("amount", reverseCurrencyFormat(document.getElementById("amount").value));
  paramstr.append("othercharges", reverseCurrencyFormat(document.getElementById("othercharges").value));
  return paramstr;
}

async function openFixedInterest() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("fixedaccountinterest.php");

  formatCurrencyInput(["#amount", "#othercharges"]);

  const actiontotake = document.getElementById("actiontotake");
  const duration = document.getElementById("duration");
  const ref = document.getElementById("ref");
  const accountnumber = document.getElementById("accountnumber");
  const durationfactor = document.getElementById("durationfactor");
  const retrievebtn = document.getElementById("retrievebtn");
  const confirmfixedaccount = document.getElementById("confirmfixedaccount");

  const resetbutton = document.getElementById("resetbutton");
  resetbutton.addEventListener("click", (e) => {
    e.preventDefault();
    resetForm();
  });

  retrievebtn.addEventListener("click", async (e) => {
    e.preventDefault();
    if (ref.value.trim() === "" && accountnumber.value.trim() === "") {
      toastr.error("Please Enter account or reference to retrieve fixed account details");
      return;
    }

    const params = new FormData();
    params.append("accountnumber", accountnumber.value);
    params.append("reference", ref.value);

    try {
      confirmfixedaccount.classList.remove("hide");
      const result = await httpJsonRequest("scripts/getfixedaccountscript.php", params);
      result.status ? dispayFixedData(result.data) : (toastr.error("Record not found"), resetForm());
    } catch ({ message: error }) {
      showResponse(error);
    } finally {
      confirmfixedaccount.classList.add("hide");
    }
  });

  function dispayFixedData(data) {
    document.getElementById("accountnumber").value = data.accountnumber;
    document.getElementById("ref").value = data.reference;
    document.getElementById("accountname").value = data.accountname;
    document.getElementById("interestrate").value = data.interestrate;
    document.getElementById("openingdate").value = data.openingdate;
    document.getElementById("maturitydate").value = data.maturitydate;
    document.getElementById("amount").value = numberFormat(data.amount);
    $(`#location option[value='${data.location}']`).prop("selected", true);
    $(`#actiontotake option[value='${data.maturityinstruction}']`).prop("selected", true);
    if (data.maturityinstruction.match("ROLL OVER") !== null) {
      document.getElementById("duration").disabled = false;
      document.getElementById("durationfactor").disabled = false;
    } else {
      document.getElementById("duration").disabled = true;
      document.getElementById("durationfactor").disabled = true;
    }
  }

  actiontotake.addEventListener("change", (e) => {
    if (e.target.value.match("ROLL OVER") !== null) {
      duration.disabled = false;
      durationfactor.disabled = false;
    } else {
      duration.disabled = true;
      durationfactor.disabled = true;
    }
  });

  var fsaveaccount = document.getElementById("savebutton");
  fsaveaccount.addEventListener("click", (e) => {
    e.preventDefault();
    saveFixedInterest();
  });
}

async function openFixedReport() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("fixedreport.php");
  var saveaccount = document.getElementById("savebutton");
  saveaccount.addEventListener("click", (e) => {
    e.preventDefault();
    saveFixedReport();
  });

  // var printdoc = document.getElementById("printbutton");
  // printdoc.addEventListener("click", printContainer, false);

  // const exportbtn = document.getElementById("exportbutton");
  // exportbtn.addEventListener("click", (e) => {
  //   e.preventDefault();
  //   exportExcel("#resulttable", `fixedaccount_${Math.ceil(Math.random() * 1000)}`);
  // });
}

async function openFixedAccount() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("fixedaccount.php");

  formatCurrencyInput(["#amount", "#earlyliquidation"]);

  const customeraccountnumber = document.getElementById("accountnumber");
  const customeraccountname = document.getElementById("accountname");
  const confirmcustomer = document.getElementById("confirmcustomer");

  customeraccountnumber.addEventListener("change", async (e) => {
    const params = new FormData();
    params.append("accountnumber", e.target.value);

    confirmcustomer.classList.remove("hide");
    const result = await httpJsonRequest("scripts/verifycustomeraccount.php", params);
    confirmcustomer.classList.add("hide");

    if (result.status) {
      customeraccountname.value = result.data.accountname;
      result.data.gender && (document.getElementById("gender").value = result.data.gender);
      !result.data.gender && ($(`#gender option[value='']`).prop("selected", true));

    } else {
      customeraccountname.value = "Does Not Exist";
    }
  });

  var saveaccount = document.getElementById("savebutton");
  saveaccount.addEventListener("click", saveFixedAccount, false);

  document.getElementById("previewbtn").addEventListener("click", e => {
    e.preventDefault();
    previewCertificate();
  })
}

function getFixedAccountParams() {
  var paramstr = new FormData(document.getElementById("fixedaccountform"));
  paramstr.append("amount", reverseCurrencyFormat(document.getElementById("amount").value));
  paramstr.append("earlyliquidation", reverseCurrencyFormat(document.getElementById("earlyliquidation").value));
  return paramstr;
}

function validateFixedAccount() {
  var flag = 1;
  var mssg = "";
  const accountname = document.querySelector("#accountname");

  if (document.getElementById("accountname").value.length < 1) {
    mssg += "Account Name is Invalid <br />";
    flag = 0;
  }

  if (document.getElementById("accountnumber").value.length < 1) {
    mssg += "Invalid Account Number <br />";
    flag = 0;
  }

  if (document.getElementById("duration").value.length < 1) {
    mssg += "please enter duration <br />";
    flag = 0;
  }

  if (document.getElementById("gender").options[document.getElementById("gender").selectedIndex].value.length < 1) {
    mssg += "Please select gender <br />";
    flag = 0;
  }

  if (document.getElementById("amount").value.length < 1 || isNaN(parseFloat(reverseCurrencyFormat(document.getElementById("amount").value)))) {
    mssg += "Invalid amount entry <br />";
    flag = 0;
  }
  if (document.getElementById("interestrate").value.length < 1 || isNaN(parseFloat(document.getElementById("interestrate").value))) {
    mssg += "Invalid interest rate entry <br />";
    flag = 0;
  }

  if (document.getElementById("openingdate").value.length < 1) {
    mssg += "Opening Date is empty <br />";
    flag = 0;
  }

  if (document.getElementById("payoutoption").value.length < 1) {
    mssg += "Please select interest payout option <br />";
    flag = 0;
  }

  if (document.getElementById("earlyliquidation").value.length < 1) {
    mssg += "Early Liquidation charge is empty <br />";
    flag = 0;
  }

  if (document.getElementById("maturityinstruction").value.length < 1) {
    mssg += "Please select maturity instruction <br />";
    flag = 0;
  }

  if (accountname.value === "Does Not Exist") {
    mssg += `Account number is does not match any record<br/>`;
    flag = 0;
  }

  if (flag == 0) {
    toastr.error(mssg);
    return false;
  } else {
    return true;
  }
}

async function saveFixedAccount() {
  if (!validateFixedAccount()) return;
  const result = await httpRequest("scripts/fixedaccountscript.php", getFixedAccountParams());

  if (result === "Insufficient fund for transaction") {
    showResponse(result);
  } else {
    document.getElementById("sysmainpanel").innerHTML = `
      <div id="printcontainer">
          <div class='d-flex justify-content-center p-2'>
              <button onclick='openFixedAccount()' class='btn btn-sm btn-success text-white m-1'>Add&nbsp;New</button>
              <button onclick='window.print()' type='button' id='print-btn' name='print-btn' class='btn btn-sm btn-primary m-1'>Print&nbsp;<i class='fa fa-print' ></i></button><br/>
          </div>
          <div id='resultdiv'>${result}</div>
      </div>`;
  }
}

async function previewCertificate() {
  if (!validateFixedAccount()) return;
  const result = await httpRequest("scripts/previewfixedaccountscript.php", getFixedAccountParams());

  document.getElementById("previewcontainer").innerHTML = result;
  $("#previewmodal").modal("show");
}

async function saveFixedInterest() {
  if (!validateFixedAccountInterest()) return;
  const actiontotake = document.getElementById("actiontotake");

  const result = await httpRequest("scripts/fixedaccountinterestscript.php", getFixedAccountInterestParams());

  if (result == "bad") {
    showResponse("Fixed Interest as already been calculated for this account");
    return;
  }
  if  (actiontotake.options[actiontotake.selectedIndex].value.match("ROLL OVER") !== null) {
    document.getElementById("sysmainpanel").innerHTML = `
    <div id="printcontainer">
    <div class='d-flex justify-content-center p-2'>
    <button onclick='openFixedAccount()' class='btn btn-sm btn-success text-white m-1'>Add&nbsp;New</button>
    <button onclick='window.print()' type='button' id='print-btn' name='print-btn' class='btn btn-sm btn-primary m-1'>Print&nbsp;<i class='fa fa-print' ></i></button><br/>
    </div>
    ${result}
    </div>`;
  } else {
    showResponse(result);
  }
}

async function saveFixedReport(pageno = 1) {
  var params = new FormData();
  let listlimit = document.getElementById("listlimit");
  params.append("limit", listlimit ? listlimit.value : 20);
  params.append("startdate", document.getElementById("startdate").value);
  params.append("enddate", document.getElementById("enddate").value);
  params.append("filter", document.getElementById("filter").value);
  params.append("columns", document.getElementById("columns").options[document.getElementById("columns").selectedIndex].value);
  params.append("pageno", pageno);

  document.getElementById("printcontainer").innerHTML = await httpRequest("scripts/fixedreportscript.php",  params);
};

retrieveFixedAccount = function (e) {
  if (document.getElementById("reference").value.length < 1) {
    toastr.error("Please enter a reference number");
    return;
  }

  var params = "reference=" + document.getElementById("reference").value;
  var request = getAjaxObject();

  showLoader();
  request.open("POST", "scripts/retrievefixedaccount.php", true);
  request.onreadystatechange = function (e) {
    if (request.readyState == 4) {
      if (request.status == 200) {
        hideLoader();
        if (request.responseXML != null) {
          //maindiv.innerHTML = request.responseText;

          var userdata = request.responseXML;
          document.getElementById("reference").value = userdata.getElementsByTagName("reference")[0].firstChild.nodeValue;
          document.getElementById("accountnumber").value = userdata.getElementsByTagName("accountnumber")[0].firstChild.nodeValue;
          document.getElementById("accountname").value = userdata.getElementsByTagName("accountname")[0].firstChild.nodeValue;
          document.getElementById("gender").value = userdata.getElementsByTagName("gender")[0].firstChild.nodeValue;
          document.getElementById("amount").value = userdata.getElementsByTagName("credit")[0].firstChild.nodeValue;
          document.getElementById("openingdate").value = userdata.getElementsByTagName("openingdate")[0].firstChild.nodeValue;
          document.getElementById("maturitydate").value = userdata.getElementsByTagName("maturitydate")[0].firstChild.nodeValue;
          //   document.getElementById("year").value = userdata.getElementsByTagName("year")[0].firstChild.nodeValue;
          //   document.getElementById("day1").value = userdata.getElementsByTagName("day1")[0].firstChild.nodeValue;
          //   document.getElementById("month1").value = userdata.getElementsByTagName("month1")[0].firstChild.nodeValue;
          //   document.getElementById("year1").value = userdata.getElementsByTagName("year1")[0].firstChild.nodeValue;
          document.getElementById("location").value = userdata.getElementsByTagName("location")[0].firstChild.nodeValue;
          document.getElementById("interestrate").value = userdata.getElementsByTagName("interestrate")[0].firstChild.nodeValue;

          var trf = userdata.getElementsByTagName("location")[0].firstChild.nodeValue;
          if (trf != null) {
            document.getElementById("transfernumber").value = userdata.getElementsByTagName("transfernumber")[0].firstChild.nodeValue;
            document.getElementById("taccount").value = userdata.getElementsByTagName("taccount")[0].firstChild.nodeValue;
            document.getElementById("taccountname").value = userdata.getElementsByTagName("taccountname")[0].firstChild.nodeValue;
            document.getElementById("description").value = userdata.getElementsByTagName("description")[0].firstChild.nodeValue;
          }
        } else {
          //   showResponse("Error reading xml:  " + request.status);
        }
      } else {
        hideLoader();
      }
    }

    e.stopPropagation();
  };

  request.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
  request.setRequestHeader("Content-length", params.length);
  request.setRequestHeader("Connection", "close");
  request.send(encodeURI(params));
};

async function openCertificate(accountnumber) {
  const param = new FormData();
  param.append("accountnumber", accountnumber);
  const result = await httpRequest("scripts/getfixedcertificate.php", param);

  document.getElementById("previewcontainer").innerHTML = `<div id='resultdiv'>${result}</div>`;
  $("#previewmodal").modal("show");
}

async function viewFixedProgress(accountnumber) {
  const param = new FormData();
  param.append("accountnumber", accountnumber);
  const result = await httpRequest("scripts/viewfixedprogress.php", param);

  document.getElementById("progresscontainer").innerHTML = `<div id='resultdiv'>${result}</div>`;
  $("#progressmodal").modal("show");
}

var viewfixedaccounts = document.getElementById("viewfixedaccounts");
if (viewfixedaccounts) viewfixedaccounts.addEventListener("click", openFixedReport, false);

var addfixedaccount = document.getElementById("addfixedaccount");
if (addfixedaccount) addfixedaccount.addEventListener("click", openFixedAccount, false);

var fixedaccountinterest = document.getElementById("fixedaccountinterest");
if (fixedaccountinterest) fixedaccountinterest.addEventListener("click", openFixedInterest, false);
