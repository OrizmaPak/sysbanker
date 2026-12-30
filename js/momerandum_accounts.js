function validateMemorandum() {
  var flag = 1;
  var mssg = "";
  if (document.getElementById("loanaccountnumber").value.length < 1) {
    mssg += "loan account number is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("loanaccountname").value.length < 1) {
    mssg += "loan account name is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("customeraccountnumber").value.length < 1) {
    mssg += "customer account number is Invalid <br />";
    flag = 0;
  }

  if (document.getElementById("balance").value.length < 1 || isNaN(parseFloat(document.getElementById("balance").value))) {
    mssg += "outstanding balance is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("waiveramount").value.length < 1 || isNaN(parseFloat(document.getElementById("waiveramount").value))) {
    mssg += "waiver amount is Invalid <br />";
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

  if (flag == 0) {
    toastr.error(mssg);
    return false;
  } else {
    return true;
  }
}

function validateMemoTransaction() {
  var flag = 1;
  var mssg = "";
  if (document.getElementById("accountname").value.length < 1) {
    mssg += "Account Name is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("haccountname").value == "Does Not Exist") {
    mssg += "Account does not exist <br />";
    flag = 0;
  }

  if (document.getElementById("accountnumber").value.length < 1) {
    mssg += "Invalid Account Number <br />";
    flag = 0;
  }

  if (document.getElementById("credit").value.length > 0 && isNaN(parseFloat(document.getElementById("credit").value))) {
    mssg += "Invalid Credit entry <br />";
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
  if (document.getElementById("glaccount").value.length < 1 || document.getElementById("glaccount").value == "No Existing Gl Accounts") {
    mssg += "GL Account is Invalid <br />";
    flag = 0;
  }

  if (flag == 0) {
    toastr.error(mssg);
    return false;
  } else {
    return true;
  }
}

function getMemorandumParams() {
  var paramstr = new FormData();

  paramstr.append("loanaccountnumber", document.getElementById("loanaccountnumber").value);
  paramstr.append("loanaccountname", document.getElementById("loanaccountname").value);
  paramstr.append("customeraccountnumber", document.getElementById("customeraccountnumber").value);
  paramstr.append("balance", document.getElementById("balance").value);
  paramstr.append("waiveramount", document.getElementById("waiveramount").value);

  paramstr.append("day", document.getElementById("day").options[document.getElementById("day").selectedIndex].value);
  paramstr.append("month", document.getElementById("month").options[document.getElementById("month").selectedIndex].value);
  paramstr.append("year", document.getElementById("year").options[document.getElementById("year").selectedIndex].value);

  return paramstr;
}

function getViewMemorandumParams() {
  var paramstr = new FormData();

  paramstr.append("day", document.getElementById("day").options[document.getElementById("day").selectedIndex].value);
  paramstr.append("month", document.getElementById("month").options[document.getElementById("month").selectedIndex].value);
  paramstr.append("year", document.getElementById("year").options[document.getElementById("year").selectedIndex].value);
  paramstr.append("day1", document.getElementById("day1").options[document.getElementById("day1").selectedIndex].value);
  paramstr.append("month1", document.getElementById("month1").options[document.getElementById("month1").selectedIndex].value);
  paramstr.append("year1", document.getElementById("year1").options[document.getElementById("year1").selectedIndex].value);

  return paramstr;
}

openMemorandum = function (e) {
  var params = "menuitem=memorandum";
  var request = getAjaxObject();

  showLoader();
  request.open("POST", "memorandum.php", true);
  request.onreadystatechange = function (e) {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();

      if (request.responseText != null) {
        maindiv.innerHTML = request.responseText;

        var saveaccount = document.getElementById("savebutton");
        saveaccount.addEventListener("click", saveMemorandum, false);

        var retrmemo = document.getElementById("retrievebutton");
        retrmemo.addEventListener("click", retrieveMemorandum, false);

        //var deluser = document.getElementById('deleteuser');
        //deluser.addEventListener('click',removeUser,false);
      }
    } else {
      hideLoader();
    }
    // e.preventDefault();
    e.stopPropagation();
  };

  request.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
  request.setRequestHeader("Content-length", params.length);
  request.setRequestHeader("Connection", "close");
  request.send(encodeURI(params));
};

openMemoTransactionsReport = function (e) {
  var params = "menuitem=viewmemotransactions";
  var request = getAjaxObject();

  showLoader();
  request.open("POST", "memotransactionreport.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
      if (request.responseText != null) {
        maindiv.innerHTML = request.responseText;

        var saveaccount = document.getElementById("savebutton");
        saveaccount.addEventListener("click", saveMemoTransactionsReport, false);

        // var printdoc = document.getElementById("printbutton");
        // printdoc.addEventListener("click", printResult, false);

        //var exportdoc = document.getElementById('exportbutton');
        //exportdoc.addEventListener('click',exportWorkerReport,false);

        //var retraccommo = document.getElementById('retrievebutton');
        //retraccommo.addEventListener('click',retrieveAccommodation,false);

        //var deluser = document.getElementById('deleteuser');
        //deluser.addEventListener('click',removeUser,false);
      }
    } else {
      hideLoader();
    }

    e.stopPropagation();
  };

  request.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
  request.setRequestHeader("Content-length", params.length);
  request.setRequestHeader("Connection", "close");
  request.send(encodeURI(params));
};

