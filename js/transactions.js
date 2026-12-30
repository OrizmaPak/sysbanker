function validateTransaction() {
  const cashierwlimit = document.querySelector(".cashierwlimit");
  const cashierdlimit = document.querySelector(".cashierdlimit");
  const debit = document.getElementById("debit");
  const credit = document.getElementById("credit");
  const approvelater = document.querySelector("#approvelater");
  const approvetransaction = document.getElementById("approvetransaction");
  var flag = 1;
  var mssg = "";
  if (Number(debit.value) > Number(cashierwlimit.value) && !approvelater.checked && approvetransaction.value.trim().length < 1) {
    mssg += "This Transaction requires approval <br />";
    flag = 0;
  }

  if (Number(credit.value) > Number(cashierdlimit.value) && !approvelater.checked && approvetransaction.value.trim().length < 1) {
    mssg += "This Transaction requires approval <br />";
    flag = 0;
  }

  if (document.getElementById("accountname").value.length < 1) {
    mssg += "Account Name is Invalid <br />";
    flag = 0;
  }

  if (document.getElementById("accountname").value.trim() == "Does Not Exist") {
    mssg += "Account does not exist <br />";
    flag = 0;
  }

  if (document.getElementById("accountnumber").value.length < 1) {
    mssg += "Invalid Account Number <br />";
    flag = 0;
  }
  if (document.getElementById("reference").value.trim() === "") {
    mssg += "Invalid transaction number <br />";
    flag = 0;
  }
  if (document.getElementById("credit").value.length > 0 && document.getElementById("debit").value.length > 0) {
    mssg += "The transaction is either debit or credit, and not both <br />";
    flag = 0;
  }
  if (document.getElementById("credit").value.length < 1 && document.getElementById("debit").value.length < 1) {
    mssg += "The transaction must be either debit or credit transaction <br />";
    flag = 0;
  }
  if (document.getElementById("credit").value.length > 0 && isNaN(parseFloat(document.getElementById("credit").value))) {
    mssg += "Invalid Credit entry <br />";
    flag = 0;
  }

  if (document.getElementById("debit").value.length > 0 && isNaN(parseFloat(document.getElementById("debit").value))) {
    mssg += "Invalid debit entry <br />";
    flag = 0;
  }

  if (document.getElementById("description").value.length < 1) {
    mssg += "Description is invalid <br />";
    flag = 0;
  }
  if (document.getElementById("day").options[document.getElementById("day").selectedIndex].value.length < 1) {
    mssg += "Please select date <br />";
    flag = 0;
  }
  if (document.getElementById("month").options[document.getElementById("month").selectedIndex].value.length < 1) {
    mssg += "Please select date <br />";
    flag = 0;
  }
  if (document.getElementById("year").options[document.getElementById("year").selectedIndex].value.length < 1) {
    mssg += "Please select date <br />";
    flag = 0;
  }
  if(document.getElementById("glaccount").style.visibility = "visible"){
	  //alert("GL Account box is visible");
	  //if (document.getElementById("glaccount").options[document.getElementById("glaccount").selectedIndex].value.length < 1) {
	  if (document.getElementById("glaccount").value.length < 1) {
		//mssg += "Please select glaccount <br />";
		//flag = 0;
	  }
  }
  if (document.getElementById("cashaccount").options[document.getElementById("cashaccount").selectedIndex].value.length < 1) {
    mssg += "Please select cash account <br />";
    flag = 0;
  }

  var pmethod = document.getElementById("paymethod").value;
  if (pmethod == "Transfer" || pmethod == "Cheque") {
    if (document.getElementById("chequeleafnumber").value.length < 1) {
      mssg += "Cheque Leaf/Transfer No. is invalid <br />";
      flag = 0;
    }
    if (document.getElementById("chequeaccountnumber").value.length < 1) {
      mssg += "Cheque/Transfer Account Number is invalid <br />";
      flag = 0;
    }
    if (document.getElementById("chequeaccountname").value.length < 1) {
      mssg += "Cheque/Transfer Account Name is invalid <br />";
      flag = 0;
    }
    if (document.getElementById("bankname").value.length < 1 && document.getElementById("cqaccountname").value == "Does Not Exist") {
      mssg += "Cheque/Transfer Account Number is invalid <br />";
      flag = 0;
    }
  }

  const thousand = document.getElementById("thousands");
  const debitcol = document.getElementById("debit");
  const creditcol = document.getElementById("credit");
  const fiveh = document.getElementById("fivehundreds");
  const twoh = document.getElementById("twohundreds");
  const oneh = document.getElementById("onehundreds");
  const fifty = document.getElementById("fiftys");
  const twenty = document.getElementById("twentys");
  const tens = document.getElementById("tens");
  const fives = document.getElementById("fives");
  const twos = document.getElementById("twos");
  const ones = document.getElementById("ones");
  const set = document.getElementById("setdenomination").checked ? "YES" : "NO";

  if (set == "YES") {
    if (debitcol.value.length > 0 || creditcol.value.length > 0) {
      if (
        thousand.value.trim() == "" &&
        fiveh.value.trim() == "" &&
        twoh.value.trim() == "" &&
        oneh.value.trim() == "" &&
        fifty.value.trim() == "" &&
        twenty.value.trim() == "" &&
        tens.value.trim() == "" &&
        fives.value.trim() == "" &&
        twos.value.trim() == "" &&
        ones.value.trim() == ""
      ) {
        mssg += "Please set domination value else turn off `specify denomination`<br />";
        flag = 0;
      }
    }
  }

  if (flag == 0) {
    toastr.error(mssg);
    return false;
  } else {
    return true;
  }
}

function validateTill() {
  var flag = 1;
  var mssg = "";
  if (document.getElementById("from").value.length < 1) {
    mssg += "please select source <br />";
    flag = 0;
  }

  if (document.getElementById("to").value.length < 1) {
    mssg += "Please select recipient <br />";
    flag = 0;
  }

  if (document.getElementById("description").value.length < 1) {
    mssg += "Invalid Description <br />";
    flag = 0;
  }

  if (document.getElementById("total").value.length < 1 || isNaN(parseFloat(reverseCurrencyFormat(document.getElementById("total").value)))) {
    mssg += "Invalid Grand Total <br />";
    flag = 0;
  }

  if (document.getElementById("date").value.length < 1) {
    mssg += "Please select date <br />";
    flag = 0;
  }

  if (flag == 0) {
    toastr.error(mssg);
    return false;
  } else {
    return true;
  }
}

function validateUploadTransaction() {
  let errors = 0;
  let mssg = "";
  let docType = ["xls", "XLS", "xlsx", "XLSX"];
  const stringRegex = /[a-zA-Z0-9]{2,}/;
  const date = document.getElementById("date");
  const doctitle = document.getElementById("documenttitle");
  const execdoc = document.getElementById("exceldoc");
  const cashaccount = document.getElementById("cashaccount");
  const glaccount = document.getElementById("glaccount");
  const description = document.getElementById("description");

  date.value.trim().length < 1 ? (errors++, (mssg += "Please select a date <br/>")) : null;
  doctitle.value.trim().length < 1 ? (errors++, (mssg += "Document title is empty <br/>")) : null;
  cashaccount.value.trim().length < 1 ? (errors++, (mssg += "Cash Account is not selected<br/>")) : null;
  glaccount.value.trim().length < 1 ? (errors++, (mssg += "GL Account is not selected <br/>")) : null;
  execdoc.value.length < 1 ? (errors++, (mssg += "Please select an excel document <br/>")) : null;
  if (execdoc.value.length > 0) {
    if (!docType.includes(execdoc.value.substring(execdoc.value.lastIndexOf(".") + 1).toLowerCase())) {
      errors++;
      mssg += "Document format must be xls or xlsx <br/>";
    }
  }

  if (description.value.length > 0) {
    !stringRegex.test(description.value) ? (errors++, (mssg += "Invalid Description <br/>")) : null;
  }

  if (errors > 0) {
    toastr.error(mssg);
    return false;
  } else {
    return true;
  }
}

