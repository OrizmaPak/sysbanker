function validateTransactGL() {
  var flag = 1;
  var mssg = "";
  const approvelater = document.querySelector("#approvelater");
  const approvetransaction = document.getElementById("approvetransaction");

  if (!approvelater.checked && approvetransaction.value.trim().length < 1) {
    mssg += "This Transaction requires approval <br />";
    flag = 0;
  }
  if (document.getElementById("caccountname").value.length < 1) {
    mssg += "Credit Account Name is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("daccountname").value.length < 1) {
    mssg += "Debit Account Name is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("haccountname").value == "Does Not Exist") {
    mssg += "Account does not exist <br />";
    flag = 0;
  }

  if (document.getElementById("caccountnumber").value.length < 1) {
    mssg += "Invalid Credit Account Number <br />";
    flag = 0;
  }
  if (document.getElementById("daccountnumber").value.length < 1) {
    mssg += "Invalid Debit Account Number <br />";
    flag = 0;
  }
  if (document.getElementById("credit").value.length > 0 && document.getElementById("debit").value.length > 0) {
    //mssg += 'The transaction is either debit or credit, and not both <br />';
    //flag =0;
  }
  if (document.getElementById("credit").value.length < 1 || document.getElementById("debit").value.length < 1) {
    mssg += "The transaction must be both debit and credit transaction <br />";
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
  if (parseFloat(document.getElementById("debit").value) == parseFloat(document.getElementById("credit").value)) {
  } else {
    mssg += "debit and credit amounts must be equel <br />";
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

  if (flag == 0) {
    toastr.error(mssg);
    return false;
  } else {
    return true;
  }
}

function validateGLAccount() {
  var flag = 1;
  var mssg = "";
  //   if (document.getElementById("accountnumber").value.length < 1) {
  //     mssg += "account number is Invalid <br />";
  //     flag = 0;
  //   }
  if (document.getElementById("accounttype").options[document.getElementById("accounttype").selectedIndex].value.length < 1) {
    mssg += "Please select type of account <br />";
    flag = 0;
  }
  if (document.getElementById("description").value.length < 1) {
    mssg += "description is Invalid <br />";
    flag = 0;
  }

  if (document.getElementById("groupname").value.length < 1) {
    mssg += "group name is Invalid <br />";
    flag = 0;
  }

  if (flag == 0) {
    toastr.error(mssg);
    return false;
  } else {
    return true;
  }
}

function getGLParams() {
  var paramstr = new FormData();

  paramstr.append("accountnumber", document.getElementById("accountnumber").value);
  paramstr.append("description", document.getElementById("description").value);
  paramstr.append("groupname", document.getElementById("groupname").value);
  paramstr.append("accounttype", document.getElementById("accounttype").options[document.getElementById("accounttype").selectedIndex].value);

  return paramstr;
}

function getTransactGLParams() {
  var paramstr = new FormData();
  const approvelater = document.querySelector("#approvelater");
  const approvaltype = approvelater.checked ? "LATER" : "NOW";
  paramstr.append("authorized", approvaltype);
  paramstr.append("approvetransaction", document.getElementById("approvetransaction").value);
  paramstr.append("daccountnumber", document.getElementById("daccountnumber").value);
  paramstr.append("daccountname", document.getElementById("daccountname").value);
  paramstr.append("caccountnumber", document.getElementById("caccountnumber").value);
  paramstr.append("caccountname", document.getElementById("caccountname").value);
  //   paramstr.append("reference", document.getElementById("reference").value);
  paramstr.append("credit", document.getElementById("credit").value);
  paramstr.append("debit", document.getElementById("debit").value);
  paramstr.append("description", document.getElementById("description").value);
  paramstr.append("day", document.getElementById("day").options[document.getElementById("day").selectedIndex].value);
  paramstr.append("month", document.getElementById("month").options[document.getElementById("month").selectedIndex].value);
  paramstr.append("year", document.getElementById("year").options[document.getElementById("year").selectedIndex].value);
  return paramstr;
}

function getGLTransactionsReportParams() {
  var paramstr = new FormData();

  paramstr.append("accountnumber", document.getElementById("accountname").options[document.getElementById("accountname").selectedIndex].value);
  paramstr.append("startdate", document.getElementById("startdate").value);
  paramstr.append("enddate", document.getElementById("enddate").value);
  return paramstr;
}

openGLAccount = function (e) {
  var params = "menuitem=glaccount";
  var request = getAjaxObject();
  showLoader();
  request.open("POST", "glaccounts.php", true);
  request.onreadystatechange = function (e) {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
      if (request.responseText != null) {
        maindiv.innerHTML = request.responseText;

        var saveaccount = document.getElementById("savebutton");
        saveaccount.addEventListener("click", saveGLAccount, false);

        var retrglaccount = document.getElementById("retrievebutton");
        retrglaccount.addEventListener("click", retrieveGLAccount, false);

        var delglacct = document.getElementById("deleteglbutton");
        delglacct.addEventListener("click", (e) => {
          e.preventDefault();
          if (document.getElementById("accountnumber").value.length < 1) return;
          document.getElementById("glconfirm").classList.remove("hide");
        });

        const glconfirmbtn = document.getElementById("glconfirmbtn");
        glconfirmbtn.addEventListener("click", deleteGLAccount);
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

openViewGL = function (e) {
  var params = "menuitem=viewglaccounts";
  var request = getAjaxObject();
  showLoader();
  request.open("POST", "scripts/viewglscript.php", true);
  request.onreadystatechange = function (e) {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
      if (request.responseText != null) {
        maindiv.innerHTML = request.responseText;

        //var saveaccount = document.getElementById('savebutton');
        //saveaccount.addEventListener('click',saveViewMemorandum,false);

        // var printdoc = document.getElementById("printbutton");
        // printdoc.addEventListener("click", printResult, false);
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

openTransactGL = function (e) {
  var innerstr = "";

  var params = "menuitem=transactgl";
  var request = getAjaxObject();
  showLoader();
  request.open("POST", "reconcile.php", true);
  request.onreadystatechange = function (e) {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
      if (request.responseText != null) {
        maindiv.innerHTML = request.responseText;

        document.getElementById("daccountnumber").onchange = async function (event) {
          var daccountnumber = document.getElementById("daccountnumber");
          var daccountname = document.getElementById("daccountname");
          var haccountname = document.getElementById("haccountname");

          const param = new FormData();
          param.append("accountnumber", event.target.value);

          showLoader();
          const result = await httpJsonRequest("scripts/verifycustomeraccount.php", param);
          hideLoader();
          if (result.status) {
            document.getElementById("daccountname").value = result.data.accountname;
            haccountname.value = result.data.accountname;
          } else {
            document.getElementById("caccountname").value = "Does Not Exist";
            haccountname.value = "Does Not Exist";
          }
        };

        document.getElementById("caccountnumber").onchange = async function (event) {
          var caccountnumber = document.getElementById("caccountnumber");
          var caccountname = document.getElementById("caccountname");
          var haccountname = document.getElementById("haccountname");

          if (document.getElementById("caccountnumber").value.length < 1) return;
          // var cinparams = "accountnumber=" + document.getElementById("caccountnumber").value + "&curdate=" + returnCurrentDate();
          // var cinrequest = getAjaxObject();
          const param = new FormData();
          param.append("accountnumber", event.target.value);
          
          showLoader();
          const result = await httpJsonRequest("scripts/verifycustomeraccount.php", param);
          hideLoader();
          if (result.status) {
            document.getElementById("caccountname").value = result.data.accountname;
            haccountname.value = result.data.accountname;
          } else {
            document.getElementById("caccountname").value = "Does Not Exist";
            haccountname.value = "Does Not Exist";
          }
        };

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

        var saveaccount = document.getElementById("savebutton");
        saveaccount.addEventListener("click", saveTransactGL, false);

        var resetbutton = document.getElementById("resetbutton");
        resetbutton.addEventListener("click", (e) => {
          e.preventDefault();
          document.querySelectorAll("input").forEach((input) => {
            if (input.type === "text") {
              input.value = "";
            }
          });
        });

        //var retrtransactgl = document.getElementById('retrievebutton');
        //retrtransactgl.addEventListener('click',retrieveTransactGL,false);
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

openBalanceSheetReport = function (e) {
  var innerstr = "";

  var params = "menuitem=balancesheet";
  var request = getAjaxObject();
  showLoader();
  request.open("POST", "balancesheetreport.php", true);
  request.onreadystatechange = function (e) {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
      if (request.responseText != null) {
        maindiv.innerHTML = request.responseText;

        var saveaccount = document.getElementById("savebutton");
        saveaccount.addEventListener("click", saveBalanceSheetReport, false);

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

openTrialBalanceReport = function (e) {
  var innerstr = "";

  var params = "menuitem=trialbalance";
  var request = getAjaxObject();
  showLoader();
  request.open("POST", "trialbalancereport.php", true);
  request.onreadystatechange = function (e) {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
      if (request.responseText != null) {
        maindiv.innerHTML = request.responseText;

        var saveaccount = document.getElementById("savebutton");
        saveaccount.addEventListener("click", saveTrialBalanceReport, false);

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

openIncomeStatementReport = function (e) {
  var innerstr = "";
  var params = "menuitem=pl";
  var request = getAjaxObject();
  showLoader();
  request.open("POST", "incomestatementreport.php", true);
  request.onreadystatechange = function (e) {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
      if (request.responseText != null) {
        maindiv.innerHTML = request.responseText;

        var saveaccount = document.getElementById("savebutton");
        saveaccount.addEventListener("click", saveIncomeStatementReport, false);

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

openGLAccountsReport = function (e) {
  var params = "menuitem=glaccountsreport";
  var request = getAjaxObject();
  showLoader();
  request.open("POST", "glledger.php", true);
  request.onreadystatechange = function (e) {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
      if (request.responseText != null) {
        maindiv.innerHTML = request.responseText;

        var saveaccount = document.getElementById("savebutton");
        saveaccount.addEventListener("click", saveGLAccountsReport, false);

        // var printdoc = document.getElementById("printbutton");
        // printdoc.addEventListener("click", printResult, false);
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

saveGLAccount = function (e) {
  if (!validateGLAccount()) return;
  var request = getAjaxObject();
  showLoader();
  request.open("POST", "scripts/glaccountscript.php", true);
  request.onreadystatechange = function (e) {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
      var respstr = request.responseText;
      if (respstr.substr(0, 7) == "Account") {
        showResponse(request.responseText);
        resetForm();
      }
      showResponse(request.responseText);
    } else {
      hideLoader();
    }
    e.stopPropagation();
  };
  request.setRequestHeader("Connection", "close");
  request.send(getGLParams());
};

saveTransactGL = function (e) {
  if (!validateTransactGL()) {
    return;
  }
  var request = getAjaxObject();
  showLoader();
  request.open("POST", "scripts/transactglscript.php", true);
  request.onreadystatechange = function (e) {
    var fs = "";
    var sf = document.getElementById("sysfootpanel");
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
  request.send(getTransactGLParams());
};

saveGLAccountsReport = function (e) {
  var submaindiv = document.getElementById("resultdiv");
  var request = getAjaxObject();
  showLoader();
  request.open("POST", "scripts/glatransactionreportscript.php", true);
  request.onreadystatechange = function (e) {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
      submaindiv.style.visibility = "visible";
      submaindiv.innerHTML = request.responseText;
    } else {
      hideLoader();
    }
    e.stopPropagation();
  };

  request.setRequestHeader("Connection", "close");
  request.send(getGLTransactionsReportParams());
};

saveBalanceSheetReport = function (e) {
  var submaindiv = document.getElementById("resultdiv");
  var params =
    "day=" +
    document.getElementById("day").options[document.getElementById("day").selectedIndex].value +
    "&month=" +
    document.getElementById("month").options[document.getElementById("month").selectedIndex].value +
    "&year=" +
    document.getElementById("year").options[document.getElementById("year").selectedIndex].value;

  var request = getAjaxObject();

  showLoader();
  request.open("POST", "scripts/balancesheetreportscript.php", true);
  request.onreadystatechange = function (e) {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
      var respstr = request.responseText;

      submaindiv.style.visibility = "visible";
      submaindiv.innerHTML = request.responseText;
      // printbutton.style.visibility = "visible";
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

saveTrialBalanceReport = function (e) {
  var submaindiv = document.getElementById("resultdiv");

  var params =
    "day=" +
    document.getElementById("day").options[document.getElementById("day").selectedIndex].value +
    "&month=" +
    document.getElementById("month").options[document.getElementById("month").selectedIndex].value +
    "&year=" +
    document.getElementById("year").options[document.getElementById("year").selectedIndex].value;
  showLoader();
  var request = getAjaxObject();

  request.open("POST", "scripts/trialbalancereportscript.php", true);
  request.onreadystatechange = function (e) {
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

saveIncomeStatementReport = function (e) {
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
  request.open("POST", "scripts/incomestatementreportscript.php", true);
  request.onreadystatechange = function (e) {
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

retrieveGLAccount = function (e) {
  if (document.getElementById("accountnumber").value.length < 1) {
    toastr.error("Please enter account number");
    return;
  }

  var params = "accountnumber=" + document.getElementById("accountnumber").value;
  var request = getAjaxObject();
  showLoader();
  request.open("POST", "scripts/retrieveglaccount.php", true);
  request.onreadystatechange = function (e) {
    if (request.readyState == 4) {
      if (request.status == 200) {
        hideLoader();
        if (request.responseXML != null) {
          var userdata = request.responseXML;
          document.getElementById("accountnumber").value = userdata.getElementsByTagName("accountnumber")[0].firstChild.nodeValue;
          document.getElementById("description").value = userdata.getElementsByTagName("description")[0].firstChild.nodeValue;
          document.getElementById("accounttype").value = userdata.getElementsByTagName("accounttype")[0].firstChild.nodeValue;
          document.getElementById("groupname").value = userdata.getElementsByTagName("groupname")[0].firstChild.nodeValue;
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

retrieveTransactGL = function (e) {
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
          var userdata = request.responseXML;
          if (userdata.getElementsByTagName("whichaccount")[0].firstChild.nodeValue == "CUSTOMERACCOUNT") return;

          document.getElementById("accountnumber").value = userdata.getElementsByTagName("accountnumber")[0].firstChild.nodeValue;
          document.getElementById("accountname").value = userdata.getElementsByTagName("accountname")[0].firstChild.nodeValue;
          document.getElementById("description").value = userdata.getElementsByTagName("description")[0].firstChild.nodeValue;
          document.getElementById("day").value = userdata.getElementsByTagName("day")[0].firstChild.nodeValue;
          document.getElementById("month").value = userdata.getElementsByTagName("month")[0].firstChild.nodeValue;
          document.getElementById("year").value = userdata.getElementsByTagName("year")[0].firstChild.nodeValue;

          document.getElementById("credit").value = userdata.getElementsByTagName("credit")[0].firstChild.nodeValue;
          document.getElementById("debit").value = userdata.getElementsByTagName("debit")[0].firstChild.nodeValue;
          document.getElementById("reference").value = userdata.getElementsByTagName("reference")[0].firstChild.nodeValue;
          //document.getElementById('paymethod').checked = userdata.getElementsByTagName('security')[0].firstChild.nodeValue;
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

deleteGLAccount = function (e) {
  if (document.getElementById("accountnumber").value.length < 1) return;

  var params = "accountnumber=" + document.getElementById("accountnumber").value;
  var request = getAjaxObject();

  showLoader();
  request.open("POST", "scripts/deleteglaccount.php", true);
  request.onreadystatechange = function (e) {
    if (request.readyState == 4) {
      if (request.status == 200) {
        hideLoader();
        document.getElementById("sysmainpanel").innerHTML = `
        <div class='d-flex justify-content-center mt-5'>
          <div class='bg-light shadow p-2' id="printcontainer">
              <div class='d-flex justify-content-center p-2'>
                  <button onclick='openGLAccount()' class='btn btn-sm btn-success text-white m-1'>New</button>
              </div>
              ${request.responseText}
          </div>
      </div>`;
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

var addglaccount = document.getElementById("addglaccount");
if (addglaccount) addglaccount.addEventListener("click", openGLAccount, false);

var addgltransaction = document.getElementById("addgltransaction");
if (addgltransaction) addgltransaction.addEventListener("click", openTransactGL, false);

var viewglaccounts = document.getElementById("viewglaccounts");
if (viewglaccounts) viewglaccounts.addEventListener("click", openViewGL, false);

var viewglaccounthistory = document.getElementById("viewglaccounthistory");
if (viewglaccounthistory) viewglaccounthistory.addEventListener("click", openGLAccountsReport, false);

var viewincomestatement = document.getElementById("viewincomestatement");
if (viewincomestatement) viewincomestatement.addEventListener("click", openIncomeStatementReport, false);

var viewtrialbalance = document.getElementById("viewtrialbalance");
if (viewtrialbalance) viewtrialbalance.addEventListener("click", openTrialBalanceReport, false);

var viewbalancesheet = document.getElementById("viewbalancesheet");
if (viewbalancesheet) viewbalancesheet.addEventListener("click", openBalanceSheetReport, false);
