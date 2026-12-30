function validateLoanPayments() {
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
  if (document.getElementById("credit").value.length < 1 || isNaN(parseFloat(document.getElementById("credit").value))) {
    mssg += "Credit must be a number <br />";
    flag = 0;
  }
  if (document.getElementById("debit").value.length > 1 && isNaN(parseFloat(document.getElementById("debit").value))) {
    mssg += "debit is blank <br />";
    flag = 0;
  }

  // if (document.getElementById("tnumber").value.length < 1) {
  //   mssg += "transaction number is Invalid <br />";
  //   flag = 0;
  // }

  if (document.getElementById("loanamount").value.length < 1) {
    mssg += "Loan Amount is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("interestrate").value.length < 1) {
    mssg += "Interest rate is Invalid <br />";
    flag = 0;
  }

  if (document.getElementById("balance").value.length < 1 || isNaN(parseFloat(document.getElementById("balance").value))) {
    mssg += "outstanding balance must be a number <br />";
    flag = 0;
  }
  if (document.getElementById("balance").value == 0) {
    mssg += "This account has been paid in full. <br />";
    flag = 0;
  }
  if (document.getElementById("lstatus").value == "CLOSED") {
    mssg += "This account is closed. <br />";
    flag = 0;
  }

  if (document.getElementById("description").value.length < 1) {
    mssg += "description is Invalid <br />";
    flag = 0;
  }

  if (flag == 0) {
    toastr.error(mssg);
    return false;
  } else {
    return true;
  }
}

function getLoanPaymentParams() {
  var paramstr = new FormData();
  const debitconnectedaccount = document.getElementById("debitconnectedaccount");
  paramstr.append("accountnumber", document.getElementById("accountnumber").value);
  paramstr.append("accountname", document.getElementById("accountname").value);
  paramstr.append("description", document.getElementById("description").value);
  paramstr.append("credit", document.getElementById("credit").value);
  paramstr.append("debit", document.getElementById("debit").value);
  paramstr.append("debitconnectedaccount", debitconnectedaccount.checked ? "YES" : "NO");
  return paramstr;
}

async function openAddRepayment() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("loanpayments.php");
  const savebtn = document.getElementById("savebutton");
  const resetbtn = document.getElementById("resetbutton");
  const accountnumber = document.getElementById("accountnumber");
  const accountname = document.getElementById("accountname");
  const openingdate = document.getElementById("openingdate");
  const maturitydate = document.getElementById("maturitydate");
  const loanamount = document.getElementById("loanamount");
  const interestrate = document.getElementById("interestrate");
  const balance = document.getElementById("balance");

  accountnumber.addEventListener("change", async e => {
    const res = await retrieveLoanAccountDetails(e.target.value);
    if (res.status) {
      accountname.value = res.data.accountname;
      openingdate.value = res.data.openingdate;
      maturitydate.value = res.data.maturitydate;
      loanamount.value = numberFormat(res.data.amount);
      interestrate.value = res.data.interestrate;
      balance.value = res.data.outstandingbalance;
    } else {
      accountname.value = "Account Does not exist";
      openingdate.value = "";
      maturitydate.value = "";
      loanamount.value = "";
      interestrate.value = "";
      balance.value = "";
    }
  });

  resetbtn.addEventListener("click", e => {
    e.preventDefault();
    resetForm();
  });
  savebtn.addEventListener("click", e => {
    e.preventDefault();
    saveRepayment();
  });
}

async function saveRepayment() {
  if (!validateLoanPayments()) return;
  const result = await httpRequest("scripts/repaymentscript.php", getLoanPaymentParams());
  showResponse(result);
}

async function retrieveLoanAccountDetails(accountnumber) {
  showLoader();
  const params = new FormData();
  params.append("accountnumber", accountnumber);
  const result = await httpJsonRequest("scripts/retrieveloanaccountscript.php", params);
  hideLoader();
  return result;
}

async function retrieveRepayment() {
  const accountpattern = /[0-9]{6,}/;
  const accountnumber = document.getElementById("accountnumber");
  if (accountnumber.value.trim() === "" || !accountpattern.test(accountnumber.value)) {
    toastr.error("Please enter a valid account number");
    return;
  }
  const params = new FormData();
  params.append("accountnumber", accountnumber.value);
  document.getElementById("resultdiv").innerHTML = await httpRequest("scripts/viewrepaymentscript.php", params);

  formatCurrencyInput(["#debit", "#credit"]);

  const submitpayment = document.getElementById("submitpayment");

  submitpayment.addEventListener("click", e => {
    e.preventDefault();
    submitRepayments();
  });
}