openViewMemorandum = function (e) {
  var params = "menuitem=viewmemorandum";
  var request = getAjaxObject();
  showLoader();
  request.open("POST", "viewmemorandum.php", true);
  request.onreadystatechange = function (e) {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
      if (request.responseText != null) {
        maindiv.innerHTML = request.responseText;

        var saveaccount = document.getElementById("savebutton");
        saveaccount.addEventListener("click", saveViewMemorandum, false);

        // var printdoc = document.getElementById("printbutton");
        // printdoc.addEventListener("click", printResult, false);
      }
    } else {
      hideLoader();
    }
    // e.preventDefault();
    e.stopPropagation();
  };

  request.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
  request.setRequestHeader("Content-length", params.length);
  request.setRequestHeader("Connection", "close");
  request.send(encodeURI(params));
};

openMemoTransaction = function (e) {
  var params = "menuitem=memodeposit";
  var request = getAjaxObject();

  showLoader();
  request.open("POST", "memorandumdeposit.php", true);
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
          var inparams = "accountnumber=" + document.getElementById("accountnumber").value;
          var inrequest = getAjaxObject();
          showLoader();
          inrequest.open("POST", "scripts/retrievememoaccountinfo.php", true);

          inrequest.onreadystatechange = function (e) {
            if (inrequest.readyState == 4) {
              if (inrequest.status == 200) {
                hideLoader();
                var userdata = inrequest.responseXML;
                document.getElementById("accountname").value = userdata.getElementsByTagName("accountname")[0].firstChild.nodeValue;
                haccountname.value = userdata.getElementsByTagName("accountname")[0].firstChild.nodeValue;
                //sf.innerHTML = 'Available Balance for Acct: ' + accountnumber.value + ' = ' + formatcurrency(userdata.getElementsByTagName('balance')[0].firstChild.nodeValue);
              }
            }
            event.preventDefault();
          };

          inrequest.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
          inrequest.setRequestHeader("Content-length", inparams.length);
          inrequest.setRequestHeader("Connection", "close");
          inrequest.send(encodeURI(inparams));
        };

        var saveaccount = document.getElementById("savebutton");
        saveaccount.addEventListener("click", saveMemoTransaction, false);

        //var retrtransaction = document.getElementById('retrievebutton');
        //retrtransaction.addEventListener('click',retrieveTransaction,false);
      }
    } else {
      hideLoader();
    }
    // e.preventDefault();
    e.stopPropagation();
  };

  request.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
  request.setRequestHeader("Content-length", params.length);
  request.setRequestHeader("Connection", "close");
  request.send(encodeURI(params));
};

saveMemorandum = function (e) {
  if (!validateMemorandum()) {
    return;
  }

  var request = getAjaxObject();

  showLoader();
  request.open("POST", "scripts/memorandumscript.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
      var respstr = request.responseText;
      if (respstr == "Successful") {
        showResponse(request.responseText);
      }
      showResponse(request.responseText);
    } else {
      hideLoader();
      //   showResponse("<b>Error getting data</b>");
    }

    e.stopPropagation();
  };

  //request.setRequestHeader('Content-type','application/x-www-form-urlencoded');
  //request.setRequestHeader('Content-length',params.length);
  //request.setRequestHeader('X_FILENAME',document.getElementById('userphotoname').files[0].name);
  request.setRequestHeader("Connection", "close");
  request.send(getMemorandumParams());
};

saveViewMemorandum = function (e) {
  var submaindiv = document.getElementById("resultdiv");
  //if(document.getElementById('accountnumber').value.length < 1 || document.getElementById('accountname').value.length < 1) return;

  var request = getAjaxObject();
  showLoader();
  request.open("POST", "scripts/viewmemorandumscript.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
      submaindiv.style.visibility = "visible";
      submaindiv.innerHTML = request.responseText;
      // printbutton.style.visibility = "visible";
    } else {
      hideLoader();
    }

    e.stopPropagation();
  };

  request.setRequestHeader("Connection", "close");
  request.send(getViewMemorandumParams());
};