function getTransactionParams() {
  const approvelater = document.querySelector("#approvelater");
  const approvaltype = approvelater.checked ? "LATER" : "NOW";
  var paramstr = new FormData(document.querySelector("#transactionform"));
  paramstr.append("credit", reverseCurrencyFormat(document.getElementById("credit").value));
  paramstr.append("debit", reverseCurrencyFormat(document.getElementById("debit").value));  
  paramstr.append("thousands", document.getElementById("thousands").value);
  paramstr.append("fivehundreds", document.getElementById("fivehundreds").value);
  paramstr.append("twohundreds", document.getElementById("twohundreds").value);
  paramstr.append("onehundreds", document.getElementById("onehundreds").value);
  paramstr.append("fiftys", document.getElementById("fiftys").value);
  paramstr.append("twentys", document.getElementById("twentys").value);
  paramstr.append("tens", document.getElementById("tens").value);
  paramstr.append("fives", document.getElementById("fives").value);
  paramstr.append("twos", document.getElementById("twos").value);
  paramstr.append("ones", document.getElementById("ones").value);
  paramstr.append("setdenomination", document.getElementById("setdenomination").checked ? "YES" : "NO");
  paramstr.append("transactiontype", document.getElementById("transactiontype").options[document.getElementById("transactiontype").selectedIndex].value);
  //   paramstr.append("accountnumber", document.getElementById("accountnumber").value);
  //   paramstr.append("accountname", document.getElementById("accountname").value);
  //   paramstr.append("reference", document.getElementById("reference").value);
  //   paramstr.append("paymethod", document.getElementById("paymethod").options[document.getElementById("paymethod").selectedIndex].value);
  //   paramstr.append("description", document.getElementById("description").value);
  //   paramstr.append("day", document.getElementById("day").options[document.getElementById("day").selectedIndex].value);
  //   paramstr.append("month", document.getElementById("month").options[document.getElementById("month").selectedIndex].value);
  //   paramstr.append("year", document.getElementById("year").options[document.getElementById("year").selectedIndex].value);
  //   paramstr.append("glaccount", document.getElementById("glaccount").options[document.getElementById("glaccount").selectedIndex].value);
  //   paramstr.append("cashaccount", document.getElementById("cashaccount").options[document.getElementById("cashaccount").selectedIndex].value);
  //   paramstr.append("chequeaccountnumber", document.getElementById("chequeaccountnumber").value);
  //   paramstr.append("chequeaccountname", document.getElementById("chequeaccountname").value);
  //   paramstr.append("chequeleafnumber", document.getElementById("chequeleafnumber").value);
  //   paramstr.append("bankname", document.getElementById("bankname").value);
  //   paramstr.append("approvetransaction", document.getElementById("approvetransaction").value);
  paramstr.append("authorized", approvaltype);
  return paramstr;
}

function getTransactionReportParams() {
  var paramstr = new FormData();

  paramstr.append("category", document.getElementById("category").options[document.getElementById("category").selectedIndex].value);
  paramstr.append("startdate", document.getElementById("startdate").value);
  paramstr.append("enddate", document.getElementById("enddate").value);

  return paramstr;
}

function getStatementParams() {
  var paramstr = new FormData();

  paramstr.append("accountnumber", document.getElementById("accountnumber").value);
  paramstr.append("accountname", document.getElementById("accountname").value);
  paramstr.append("startdate", document.getElementById("startdate").value);
  paramstr.append("enddate", document.getElementById("enddate").value);

  return paramstr;
}

function getCashierReportParams() {
  var paramstr = new FormData();

  paramstr.append("cashierid", document.getElementById("cashierid").value);
  paramstr.append("category", document.getElementById("category").options[document.getElementById("category").selectedIndex].value);
  paramstr.append("startdate", document.getElementById("startdate").value);
  paramstr.append("enddate", document.getElementById("enddate").value);
  return paramstr;
}
function getCashierReportSummaryParams() {
  var paramstr = new FormData();

  paramstr.append("cashierid", document.getElementById("cashierid").value);
  paramstr.append("category", document.getElementById("category").options[document.getElementById("category").selectedIndex].value);
  paramstr.append("startdate", document.getElementById("startdate").value);
  //paramstr.append("enddate", document.getElementById("enddate").value);
  return paramstr;
}
function getUploadTransactionParams() {
  const params = new FormData(document.getElementById("uploadtransactionform"));
  const approvelater = document.querySelector("#approvelater");
  const approvaltype = approvelater.checked ? "LATER" : "NOW";
  params.append("authorized", approvaltype);
  params.append("password", document.getElementById("approvetransaction").value);
  return params;
}

