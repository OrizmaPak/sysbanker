function validateSMSsetting() {
  var flag = 1;
  var mssg = "";
  if (document.getElementById("smsusername").value.length < 1) {
    mssg += "sms user name is Invalid <br />";
    flag = 0;
  }

  if (document.getElementById("smspd").value.length < 1) {
    mssg += "Invalid password <br />";
    flag = 0;
  }

  if (document.getElementById("sender").value.length < 1) {
    mssg += "Invalid sender <br />";
    flag = 0;
  }
  if (document.getElementById("recipient").value.length < 1) {
    mssg += "Invalid recipient <br />";
    flag = 0;
  }
  if (document.getElementById("message").value.length < 1) {
    mssg += "Invalid message <br />";
    flag = 0;
  }
  if (document.getElementById("url").value.length < 1) {
    mssg += "Invalid url <br />";
    flag = 0;
  }

  if (document.getElementById("mode").options[document.getElementById("mode").selectedIndex].value.length < 1) {
    mssg += "Please select operation mode <br />";
    flag = 0;
  }
  if (document.getElementById("status").options[document.getElementById("status").selectedIndex].value.length < 1) {
    mssg += "Please select status <br />";
    flag = 0;
  }
  if (document.getElementById("creditgl").options[document.getElementById("creditgl").selectedIndex].value.length < 1) {
    mssg += "Please select gl account <br />";
    flag = 0;
  }
  if (document.getElementById("smscost").value.length > 0 && isNaN(parseFloat(document.getElementById("smscost").value))) {
    mssg += "Invalid sms cost <br />";
    flag = 0;
  }

  if (flag == 0) {
    toastr.error(mssg);
    return false;
  } else {
    return true;
  }
}

function validateCashierLimit() {
  var flag = 1;
  var mssg = "";
  const supervisor1 = document.getElementById("supervisor1");
  const supervisor2 = document.getElementById("supervisor2");
  const cashiergl = document.getElementById("cashiergl");

  if (document.getElementById("cashierid").value.length < 1) {
    mssg += "cashier id is Invalid <br />";
    flag = 0;
  }

  if (cashiergl.value.trim() == "") {
    flag = 0;
    mssg += "please select cashier's gl  <br/>";
  }

  if(supervisor1.options[supervisor1.selectedIndex].value.trim() == "") {
    mssg += "please select supervisor 1 <br />";
    flag = 0; 
  }

  if(supervisor2.options[supervisor2.selectedIndex].value.trim() == "") {
    mssg += "please select supervisor 2 <br />";
    flag = 0; 
  }

  if (document.getElementById("dlimitamount").value.length < 1 || isNaN(parseFloat(reverseCurrencyFormat(document.getElementById("dlimitamount").value)))) {
    mssg += "Invalid deposit limit amount <br />";
    flag = 0;
  }

  if (document.getElementById("wlimitamount").value.length < 1 || isNaN(parseFloat(document.getElementById("wlimitamount").value))) {
    mssg += "Invalid withdrawal limit amount <br />";
    flag = 0;
  }

  if (flag == 0) {
    toastr.error(mssg);
    return false;
  } else {
    return true;
  }
}