saveMemoTransaction = function (e) {
  if (!validateMemoTransaction()) {
    return;
  }
  var request = getAjaxObject();

  showLoader();
  request.open("POST", "scripts/memotransactionscript.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
      var respstr = request.responseText;
      if (respstr == "Successful") {
        showResponse(request.responseText);
      } else {
        showResponse(request.responseText);
      }
    } else {
      hideLoader();
      //   showResponse("<b>Error getting data</b>");
    }

    e.stopPropagation();
  };
  request.setRequestHeader("Connection", "close");
  request.send(getMemoTransactionParams());
};

saveMemoTransactionsReport = function (e) {
  var submaindiv = document.getElementById("resultdiv");

  var params =
    "day=" +
    document.getElementById("day").options[document.getElementById("day").selectedIndex].value +
    "&month=" +
    document.getElementById("month").options[document.getElementById("month").selectedIndex].value +
    "&year=" +
    document.getElementById("year").options[document.getElementById("year").selectedIndex].value +
    "&day1=" +
    document.getElementById("day1").options[document.getElementById("day1").selectedIndex].value +
    "&month1=" +
    document.getElementById("month1").options[document.getElementById("month1").selectedIndex].value +
    "&year1=" +
    document.getElementById("year1").options[document.getElementById("year1").selectedIndex].value;

  var request = getAjaxObject();

  showLoader();
  request.open("POST", "scripts/memotransactionreportscript.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
      var respstr = request.responseText;

      submaindiv.style.visibility = "visible";
      submaindiv.innerHTML = request.responseText;
      // printbutton.style.visibility = "visible";
      //exportbutton.style.visibility = 'visible';
    } else {
      hideLoader();
    }

    e.stopPropagation();
  };

  request.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
  request.setRequestHeader("Content-length", params.length);
  request.setRequestHeader("Connection", "close");
  request.send(encodeURI(params));
};

retrieveMemorandum = function (e) {
  if (document.getElementById("loanaccountnumber").value.length < 1) return;

  var params = "loanaccountnumber=" + document.getElementById("loanaccountnumber").value;
  var request = getAjaxObject();
  showLoader();
  request.open("POST", "scripts/retrievememorandum.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4) {
      if (request.status == 200) {
        hideLoader();
        if (request.responseXML != null) {
          //maindiv.innerHTML = request.responseText;

          var userdata = request.responseXML;
          document.getElementById("loanaccountnumber").value = userdata.getElementsByTagName("loanaccountnumber")[0].firstChild.nodeValue;
          document.getElementById("loanaccountname").value = userdata.getElementsByTagName("loanaccountname")[0].firstChild.nodeValue;
          document.getElementById("customeraccountnumber").value = userdata.getElementsByTagName("customeraccountnumber")[0].firstChild.nodeValue;
          document.getElementById("balance").value = userdata.getElementsByTagName("balance")[0].firstChild.nodeValue;
          document.getElementById("waiveramount").value = userdata.getElementsByTagName("waiveramount")[0].firstChild.nodeValue;

          document.getElementById("day").value = userdata.getElementsByTagName("day")[0].firstChild.nodeValue;
          document.getElementById("month").value = userdata.getElementsByTagName("month")[0].firstChild.nodeValue;
          document.getElementById("year").value = userdata.getElementsByTagName("year")[0].firstChild.nodeValue;
        }
      } else {
        hideLoader();
        // showResponse("Error reading data. May not exist:  " + request.status);
      }
    }

    e.stopPropagation();
  };

  request.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
  request.setRequestHeader("Content-length", params.length);
  request.setRequestHeader("Connection", "close");
  request.send(encodeURI(params));
};

var addmemorandumaccount = document.getElementById("addmemorandumaccount");
if (addmemorandumaccount) addmemorandumaccount.addEventListener("click", openMemorandum, false);

var viewmemorandumaccounts = document.getElementById("viewmemorandumaccounts");
if (viewmemorandumaccounts) viewmemorandumaccounts.addEventListener("click", openViewMemorandum, false);

var addmemorandumtransactions = document.getElementById("addmemorandumtransactions");
if (addmemorandumtransactions) addmemorandumtransactions.addEventListener("click", openMemoTransaction, false);

var viewmemorandumtransactions = document.getElementById("viewmemorandumtransactions");
if (viewmemorandumtransactions) viewmemorandumtransactions.addEventListener("click", openMemoTransactionsReport, false);