async function openTransaction () {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("transaction.php");
  formatCurrencyInput(["#debit", "#credit"]);

  const cashierwlimit = document.querySelector(".cashierwlimit");
  const cashierdlimit = document.querySelector(".cashierdlimit");
  const debit = document.getElementById("debit");
  const credit = document.getElementById("credit");
  const approvelater = document.querySelector("#approvelater");
  const approvetransaction = document.getElementById("approvetransaction");
  const approvalcontainer = document.querySelector(".approval-container");
  const sysfootpanel = document.getElementById("sysfootpanel");
  const accountnumber = document.getElementById("accountnumber");
  const accountname = document.getElementById("accountname");
  const haccountname = document.getElementById("haccountname");
  const confirmaccount = document.getElementById("confirmaccount");

  const paymethod = document.getElementById("paymethod");
  const setdenomination = document.getElementById("setdenomination");
  const denominationcontainer = document.getElementById("denomination-container");
  const setdenominationcontainer = document.getElementById("setdenomination-container");
  denominationcontainer.classList.add("hide");
  const thousand = document.getElementById("thousands");
  const fivehundreds = document.getElementById("fivehundreds");
  const twohundreds = document.getElementById("twohundreds");
  const onehundreds = document.getElementById("onehundreds");
  const fiftys = document.getElementById("fiftys");
  const twentys = document.getElementById("twentys");
  const tens = document.getElementById("tens");
  const fives = document.getElementById("fives");
  const twos = document.getElementById("twos");
  const ones = document.getElementById("ones");
  const transactiontype = document.getElementById("transactiontype");
  const checkcontainer = document.getElementById("check-container");

  function calculateTotal() {
    let sumofdenomination =
      Number(thousand.value) * 1000 +
      Number(fivehundreds.value) * 500 +
      Number(twohundreds.value) * 200 +
      Number(onehundreds.value) * 100 +
      Number(fiftys.value) * 50 +
      Number(twentys.value) * 20 +
      Number(tens.value) * 10 +
      Number(fives.value) * 5 +
      Number(twos.value) * 2 +
      Number(ones.value) * 1;

    if (transactiontype.options[transactiontype.selectedIndex].value === "DEPOSIT") {
      credit.value = sumofdenomination == 0 ? "" : sumofdenomination;
      debit.value = "";
      if (Number(sumofdenomination) > Number(cashierdlimit.value)) {
        approvalcontainer.classList.remove("hide");
        document.getElementById("savebutton").disabled = true;
        showResponse(`<p class='text-danger'>Deposit Limit Exceeded. Approval is required</p>`);
      } else {
        approvalcontainer.classList.add("hide");
        document.getElementById("savebutton").disabled = false;
        hideShowResponse();
      }
    } else {
      debit.value = sumofdenomination == 0 ? "" : sumofdenomination;
      credit.value = "";
      if (Number(sumofdenomination) > Number(cashierwlimit.value)) {
        approvalcontainer.classList.remove("hide");
        document.getElementById("savebutton").disabled = true;
        showResponse(`<p class='text-danger'>Withdrawal Limit Exceeded. Approval is required</p>`);
      } else {
        approvalcontainer.classList.add("hide");
        document.getElementById("savebutton").disabled = false;
        hideShowResponse();
      }
    }
  }

  transactiontype.addEventListener("change", calculateTotal);
  thousand.addEventListener("input", calculateTotal);
  fivehundreds.addEventListener("input", calculateTotal);
  twohundreds.addEventListener("input", calculateTotal);
  onehundreds.addEventListener("input", calculateTotal);
  fiftys.addEventListener("input", calculateTotal);
  twentys.addEventListener("input", calculateTotal);
  tens.addEventListener("input", calculateTotal);
  fives.addEventListener("input", calculateTotal);
  twos.addEventListener("input", calculateTotal);
  ones.addEventListener("input", calculateTotal);

  paymethod.addEventListener("change", (e) => {
    if (e.target.value === "Cash") {
      setdenominationcontainer.classList.remove("hide");
      checkcontainer.classList.add("hide");
    } else if (e.target.value === "Cheque") {
      checkcontainer.classList.remove("hide");
      setdenominationcontainer.classList.remove("hide");
    } else if(e.target.value === "Transfer") {   
      setdenominationcontainer.classList.add("hide");  
      checkcontainer.classList.remove("hide");
    } else {
      setdenomination.checked = false;
      setdenominationcontainer.classList.add("hide");
      checkcontainer.classList.add("hide");
      denominationcontainer.classList.add("hide");
    }

    thousand.value = "";
    fivehundreds.value = "";
    twohundreds.value = "";
    onehundreds.value = "";
    fiftys.value = "";
    twentys.value = "";
    tens.value = "";
    fives.value = "";
    twos.value = "";
    ones.value = "";
  });

  setdenomination.addEventListener("change", (e) => {
    if (e.target.checked) {
      denominationcontainer.classList.remove("hide");
    } else {
      denominationcontainer.classList.add("hide");
    }
  });

  debit.addEventListener("input", (e) => {
    if (reverseCurrencyFormat(e.target.value).trim() == "") {
      approvalcontainer.classList.add("hide");
      document.getElementById("savebutton").disabled = false;
      hideShowResponse();
      return;
    }
    if (Number(reverseCurrencyFormat(e.target.value)) > Number(cashierwlimit.value)) {
      approvalcontainer.classList.remove("hide");
      document.getElementById("savebutton").disabled = true;
      showResponse(`<p class='text-danger'>Withdrawal Limit Exceeded. Approval is required</p>`);
    } else {
      approvalcontainer.classList.add("hide");
      document.getElementById("savebutton").disabled = false;
      hideShowResponse();
    }
  });

  credit.addEventListener("input", (e) => {
    if (reverseCurrencyFormat(e.target.value).trim() == "") {
      approvalcontainer.classList.add("hide");
      document.getElementById("savebutton").disabled = false;
      hideShowResponse();
      return;
    }
    if (Number(reverseCurrencyFormat(e.target.value)) > Number(cashierdlimit.value)) {
      approvalcontainer.classList.remove("hide");
      document.getElementById("savebutton").disabled = true;
      showResponse(`<p class='text-danger'>Deposit Limit Exceeded. Approval is required</p>`);
    } else {
      approvalcontainer.classList.add("hide");
      document.getElementById("savebutton").disabled = false;
      hideShowResponse();
    }
  });

  approvelater.addEventListener("change", (e) => {
    if (Number(reverseCurrencyFormat(debit.value)) > Number(cashierwlimit.value) || Number(reverseCurrencyFormat(credit.value)) > Number(cashierdlimit.value)) {
      if (e.target.checked) {
        document.getElementById("savebutton").disabled = false;
        approvetransaction.disabled = true;
      } else {
        document.getElementById("savebutton").disabled = true;
        approvetransaction.disabled = false;
      }
    }
  });

  approvetransaction.addEventListener("input", (e) => {
    if (Number(reverseCurrencyFormat(debit.value)) > Number(cashierwlimit.value) || Number(reverseCurrencyFormat(credit.value)) > Number(cashierdlimit.value)) {
      if (e.target.value.toString().length >= 4) {
        document.getElementById("savebutton").disabled = false;
        if (approvelater.checked) {
          approvelater.checked = false;
        }
      } else {
        document.getElementById("savebutton").disabled = true;
      }
    }
  });

  accountnumber.addEventListener("change", async (e) => {
    const param = new FormData();
    param.append("accountnumber", e.target.value);
    param.append("curdate", returnCurrentDate());

    confirmaccount.classList.remove("hide");

    const result = await httpJsonRequest("scripts/verifycustomeraccount.php", param);

    // const res = await fetch("scripts/retrieveaccountinfo.php", { method: "POST", headers: new Headers(), body: param });
    // const backcheck = await res.text();
    // var userdata = await $.parseXML(backcheck);

    confirmaccount.classList.add("hide");

    if (result.status) {
      let statusclass = "";
      if (result.data.status == "OPEN") statusclass = "text-success";
      if (result.data.status == "UNVERIFIED") statusclass = "text-primary";
      if (result.data.status == "CLOSE") statusclass = "text-danger";
      if (result.data.status == "BLOCK") statusclass = "text-danger";

      accountname.value = result.data.accountname;

      accountstatus.innerHTML = `Account Status: <span class='${statusclass}'>${result.data.status}</span>`;
      userphoto.src = `images/${result.data.userphotoname}`;
      usersignature.src = `images/${result.data.userphotoname2}`;
      try {
        showResponse("Available Balance for Acct: " + accountnumber.value + " = " + formatcurrency(result.data.balance));
      } catch (ex) {
        showResponse("Available Balance for Acct: " + accountnumber.value + " = " + formatcurrency(result.data.balance));
      }
    } else {
      accountname.value = "Does Not Exist";
      accountstatus.innerHTML = "";
      userphoto.src = "";
      usersignature.src = "";
    }
  });

  document.getElementById("chequeaccountnumber").onchange = async function (event) {
    var chequeaccountnumber = document.getElementById("chequeaccountnumber");
    var chequeaccountname = document.getElementById("chequeaccountname");
    var cqaccountname = document.getElementById("cqaccountname");

    if (document.getElementById("chequeaccountnumber").value.length < 1) return;

    const inparams = new FormData();
    inparams.append("accountnumber", document.getElementById("chequeaccountnumber").value);
    inparams.append("curdate", returnCurrentDate());

    const chequeresult = await httpRequest("scripts/retrieveaccountinfo.php", inparams);
    var userdata = await $.parseXML(chequeresult);

    document.getElementById("chequeaccountname").value = userdata.getElementsByTagName("accountname")[0].firstChild.nodeValue;
    cqaccountname.value = userdata.getElementsByTagName("accountname")[0].firstChild.nodeValue;
    sf.innerHTML = "Available Balance for Acct: " + chequeaccountnumber.value + " = " + formatcurrency(userdata.getElementsByTagName("balance")[0].firstChild.nodeValue);
  };
  var saveaccount = document.getElementById("savebutton");
  saveaccount.addEventListener("click", saveTransaction, false);

  var resetbutton = document.getElementById("resetbutton");
  resetbutton.addEventListener("click", (e) => {
    e.preventDefault();
    resetForm();
    accountstatus.innerHTML = "";
    userphoto.src = "";
    usersignature.src = "";
  });
};