function validateMakeRepayment() {
  let errors = 0;
  let mssg = "";
  const credit = document.getElementById("credit");
  const debit = document.getElementById("debit");
  const accountnumber = document.getElementById("accountnumber");
  const accountname = document.getElementById("accountname");

  credit.value.trim() === "" || isNaN(parseFloat(credit.value))
    ? (credit.classList.add("border-danger"), errors++, (mssg += "Credit is invalid <br/>"))
    : credit.classList.remove("border-danger");
  debit.value.trim() !== "" && isNaN(parseFloat(debit.value))
    ? (debit.classList.add("border-danger"), errors++, (mssg += "Debit is invalid <br/>"))
    : debit.classList.remove("border-danger");
  accountnumber.value.trim() === ""
    ? (accountnumber.classList.add("border-danger"), errors++, (mssg += "Account number is empty <br/>"))
    : accountnumber.classList.remove("border-danger");
  accountname.value.trim() === ""
    ? (accountname.classList.add("border-danger"), errors++, (mssg += "Account name is empty <br/>"))
    : accountname.classList.remove("border-danger");

  if (errors > 0) {
    toastr.error(mssg);
    return false;
  } else {
    return true;
  }
}

async function submitRepayments() {
  if (!validateMakeRepayment()) return;
  $("#repaymentmodal").modal("hide");

  const credit = document.getElementById("credit");
  const debit = document.getElementById("debit");

  const param = new FormData(document.getElementById("makerepaymentform"));
  param.append("credit", reverseCurrencyFormat(credit.value));
  param.append("debit", reverseCurrencyFormat(debit.value));
  
  const debitconnectedaccount = document.getElementById("debitaccount");

  param.append("debitconnectedaccount", debitconnectedaccount.checked ? "YES" : "NO");
  const result = await httpRequest("scripts/schedulerepaymentscript.php", param);
  retrieveRepayment();
  showResponse(result);
}

async function openViewRepayment() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("viewloanrepayments.php");
  const retrievebutton = document.getElementById("retrievebutton");
  retrievebutton.addEventListener("click", retrieveRepayment, false);
}

function setScheduleid(id) {
  document.getElementById("scheduleid").value = id;
  $("#repaymentmodal").modal("show");
}

async function openUploadRepayments() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("uploadrepayment.php");
  const resetbtn = document.getElementById("resetbutton");
  const savebtn = document.getElementById("savebutton");

  resetbtn.addEventListener("click", e => {
    e.preventDefault();
    document.getElementById("uploadrepayment").reset();
  });

  savebtn.addEventListener("click", e => {
    e.preventDefault();
    saveUploadRepayments();
  });
}

function validateUploadRepayments() {
  let errors = 0;
  let mssg = "";
  let docType = ["xls", "XLS", "xlsx", "XLSX"];
  const execdoc = document.getElementById("exceldoc");
  const date = document.getElementById("date");

  date.value.trim().length < 1 ? (errors++, (mssg += "Please select a date <br/>")) : null;
  execdoc.value.length < 1 ? (errors++, (mssg += "Please select an excel document <br/>")) : null;
  if (execdoc.value.length > 0) {
    if (!docType.includes(execdoc.value.substring(execdoc.value.lastIndexOf(".") + 1).toLowerCase())) {
      errors++;
      mssg += "Document format must be xls or xlsx <br/>";
    }
  }

  if (errors > 0) {
    toastr.error(mssg);
    return false;
  } else {
    return true;
  }
}

async function saveUploadRepayments() {
  if (!validateUploadRepayments()) return;
  const params = new FormData(document.getElementById("uploadrepayment"));
  const result = await httpRequest("scripts/uploadrepaymentscript.php", params);
  showResponse(result);
}

const addrepayment = document.getElementById("addrepayment");
if (addrepayment) addrepayment.addEventListener("click", openAddRepayment, false);

const viewrepayments = document.getElementById("viewrepayments");
if (viewrepayments) viewrepayments.addEventListener("click", openViewRepayment, false);