function validateODLimit() {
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

  if (document.getElementById("amount").value.length < 1 || isNaN(parseFloat(document.getElementById("amount").value))) {
    mssg += "Invalid amount entry <br />";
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

function validateToggleStatus() {
  var flag = 1;
  var mssg = "";
  const category = document.getElementById("category");

  if (category.options[category.selectedIndex].value.length < 1) {
    mssg += "Please select a category <br />";
    flag = 0;
  }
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
  if (document.getElementById("status").options[document.getElementById("status").selectedIndex].value.length < 1) {
    mssg += "Please select status <br />";
    flag = 0;
  }

  if (flag == 0) {
    toastr.error(mssg);
    return false;
  } else {
    return true;
  }
}

function getCashierLimitParams() {
  var paramstr = new FormData();
  const supervisor1 = document.getElementById("supervisor1");
  const supervisor2 = document.getElementById("supervisor2");
  const cashiergl = document.getElementById("cashiergl");

  paramstr.append("cashierid", document.getElementById("cashierid").value);
  paramstr.append("cashiergl", cashiergl.value);
  paramstr.append("wlimitamount", reverseCurrencyFormat(document.getElementById("wlimitamount").value));
  paramstr.append("dlimitamount", reverseCurrencyFormat(document.getElementById("dlimitamount").value));
  paramstr.append("supervisor1", supervisor1.options[supervisor1.selectedIndex].value);
  paramstr.append("supervisor2", supervisor2.options[supervisor2.selectedIndex].value);
  return paramstr;
}

function getToggleStatusParams() {
  var paramstr = new FormData();

  paramstr.append("accountnumber", document.getElementById("accountnumber").value);
  paramstr.append("accountname", document.getElementById("accountname").value);
  paramstr.append("category", document.getElementById("category").value);
  paramstr.append("status", document.getElementById("status").value);

  return paramstr;
}

function getODLimitParams() {
  var paramstr = new FormData();

  paramstr.append("accountnumber", document.getElementById("accountnumber").value);
  paramstr.append("accountname", document.getElementById("accountname").value);
  paramstr.append("amount", document.getElementById("amount").value);
  paramstr.append("day", document.getElementById("day").options[document.getElementById("day").selectedIndex].value);
  paramstr.append("month", document.getElementById("month").options[document.getElementById("month").selectedIndex].value);
  paramstr.append("year", document.getElementById("year").options[document.getElementById("year").selectedIndex].value);
  return paramstr;
}

function getSMSSettingParams() {
  var paramstr = new FormData();

  paramstr.append("smsusername", document.getElementById("smsusername").value);
  paramstr.append("smspd", document.getElementById("smspd").value);
  paramstr.append("sender", document.getElementById("sender").value);
  paramstr.append("recipient", document.getElementById("recipient").value);
  paramstr.append("message", document.getElementById("message").value);
  paramstr.append("url", document.getElementById("url").value);
  paramstr.append("creditgl", document.getElementById("creditgl").options[document.getElementById("creditgl").selectedIndex].value);
  paramstr.append("mode", document.getElementById("mode").options[document.getElementById("mode").selectedIndex].value);
  paramstr.append("status", document.getElementById("status").options[document.getElementById("status").selectedIndex].value);
  paramstr.append("smscost", document.getElementById("smscost").value);

  return paramstr;
}

async function openCashierLimit () {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("cashierlimit.php");
  formatCurrencyInput(["#dlimitamount", "#wlimitamount"]);
  
  var saveaccount = document.getElementById("savebutton");
  saveaccount.addEventListener("click", saveCashierLimit, false);

  var retrcashierlimit = document.getElementById("retrievebutton");
  retrcashierlimit.addEventListener("click", retrieveCashierLimit, false);
};

openODLimit = function (e) {
  var params = "menuitem=odlimit";
  var request = getAjaxObject();
  showLoader();
  request.open("POST", "odlimit.php", true);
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
              hideLoader();
              if (inrequest.status == 200) {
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

        var saveaccount = document.getElementById("savebutton");
        saveaccount.addEventListener("click", saveODLimit, false);

        var retrodlimit = document.getElementById("retrievebutton");
        retrodlimit.addEventListener("click", retrieveODLimit, false);

        //var deluser = document.getElementById('deleteuser');
        //deluser.addEventListener('click',removeUser,false);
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

openToggleStatus = function (e) {
  var params = "menuitem=togglestatus";
  var request = getAjaxObject();
  showLoader();
  request.open("POST", "closeaccount.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
      if (request.responseText != null) {
        maindiv.innerHTML = request.responseText;

        var saveaccount = document.getElementById("savebutton");
        saveaccount.addEventListener("click", saveToggleStatus, false);

        var resetbutton = document.getElementById("resetbutton");
        resetbutton.addEventListener("click", resetForm, false);

        //var retrtransactgl = document.getElementById('retrievebutton');
        //retrtransactgl.addEventListener('click',retrieveTransactGL,false);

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
                sf.innerHTML =
                  "Available Balance for Acct: " +
                  accountnumber.value +
                  " = " +
                  formatcurrency(userdata.getElementsByTagName("balance")[0].firstChild.nodeValue);
              }
            }
            event.preventDefault();
          };

          inrequest.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
          inrequest.setRequestHeader("Content-length", inparams.length);
          inrequest.setRequestHeader("Connection", "close");
          inrequest.send(encodeURI(inparams));
        };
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

openSMSSetting = function (e) {
  var params = "menuitem=smssetting";
  showLoader();
  var request = getAjaxObject();

  request.open("POST", "smssetting.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
      if (request.responseText != null) {
        maindiv.innerHTML = request.responseText;

        var saveaccount = document.getElementById("savebutton");
        saveaccount.addEventListener("click", saveSMSSetting, false);

        var retrglaccount = document.getElementById("retrievebutton");
        retrglaccount.addEventListener("click", retrieveSMSSetting, false);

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

async function saveCashierLimit() {
  if (!validateCashierLimit()) return;
  const result = await httpRequest("scripts/cashierlimitscript.php", getCashierLimitParams());
  showResponse(result);
};

async function saveToggleStatus() {
  if (!validateToggleStatus()) return;
  const result = await httpRequest("scripts/closeaccountscript.php", getToggleStatusParams());
  showResponse(result);
};

async function saveODLimit() {
  if (!validateODLimit()) return;
  const result = await httpRequest("scripts/odlimitscript.php", getODLimitParams());
  showResponse(result);
};

async function saveSMSSetting() {
  if (!validateSMSsetting()) return;
  const result = await httpRequest("scripts/smssettingscript.php", getSMSSettingParams());
  showResponse(result);
};

async function retrieveCashierLimit() {
  const cashierlimit = document.getElementById("cashierid");

  if(cashierlimit.options[cashierlimit.selectedIndex].value.trim() == "") {
    toastr.error("please select a cashier to retrieve");
    return;
  }
  const params = new FormData();

  params.append("cashierid", cashierlimit.options[cashierlimit.selectedIndex].value);
  const loadingdata = document.getElementById("loadingdata");

  try {
    loadingdata.classList.remove("hide");
    const result = await httpJsonRequest("scripts/getcashierdetails.php", params);
    if  (result.status) {
      document.getElementById("wlimitamount").value = result.data.wlimitamount;
      document.getElementById("dlimitamount").value = result.data.dlimitamount;
      $(`#location option[value='${result.data.location}']`).prop("selected", true);
      $(`#supervisor1 option[value='${result.data.supervisor1}']`).prop("selected", true);
      $(`#supervisor2 option[value='${result.data.supervisor2}']`).prop("selected", true);
      $(`#cashiergl option[value='${result.data.cashier_gl}']`).prop("selected", true);
    } else {
      document.getElementById("wlimitamount").value = "";
      document.getElementById("dlimitamount").value = "";
      document.getElementById("location").value = "";
      $(`#supervisor1 option[value='']`).prop("selected", true);
      $(`#location option[value='']`).prop("selected", true);
      $(`#supervisor2 option[value='']`).prop("selected", true);
      $(`#cashiergl option[value='']`).prop("selected", true);
    }
  } catch  ({  message: error  }) {
    showResponse(error);;
  }  finally {
    loadingdata.classList.add("hide");
  }
};

retrieveODLimit = function (e) {
  if (document.getElementById("accountnumber").value.length < 1) return;

  var params = "accountnumber=" + document.getElementById("accountnumber").value;
  var request = getAjaxObject();
  showLoader();
  request.open("POST", "scripts/retrieveodlimit.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4) {
      if (request.status == 200) {
        hideLoader();
        if (request.responseXML != null) {
          var userdata = request.responseXML;
          document.getElementById("accountnumber").value = userdata.getElementsByTagName("accountnumber")[0].firstChild.nodeValue;
          document.getElementById("accountname").value = userdata.getElementsByTagName("accountname")[0].firstChild.nodeValue;
          document.getElementById("amount").value = userdata.getElementsByTagName("amount")[0].firstChild.nodeValue;
          document.getElementById("day").value = userdata.getElementsByTagName("day")[0].firstChild.nodeValue;
          document.getElementById("month").value = userdata.getElementsByTagName("month")[0].firstChild.nodeValue;
          document.getElementById("year").value = userdata.getElementsByTagName("year")[0].firstChild.nodeValue;
          e;
          document.getElementById("location").value = userdata.getElementsByTagName("location")[0].firstChild.nodeValue;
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

retrieveSMSSetting = function (e) {
  if (document.getElementById("smsusername").value.length < 1) return;

  var params = "smsusername=" + document.getElementById("smsusername").value;
  var request = getAjaxObject();
  showLoader();
  request.open("POST", "scripts/retrievesmssetting.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4) {
      if (request.status == 200) {
        hideLoader();
        if (request.responseXML != null) {
          //maindiv.innerHTML = request.responseText;

          var userdata = request.responseXML;
          document.getElementById("sender").value = userdata.getElementsByTagName("sender")[0].firstChild.nodeValue;
          document.getElementById("recipient").value = userdata.getElementsByTagName("recipient")[0].firstChild.nodeValue;
          document.getElementById("message").value = userdata.getElementsByTagName("message")[0].firstChild.nodeValue;
          document.getElementById("url").value = userdata.getElementsByTagName("url")[0].firstChild.nodeValue;
          document.getElementById("mode").value = userdata.getElementsByTagName("mode")[0].firstChild.nodeValue;
          document.getElementById("status").value = userdata.getElementsByTagName("status")[0].firstChild.nodeValue;
          document.getElementById("creditgl").value = userdata.getElementsByTagName("creditgl")[0].firstChild.nodeValue;
          document.getElementById("smscost").value = userdata.getElementsByTagName("smscost")[0].firstChild.nodeValue;
        }
        //fs += request.responseText;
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

var cashierlimit = document.getElementById("cashierlimit");
if (cashierlimit) cashierlimit.addEventListener("click", openCashierLimit, false);

var toggleaccountstatus = document.getElementById("toggleaccountstatus");
if (toggleaccountstatus) toggleaccountstatus.addEventListener("click", openToggleStatus, false);

var smssetting = document.getElementById("smssetting");
if (smssetting) smssetting.addEventListener("click", openSMSSetting, false);

var odlimit = document.getElementById("odlimit");
if (odlimit) odlimit.addEventListener("click", openODLimit, false);