async function openTransactionReport() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("transactionreport.php");
  var saveaccount = document.getElementById("savebutton");
  saveaccount.addEventListener("click", saveTransactionReport, false);

  // var printdoc = document.getElementById("printbutton");
  // printdoc.addEventListener("click", printResult, false);

  // var exportdoc = document.getElementById("exportbutton");
  // exportdoc.addEventListener("click", (e) => {
  //   e.preventDefault();
  //   exportExcel("#resulttable", `transactionreport`);
  // });
};

openTransactionUpdate = function (e) {
  var params = "menuitem=transactionupdate";
  var request = getAjaxObject();

  showLoader();
  request.open("POST", "updatetransaction.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
      if (request.responseText != null) {
        maindiv.innerHTML = request.responseText;

        document.getElementById("accountnumber").onchange = function (event) {
          var accountnumber = document.getElementById("accountnumber");
          var accountname = document.getElementById("accountname");
          var haccountname = document.getElementById("haccountname");

          if (document.getElementById("accountnumber").value.length < 1) return;
          var inparams = "accountnumber=" + document.getElementById("accountnumber").value + "&curdate=" + returnCurrentDate();
          var inrequest = getAjaxObject();
          showLoader();
          inrequest.open("POST", "scripts/retrieveaccountinfo.php", true);

          inrequest.onreadystatechange = function () {
            if (inrequest.readyState == 4) {
              if (inrequest.status == 200) {
                hideLoader();
                var userdata = inrequest.responseXML;
                document.getElementById("accountname").value = userdata.getElementsByTagName("accountname")[0].firstChild.nodeValue;
                haccountname.value = userdata.getElementsByTagName("accountname")[0].firstChild.nodeValue;
                showResponse(
                  "Available Balance for Acct: " +
                    accountnumber.value +
                    " = " +
                    formatcurrency(userdata.getElementsByTagName("balance")[0].firstChild.nodeValue)
                );
              }
            }
            event.preventDefault();
          };

          inrequest.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
          inrequest.setRequestHeader("Content-length", inparams.length);
          inrequest.setRequestHeader("Connection", "close");
          inrequest.send(encodeURI(inparams));
        };

        document.getElementById("reference").addEventListener("change", async e => {
          const params = new FormData();
          params.append("reference", e.target.value);

          showLoader();
          const result = await httpJsonRequest("scripts/retrievetransactionbyreference.php", params);
          hideLoader();
          if (result.status) {
            document.getElementById("credit").value = result.data.credit;
            document.getElementById("debit").value = result.data.debit;
            document.getElementById("description").value = result.data.description;
          }
        });

        var saveaccount = document.getElementById("savebutton");
        saveaccount.addEventListener("click", e => {
          if (
            (document.getElementById("credit").value.length > 0 && isNaN(parseFloat(document.getElementById("credit").value))) ||
            (document.getElementById("debit").value.length > 0 && isNaN(parseFloat(document.getElementById("debit").value)))
          ) {
            toastr.warning("Invalid credit or debit entry");
            return;
          }
          if (
            document.getElementById("reference").value.length < 1 ||
            document.getElementById("accountnumber").value.length < 1 ||
            document.getElementById("description").value.length < 1
          ) {
            toastr.warning("Invalid entries");
            return;
          }
          alertConfirm();
        });

        var updatetransactionconfirmbtn = document.getElementById("updatetransactionconfirmbtn");
        updatetransactionconfirmbtn.addEventListener("click", saveUpdateTransaction, false);

        // var retrtrans = document.getElementById("retrievebutton");
        // retrtrans.addEventListener("click", retrieveUpdateTransaction, false);

        //var deltrans = document.getElementById('deletebutton');
        //deltrans.addEventListener('click',deleteTransaction,false);
      }
    } else {
      hideLoader();
    }
    e.preventDefault();
    e.stopPropagation();
  };

  request.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
  request.setRequestHeader("Content-length", params.length);
  request.setRequestHeader("Connection", "close");
  request.send(encodeURI(params));
};

async function openStatement() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("statement.php");

  var saveaccount = document.getElementById("savebutton");
  saveaccount.addEventListener("click", saveStatement, false);

  // var printdoc = document.getElementById("print-button");
  // printdoc.addEventListener("click", printResult, false);

  // const exportbtn = document.getElementById("export-button");
  // exportbtn.addEventListener("click", e => {
  //   e.preventDefault();
  //   exportExcel("#resulttable", `customerstatement`);
  // });

  var accountnumber = document.getElementById("accountnumber");
  var accountname = document.getElementById("accountname");
  var confirmaccount = document.getElementById("confirmaccount");

  accountnumber.addEventListener("change", async e => {
    if (e.target.value.length < 1) return;

    const param = new FormData();
    param.append("accountnumber", e.target.value);

    try {
      confirmaccount.classList.remove("hide");
      const result = await httpJsonRequest("scripts/verifycustomeraccount.php", param);
      if (result.status) {
        accountname.value = result.data.accountname;
      } else {
        accountname.value = "NO MATCH FOUND";
      }
    } catch ({ message: error }) {
      showResponse(error);
    } finally {
      confirmaccount.classList.add("hide");
    }
  });
}

openCashierReport = function (e) {
  var params = "menuitem=cashierreport";
  var request = getAjaxObject();
  showLoader();
  request.open("POST", "cashierreport.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
      if (request.responseText != null) {
        maindiv.innerHTML = request.responseText;

        var saveaccount = document.getElementById("savebutton");
        saveaccount.addEventListener("click", saveCashierReport, false);

        // var printdoc = document.getElementById("printbutton");
        // printdoc.addEventListener("click", printResult, false);

        // const exportbtn = document.getElementById("exportbutton");
        // exportbtn.addEventListener("click", e => {
        //   e.preventDefault();
        //   exportExcel("#resulttable", `cashiertransaction`);
        // });
      }
    } else {
      hideLoader();
    }
    e.preventDefault();
    e.stopPropagation();
  };

  request.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
  request.setRequestHeader("Content-length", params.length);
  request.setRequestHeader("Connection", "close");
  request.send(encodeURI(params));
};

openCashierReportSummary = function (e) {
  var params = "menuitem=cashierreport";
  var request = getAjaxObject();
  showLoader();
  request.open("POST", "cashierreportsummary.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
      if (request.responseText != null) {
        maindiv.innerHTML = request.responseText;

        var saveaccount = document.getElementById("savebutton");
        saveaccount.addEventListener("click", saveCashierReportSummary, false);

        var printdoc = document.getElementById("printbutton");
        printdoc.addEventListener("click", printResult, false);

        const exportbtn = document.getElementById("exportbutton");
        exportbtn.addEventListener("click", e => {
          e.preventDefault();
          exportExcel("#resulttable", `cashiertransactionsummary`);
        });
      }
    } else {
      hideLoader();
    }
    e.preventDefault();
    e.stopPropagation();
  };

  request.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
  request.setRequestHeader("Content-length", params.length);
  request.setRequestHeader("Connection", "close");
  request.send(encodeURI(params));
};

async function openCustomerBalanceReport() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("balancesreport.php");
  formatCurrencyInput(["#startvalue", "#endvalue"]);

  var saveaccount = document.getElementById("savebutton");
  saveaccount.addEventListener("click", saveCustomerBalanceReport, false);

  // var printdoc = document.getElementById("printbutton");
  // printdoc.addEventListener("click", printResult, false);

  // var exportdoc = document.getElementById("exportbutton");
  // exportdoc.addEventListener("click", (e) => {
  //   e.preventDefault();
  //   exportExcel("#resulttable", `customerbalances${new Date().toLocaleString().split(",")[0].replace(/["/"]/g, "_")}`);
  // });
};
async function openCustomerBalanceReportGeneral() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("balancesreportsummary.php");
  //formatCurrencyInput(["#startvalue", "#endvalue"]);

  var saveaccount = document.getElementById("savebutton");
  saveaccount.addEventListener("click", saveCustomerBalanceReportSummary, false);

  // var printdoc = document.getElementById("printbutton");
  // printdoc.addEventListener("click", printResult, false);

  // var exportdoc = document.getElementById("exportbutton");
  // exportdoc.addEventListener("click", (e) => {
  //   e.preventDefault();
  //   exportExcel("#resulttable", `customerbalances${new Date().toLocaleString().split(",")[0].replace(/["/"]/g, "_")}`);
  // });
};
async function openTill () {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("till.php");

  const saveaccount = document.getElementById("savebutton");
  const thousand = document.getElementById("thousands");
  const fivehundreds = document.getElementById("fivehundreds");
  const twohundreds = document.getElementById("twohundreds");
  const onehundreds = document.getElementById("onehundreds");
  const fiftys = document.getElementById("fiftys");
  const twentys = document.getElementById("twentys");
  const tens = document.getElementById("tens");
  const fives = document.getElementById("fives");
  const twos = document.getElementById("twos");
  const ones = document.getElementById("ones");
  const ious = document.getElementById("ious");
  const from = document.getElementById("from");
  const to = document.getElementById("to");

  function calculateTotal() {
    let sumofdenomination =
      Number(thousand.value) * 1000 +
      Number(fivehundreds.value) * 500 +
      Number(twohundreds.value) * 200 +
      Number(onehundreds.value) * 100 +
      Number(fiftys.value) * 50 +
      Number(twentys.value) * 20 +
      Number(tens.value) * 10 +
      Number(fives.value) * 5 +
      Number(twos.value) * 2 +
      Number(ones.value) * 1 + 
      Number(ious.value);

      document.getElementById("total").value = numberFormat(sumofdenomination);
  }

  async function getBalances(accountnumber, target) {
    const param = new FormData();
    param.append("accountnumber", accountnumber);
    let loader;
    let balance;
    if (target == "from") {
      loader = document.getElementById("fromloader");
      balance = document.getElementById("frombal");
    } else {
      loader = document.getElementById("toloader");
      balance = document.getElementById("tobal");
    }

    if (accountnumber.trim() == "") {
      balance.innerHTML = "";
      loader.classList.add("hide");
      return;
    }

    try {
      loader.classList.remove("hide");
      balance.innerHTML = "";
      const result = await httpJsonRequest("scripts/getaccountbalance.php", param);
      balance.innerHTML = `balance: ${numberFormat(result)}`;
    } catch ({ message: error }) {
      showResponse(error);
      balance.innerHTML = "";
    } finally {
      loader.classList.add("hide");
    }
  }

  from.addEventListener("change", (e) => {
    let acc = "";
    if (e.target.value != "") {
      const innerdata = e.target.options[e.target.selectedIndex].innerText.split(">")[1];
      acc = innerdata.split("|")[0].trim();
    }
    getBalances(acc, "from");
  });

  to.addEventListener("change", (e) => {
    let acc = "";
    if (e.target.value != "") {
      const innerdata = e.target.options[e.target.selectedIndex].innerText.split(">")[1];
      acc = innerdata.split("|")[0].trim();
    }
    getBalances(acc, "to");
  });

  saveaccount.addEventListener("click", saveTill, false);
  thousand.addEventListener("input", calculateTotal);
  fivehundreds.addEventListener("input", calculateTotal);
  twohundreds.addEventListener("input", calculateTotal);
  onehundreds.addEventListener("input", calculateTotal);
  fiftys.addEventListener("input", calculateTotal);
  twentys.addEventListener("input", calculateTotal);
  tens.addEventListener("input", calculateTotal);
  fives.addEventListener("input", calculateTotal);
  twos.addEventListener("input", calculateTotal);
  ones.addEventListener("input", calculateTotal);
  ious.addEventListener("input", calculateTotal);
     
}

async function saveTransaction() {
  if (!validateTransaction()) return;

  const result = await httpRequest("scripts/transactionscript.php", getTransactionParams());
  if (result == "Invalid Supervisor Credentials") {
    showResponse(result);
  } else if (result == "backward date") {
    showResponse("Back dated transactions not accepted. Contact Admin");
  }else if (result == "future date") {
    showResponse("Future transactions not accepted. Contact Admin");
  }else if (result == "closed") {
    showResponse("This transaction cannot go through as the account is closed");
  } else if (result == "blocked") {
    showResponse("This transaction cannot go through as the account is blocked");
  } else if (result == "bad") {
    showResponse("Account does not exist");
  } else if(result == "Insufficient Balance") {
    showResponse(result);
  } else if(result == "no deposit") {
    showResponse("You donot have the permission to perform deposit transactions.<br/>If this an error, please login again or contact your supervisor");
  } else if(result == "no withdrawal") {
    showResponse("You donot have the permission to perform withdrawal transactions.<br/>If this an error, please login again or contact your supervisor");
  } else {
    document.getElementById("sysmainpanel").innerHTML = `
      <div class='d-flex justify-content-center mt-5'>
        <div class='bg-light shadow p-2' id="printcontainer">
            <div class='d-flex justify-content-center p-2'>
                <button onclick='openTransaction()' class='btn btn-sm btn-success text-white m-1'>New&nbsp;Transaction</button>
                <button onclick='window.print()' type='button' id='print-btn' name='print-btn' class='btn btn-sm btn-primary m-1'>Print&nbsp;<i class='fa fa-print' ></i></button><br/>
            </div>
            ${result}
        </div>
    </div>`;
  }
}

async function saveTransactionReport() {
  const category = document.getElementById("category");
  if (category.options[category.selectedIndex].value.trim() == "") {
    toastr.warning("please select a category");
    return;
  }

  document.getElementById("resultdiv").innerHTML = await httpRequest("scripts/transactionreportscript.php", getTransactionReportParams());
};

saveUpdateTransaction = function (e) {
  if (
    (document.getElementById("credit").value.length > 0 && isNaN(parseFloat(document.getElementById("credit").value))) ||
    (document.getElementById("debit").value.length > 0 && isNaN(parseFloat(document.getElementById("debit").value)))
  ) {
    showResponse("Invalid credit or debit entry");
  }
  if (
    document.getElementById("reference").value.length < 1 ||
    document.getElementById("accountnumber").value.length < 1 ||
    document.getElementById("description").value.length < 1
  ) {
    showResponse("Invalid entries");
    return;
  }

  //   var ans = confirm("Do you want to save this update? Saving this update will make a permanent change in your transaction record. Do you want to continue?");
  //   if (ans == false) {
  //     return;
  //   }

  var params =
    "reference=" +
    document.getElementById("reference").value +
    "&accountnumber=" +
    document.getElementById("accountnumber").value +
    "&day=" +
    document.getElementById("day").options[document.getElementById("day").selectedIndex].value +
    "&month=" +
    document.getElementById("month").options[document.getElementById("month").selectedIndex].value +
    "&year=" +
    document.getElementById("year").options[document.getElementById("year").selectedIndex].value +
    "&accounttype=" +
    document.getElementById("accounttype").value +
    "&debit=" +
    document.getElementById("debit").value +
    "&credit=" +
    document.getElementById("credit").value +
    "&description=" +
    document.getElementById("description").value;
  var request = getAjaxObject();

  showLoader();
  request.open("POST", "scripts/savetransactionupdate.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4) {
      if (request.status == 200) {
        hideLoader();
        showResponse(request.responseText);
      } else {
        hideLoader();
        // showResponse("Error reading file:  " + request.status);
      }
    }

    e.stopPropagation();
  };

  request.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
  request.setRequestHeader("Content-length", params.length);
  request.setRequestHeader("Connection", "close");
  request.send(encodeURI(params));
};

async function saveStatement() {
  var submaindiv = document.getElementById("resultdiv");
  if (document.getElementById("accountnumber").value.length < 1 || document.getElementById("accountname").value.length < 1) return;
  if (document.getElementById("accountname").value == "NO RECORD FOUND") {
    toastr.error("Please check account number");
    return;
  }

  submaindiv.innerHTML = await httpRequest("scripts/statementscript.php", getStatementParams());
}

async function saveCashierReport() {
  document.getElementById("resultdiv").innerHTML = await httpRequest("scripts/cashierreportscript.php", getCashierReportParams());
}

async function saveCashierReportSummary() {
  document.getElementById("resultdiv").innerHTML = await httpRequest("scripts/cashierreportsummaryscript.php", getCashierReportSummaryParams());
}

async function saveCustomerBalanceReport() {
  var submaindiv = document.getElementById("resultdiv");

  if (reverseCurrencyFormat(document.getElementById("startvalue").value) == null || isNaN(reverseCurrencyFormat(document.getElementById("startvalue").value))) {
    showResponse("Invalid Start Value");
    return;
  }
  if (reverseCurrencyFormat(document.getElementById("endvalue").value) == null || isNaN(reverseCurrencyFormat(document.getElementById("endvalue").value))) {
    showResponse("Invalid End Value");
    return;
  }

  var params = new FormData();
  params.append("filter", document.getElementById("category").value);
  params.append("date", document.getElementById("date").value);
  params.append("startvalue", reverseCurrencyFormat(document.getElementById("startvalue").value));
  params.append("endvalue", reverseCurrencyFormat(document.getElementById("endvalue").value));

  try {
    const result = await httpRequest("scripts/balancereportscript.php", params);;
    submaindiv.innerHTML = result;
    addTableUtils("customerbalances", Infinity, false);
  } catch  ({ message: error  }) {
    showResponse(error);
  }
};
async function saveCustomerBalanceReportSummary() {
  var submaindiv = document.getElementById("resultdiv");
  /*
  if (reverseCurrencyFormat(document.getElementById("startvalue").value) == null || isNaN(reverseCurrencyFormat(document.getElementById("startvalue").value))) {
    showResponse("Invalid Start Value");
    return;
  }
  if (reverseCurrencyFormat(document.getElementById("endvalue").value) == null || isNaN(reverseCurrencyFormat(document.getElementById("endvalue").value))) {
    showResponse("Invalid End Value");
    return;
  }*/

  var params = new FormData();
  params.append("filter", document.getElementById("category").value);
  params.append("date", document.getElementById("date").value);
  //params.append("startvalue", reverseCurrencyFormat(document.getElementById("startvalue").value));
  //params.append("endvalue", reverseCurrencyFormat(document.getElementById("endvalue").value));

  try {
    const result = await httpRequest("scripts/balancereportscriptsummary.php", params);;
    submaindiv.innerHTML = result;
    addTableUtils("customerbalances", Infinity, false);
  } catch  ({ message: error  }) {
    showResponse(error);
  }
};
function getTillParams() {
  var paramstr = new FormData();

  // paramstr.append("cashierid", document.getElementById("cashierid").value);
  paramstr.append("description", document.getElementById("description").value);
  paramstr.append("thousands", document.getElementById("thousands").value);
  paramstr.append("fivehundreds", document.getElementById("fivehundreds").value);
  paramstr.append("twohundreds", document.getElementById("twohundreds").value);
  paramstr.append("onehundreds", document.getElementById("onehundreds").value);
  paramstr.append("fiftys", document.getElementById("fiftys").value);
  paramstr.append("twentys", document.getElementById("twentys").value);
  paramstr.append("tens", document.getElementById("tens").value);
  paramstr.append("fives", document.getElementById("fives").value);
  paramstr.append("twos", document.getElementById("twos").value);
  paramstr.append("ones", document.getElementById("ones").value);
  paramstr.append("kobos", document.getElementById("kobos").value);
  paramstr.append("ious", document.getElementById("ious").value);
  paramstr.append("total", reverseCurrencyFormat(document.getElementById("total").value));
  paramstr.append("from", document.getElementById("from").options[document.getElementById("from").selectedIndex].value);
  paramstr.append("fromdetail", document.getElementById("from").options[document.getElementById("from").selectedIndex].innerHTML);
  paramstr.append("to", document.getElementById("to").options[document.getElementById("to").selectedIndex].value);
  paramstr.append("todetail", document.getElementById("to").options[document.getElementById("to").selectedIndex].innerHTML);
  paramstr.append("date", document.getElementById("date").value);
  return paramstr;
}

async function saveTill () {
  if (!validateTill()) return;
  const result = await httpRequest("scripts/tillscript.php", getTillParams());
  showResponse(result);
  if(result = "Successful") {
    resetForm();
  }
};

retrieveTransaction = function (e) {
  if (
    document.getElementById("reference").value.length < 1 ||
    document.getElementById("location").options[document.getElementById("location").selectedIndex].value.length < 1
  )
    return;

  var params =
    "reference=" +
    document.getElementById("reference").value +
    "&location=" +
    document.getElementById("location").options[document.getElementById("location").selectedIndex].value;
  var request = getAjaxObject();

  showLoader();
  request.open("POST", "scripts/retrievetransaction.php", true);
  request.onreadystatechange = function (e) {
    if (request.readyState == 4) {
      if (request.status == 200) {
        hideLoader();
        if (request.responseXML != null) {
          //maindiv.innerHTML = request.responseText;

          var userdata = request.responseXML;
          if (userdata.getElementsByTagName("whichaccount")[0].firstChild.nodeValue == "GLACCOUNT") return;

          document.getElementById("accountnumber").value = userdata.getElementsByTagName("accountnumber")[0].firstChild.nodeValue;
          document.getElementById("accountname").value = userdata.getElementsByTagName("accountname")[0].firstChild.nodeValue;
          document.getElementById("description").value = userdata.getElementsByTagName("description")[0].firstChild.nodeValue;
          document.getElementById("day").value = userdata.getElementsByTagName("day")[0].firstChild.nodeValue;
          document.getElementById("month").value = userdata.getElementsByTagName("month")[0].firstChild.nodeValue;
          document.getElementById("year").value = userdata.getElementsByTagName("year")[0].firstChild.nodeValue;

          document.getElementById("credit").value = userdata.getElementsByTagName("credit")[0].firstChild.nodeValue;
          document.getElementById("debit").value = userdata.getElementsByTagName("debit")[0].firstChild.nodeValue;
          document.getElementById("reference").value = userdata.getElementsByTagName("reference")[0].firstChild.nodeValue;
          var pm = userdata.getElementsByTagName("balance")[0].firstChild.nodeValue;
          if (pm == 1) {
            document.getElementById("paymethod").value = "Cash";
          } else if (pm == 2) {
            document.getElementById("paymethod").value = "Non-Cash";
          } else {
            document.getElementById("paymethod").value = "Cheque";
          }

          if (userdata.getElementsByTagName("hfield")[0].firstChild.nodeValue.length > 0) {
            var account = userdata.getElementsByTagName("hfield")[0].firstChild.nodeValue;
            var accountpara = account.split("|");
            if (accountpara.length > 3) {
              document.getElementById("chequeleafnumber").value = accountpara[1];
              document.getElementById("chequeaccountnumber").value = accountpara[2];
              document.getElementById("chequeaccountname").value = accountpara[3];
              document.getElementById("bankname").value = accountpara[0];
            } else {
              document.getElementById("chequeleafnumber").value = accountpara[0];
              document.getElementById("chequeaccountnumber").value = accountpara[1];
              document.getElementById("chequeaccountname").value = accountpara[2];
            }
          }
        }
      } else {
        hideLoader();
        // showResponse("Error reading xml:  " + request.status);
      }
    }

    e.stopPropagation();
  };

  request.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
  request.setRequestHeader("Content-length", params.length);
  request.setRequestHeader("Connection", "close");
  request.send(encodeURI(params));
};

retrieveUpdateTransaction = function (e) {
  if (document.getElementById("reference").value.length < 1 || document.getElementById("accountnumber").value.length < 1) return;

  var params =
    "reference=" +
    document.getElementById("reference").value +
    "&accountnumber=" +
    document.getElementById("accountnumber").value +
    "&day=" +
    document.getElementById("day").options[document.getElementById("day").selectedIndex].value +
    "&month=" +
    document.getElementById("month").options[document.getElementById("month").selectedIndex].value +
    "&year=" +
    document.getElementById("year").options[document.getElementById("year").selectedIndex].value +
    "&accounttype=" +
    document.getElementById("accounttype").value;
  showLoader();
  var request = getAjaxObject();

  request.open("POST", "scripts/retrievetransactionupdate.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4) {
      if (request.status == 200) {
        hideLoader();
        if (request.responseXML != null) {
          //maindiv.innerHTML = request.responseText;

          var userdata = request.responseXML;
          document.getElementById("debit").value = userdata.getElementsByTagName("debit")[0].firstChild.nodeValue;
          document.getElementById("credit").value = userdata.getElementsByTagName("credit")[0].firstChild.nodeValue;
          document.getElementById("description").value = userdata.getElementsByTagName("description")[0].firstChild.nodeValue;
        }
      } else {
        hideLoader();
        // showResponse("Error reading xml:  " + request.status);
      }
    }

    e.stopPropagation();
  };

  request.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
  request.setRequestHeader("Content-length", params.length);
  request.setRequestHeader("Connection", "close");
  request.send(encodeURI(params));
};

async function saveUploadTransactions() {
  if (!validateUploadTransaction()) return;
  const result = await httpRequest("scripts/uploadtransactionscript.php", getUploadTransactionParams());

  if  (result == "Invalid Supervisor Credentials") {
    showResponse(result);
  }  else {
    showResponse(result);
    resetForm();
  }
}

async function openUploadTransactions() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("uploadtransaction.php");
  const savebutton = document.getElementById("savebutton");
  const resetbutton = document.getElementById("resetbutton");
  const approvelater = document.querySelector("#approvelater");
  const approvetransaction = document.getElementById("approvetransaction");

  approvelater.addEventListener("change", (e) => {
    if (e.target.checked) {
      document.getElementById("savebutton").disabled = false;
      approvetransaction.disabled = true;
    } else {
      document.getElementById("savebutton").disabled = true;
      approvetransaction.disabled = false;
    }
  });

  approvetransaction.addEventListener("keyup", (e) => {
    if (e.target.value.toString().length >= 4) {
      document.getElementById("savebutton").disabled = false;
      if (approvelater.checked) {
        approvelater.checked = false;
      }
    } else {
      document.getElementById("savebutton").disabled = true;
    }
  });

  savebutton.addEventListener("click", e => {
    e.preventDefault();
    saveUploadTransactions();
  });
  resetbutton.addEventListener("click", e => {
    e.preventDefault();
    resetForm();
  });
}

function getviewTransactionLogParams() {
  const params = new FormData();
  params.append("start", document.getElementById("startdate").value);
  params.append("end", document.getElementById("enddate").value);
  return params;
}

async function viewTransactionLog() {
  document.getElementById("resultdiv").innerHTML = await httpRequest("scripts/viewlogscript.php", getviewTransactionLogParams());
}

async function openTransactionLog() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("viewlog.php");
  const savebutton = document.getElementById("savebutton");
  savebutton.addEventListener("click", e => {
    e.preventDefault();
    viewTransactionLog();
  });
  // var exportdoc = document.getElementById("exportbutton");
  // exportdoc.addEventListener("click", (e) => {
  //   e.preventDefault();
  //   exportExcel("#resulttable", `transactionlog_${new Date().toLocaleString().split(",")[0].replace(/["/"]/g, "_")}`);
  // });
}

async function openApproveTransactions() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("scripts/approvetransactions.php");

  $("#resulttable").DataTable();
  
  const approvebtns = document.querySelectorAll(".aprrovebtn");
  const declinebtns = document.querySelectorAll(".declinebtn");
  const confirmbtn = document.getElementById("confirm-transaction-btn");
  const reference = document.getElementById("reference");
  const status = document.getElementById("status");

  approvebtns.forEach(btn => {
    btn.addEventListener("click", e => {
      setTransactionApprovalResponseValues(e.target.getAttribute("data-ref"), "approve");
    });
  });

  declinebtns.forEach(btn => {
    btn.addEventListener("click", e => {
      setTransactionApprovalResponseValues(e.target.getAttribute("data-ref"), "decline");
    });
  });

  confirmbtn.addEventListener("click", () => {
    transactionApprovalResponse(reference.value, status.value);
  });
}

async function updateTNotifications() {
  const result = await httpJsonRequest("scripts/notifications.php");
  const notificationscount = result.customer.length + result.loan.length;
  const notificationbadge = document.getElementById("badge-indicator");
  const notificationscontainer = document.getElementById("notifications-container");
  let notificationlist = "";

  function showNotifications(msg) {
    return `<h6 class="dropdown-header text-center">Notifications</h6><ul class="list-group">${msg}</ul>`;
  }

  if (result.customer.length > 0) {
    for (let i = 0; i < result.customer.length; i++) {
      notificationlist += `<li class="list-group-item">
                <small><b>Transaction in need of Approval</b></small><br/>
                <small>Transaction type : ${result.customer[i].accounttag}</small><br/>
                <small>Location : ${result.customer[i].location}</small><br/>
                <small>Transaction Date : ${result.customer[i].transactiondate}</small><br/>
                <small>Reference : ${result.customer[i].reference.split("|")[0]}...</small><br/>
                <small>Debit : ${numberFormat(result.customer[i].debit)}</small><br/>
                <small>Credit : ${numberFormat(result.customer[i].credit)}</small><br/>
                <small class='text-truncate'>Description: ${result.customer[i].description}</small><br/>
                <small class='d-flex justify-content-center'>
                <button class='btn btn-sm btn-primary m-1' onclick='openApproveTransactions()'>View</button>
                <button class='btn btn-sm btn-success m-1 approvebtn' onclick="setApprovalResponseValues('${result.customer[i].reference.split("|")[0]}', 'approve', 'transaction')">Approve</button>
                <button class='btn btn-sm btn-danger m-1 declinebtn' onclick="setApprovalResponseValues('${result.customer[i].reference.split("|")[0]}', 'decline', 'transaction')">Decline</button>
                </small></li>`;
    }
  }

  if (result.loan.length > 0) {
    for (let i = 0; i < result.loan.length; i++) {
      notificationlist += `<li class="list-group-item">
                <small><b>Loan Request in need of Approval</b></small><br/>
                <small>Amount : ${numberFormat(result.loan[i].amount)}</small><br/>
                <small>Loan type : ${result.loan[i].loantype}</small><br/>
                <small>Interest type : ${result.loan[i].interesttype}</small><br/>
                <small>Interest Rate : ${result.loan[i].interestrate}</small><br/>
                <small>Loan Currency : ${result.loan[i].lcurrency}</small><br/>
                <small>Loan Duration : ${result.loan[i].loanduration}</small><br/>
                <small>Repayment Frequency : ${result.loan[i].frequency}</small><br/>
                <small>Maturity Date : ${result.loan[i].maturitydate}</small><br/>
                <small>Reference : ${result.loan[i].reference}</small><br/>
                <small>Loan Officer : ${result.loan[i].loanofficer}</small><br/>
                <small>Location : ${result.loan[i].location}</small><br/>
                <small class='text-truncate'>Description: ${result.loan[i].description}</small><br/>
                <small class='d-flex justify-content-center'>
                <button class='btn btn-sm btn-primary m-1' onclick='openApproveLoans()'>View</button>
                <button class='btn btn-sm btn-success m-1 approvebtn' onclick="setApprovalResponseValues('${result.loan[i].reference}', 'approve', 'loans')">Approve</button>
                <button class='btn btn-sm btn-danger m-1 declinebtn' onclick="setApprovalResponseValues('${result.loan[i].reference}', 'decline', 'loans')">Decline</button>
                </small></li>`;
    }
  }

  if (notificationscount > 0) {
    notificationbadge.classList.remove("d-none");
    notificationbadge.innerHTML = notificationscount;
    notificationscontainer.innerHTML = showNotifications(notificationlist);
  } else {
    notificationbadge.classList.add("d-none");
    notificationbadge.innerHTML = "";
    notificationscontainer.innerHTML = `<p class='text-center'>You have no pending Notification</p>`;
  }
}

function setTransactionApprovalResponseValues(reference, status) {
  document.getElementById("reference").value = reference;
  document.getElementById("status").value = status;
  alertConfirm();
}

async function transactionApprovalResponse(reference, status) {
  const params = new FormData();
  params.append("reference", reference);
  params.append("status", status);

  showLoader();
  const result = await httpJsonRequest("scripts/approvetransactionscript.php", params);
  hideLoader();
  if (result.status) {
    openApproveTransactions();
    updateTNotifications();
    showResponse(result.message);
  } else {
    showResponse(result.message);
  }
}

async function bulkTransactionApprovalResponse(status) {
  showLoader();

  document.querySelectorAll('.authorize').forEach(async element => {
    if (element.checked) {
      let reference = element.getAttribute('data-ref')
      
      const params = new FormData();
      params.append("reference", reference);
      params.append("status", status);
    
      let resp = await httpJsonRequest("scripts/approvetransactionscript.php", params);
      if (resp.status == true)
      toastr.success(`${reference}(${status}): ${resp.message}`);
      else
      toastr.error(`${reference}(${status}): ${resp.message}`);
    }
  });

  hideLoader();
  updateTNotifications();
  openApproveTransactions();
}

async function selectAll()
{
  await document.querySelectorAll('.authorize').forEach(async element => {
    element.checked = !element.checked;
  });
}

async function viewOpenTills() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("viewtills.php");
  const searchbtn = document.getElementById("searchbtn");
  // const printbtn = document.getElementById("printbtn");

  // printbtn.addEventListener("click", e => {
  //   e.preventDefault();
  //   printResult();
  // });

  searchbtn.addEventListener("click", e => {
    e.preventDefault();
    getTills();
  });

  // var exportdoc = document.getElementById("exportbutton");
  // exportdoc.addEventListener("click", (e) => {
  //   e.preventDefault();
  //   exportExcel("#resulttable", `tillsreport${new Date().toLocaleString().split(",")[0].replace(/["/"]/g, "_")}`);
  // });
}

async function getTills() {
  const tid = document.getElementById("tid");
  if (tid.options[tid.selectedIndex].value.trim() === "") {
    tid.classList.add("border-danger");
    toastr.warning("please select an id");
    return;
  }
  tid.classList.remove("border-danger");
  const param = new FormData(document.getElementById("gettillsform"));
  document.getElementById("resultdiv").innerHTML = await httpRequest("scripts/gettillsscript.php", param);
}

async function openApplySMSCharge() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("applysmscharge.php");

  document.getElementById("resetbtn").addEventListener("click", e => {
    e.preventDefault();
    resetForm();
  });

  document.getElementById("submitbtn").addEventListener("click", e => {
    e.preventDefault();
    applySMSCharge();
  });
}

async function applySMSCharge() {
  let errors = 0;
  const submitbtn = document.getElementById("submitbtn");
  const startdate = document.getElementById("startdate");
  const enddate = document.getElementById("enddate");
  const smschargeform = document.getElementById("smschargeform");
  const param = new FormData(smschargeform);

  startdate.value === "" ? (errors++, startdate.nextElementSibling.classList.remove("hide")) : startdate.nextElementSibling.classList.add("hide");
  enddate.value === "" ? (errors++, enddate.nextElementSibling.classList.remove("hide")) : enddate.nextElementSibling.classList.add("hide");

  if (errors > 0) return;

  try {
    submitbtn.innerHTML = `processing ...`;
    submitbtn.disabled = true;
    const result = await httpJsonRequest("scripts/smscharges.php", param);
    showResponse(`Total SMS Charges : ${numberFormat(result.totalcharge)}`);
  } catch ({ message: error }) {
    showResponse(error);
  } finally {
    submitbtn.innerHTML = `Submit&nbsp;<i class="fa fa-paper-plane"></i>`;
    submitbtn.disabled = false;
  }
}

var addtransactions = document.getElementById("addtransactions");
if (addtransactions) addtransactions.addEventListener("click", openTransaction, false);

var viewtransactions = document.getElementById("viewtransactions");
if (viewtransactions) viewtransactions.addEventListener("click", openTransactionReport, false);

var approvetransactions = document.getElementById("approvetransactions");
if (approvetransactions) approvetransactions.addEventListener("click", openApproveTransactions, false);

var viewcustomerstatements = document.getElementById("viewcustomerstatements");
if (viewcustomerstatements) viewcustomerstatements.addEventListener("click", openStatement, false);

var viewcashiertransactions = document.getElementById("viewcashiertransactions");
if (viewcashiertransactions) viewcashiertransactions.addEventListener("click", openCashierReport, false);

var viewcustomerbalances = document.getElementById("viewcustomerbalances");
if (viewcustomerbalances) viewcustomerbalances.addEventListener("click", openCustomerBalanceReport, false);

var tills = document.getElementById("tills");
if (tills) tills.addEventListener("click", openTill, false);

const viewtills = document.getElementById("viewtills");
if (viewtills) viewtills.addEventListener("click", viewOpenTills, false);

var uploadtransactions = document.getElementById("uploadtransactions");
if (uploadtransactions) uploadtransactions.addEventListener("click", openUploadTransactions, false);

var viewtransactionlog = document.getElementById("viewtransactionlog");
if (viewtransactionlog) viewtransactionlog.addEventListener("click", openTransactionLog, false);

var updatetransaction = document.getElementById("updatetransaction");
if (updatetransaction) updatetransaction.addEventListener("click", openTransactionUpdate, false);

var applysmscharges = document.getElementById("applysmscharges");
if (applysmscharges) applysmscharges.addEventListener("click", openApplySMSCharge, false);

//added 25-06-2024
var viewcashiertransactionsummary = document.getElementById("viewcashiertransactionsummary");
if (viewcashiertransactionsummary) viewcashiertransactionsummary.addEventListener("click", openCashierReportSummary, false);

var viewcustomerbalancesgeneral = document.getElementById("viewcustomerbalancesgeneral");
if (viewcustomerbalancesgeneral) viewcustomerbalancesgeneral.addEventListener("click", openCustomerBalanceReportGeneral, false);


