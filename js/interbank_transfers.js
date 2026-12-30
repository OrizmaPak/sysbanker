var maindiv = document.getElementById("sysmainpanel");

openInterBankTransactions = function (e) {
  var params = "menuitem=addrecipient";
  var request = getAjaxObject();

  showLoader();
  request.open("POST", "interbank.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
      if (request.responseText != null) {
        maindiv.innerHTML = request.responseText;

        document.getElementById("recipientaccountnumber").onchange = function (event) {
          var recipientaccountnumber = document.getElementById("recipientaccountnumber");
          var recipientbanks = document.getElementById("recipientbanks").options[document.getElementById("recipientbanks").selectedIndex].value;
          var recipientname = document.getElementById("recipientname");
          var nuban = document.getElementById("nuban");

          var hbankcode = document.getElementById("haccountname");

          if (document.getElementById("recipientaccountnumber").value.length < 1 || recipientbanks.length < 1) return;
          var inparams = "recipientaccountnumber=" + document.getElementById("recipientaccountnumber").value + "&nuban=" + nuban + "&recipientbanks=" + recipientbanks;
          var inrequest = getAjaxObject();

          showLoader();
          inrequest.open("POST", "scripts/retrieverecipientaccountinfo.php", true);

          inrequest.onreadystatechange = function () {
            if (inrequest.readyState == 4) {
              if (inrequest.status == 200) {
                hideLoader();
                var userdata = inrequest.responseXML;
                //var userdata = inrequest.responseText;
                try {
                  document.getElementById("recipientname").value = userdata.getElementsByTagName("accountname")[0].firstChild.nodeValue;
                  hbankcode.value = userdata.getElementsByTagName("bankcode")[0].firstChild.nodeValue;
                  //sf.innerHTML = 'Available Balance for Acct: ' + accountnumber.value + ' = ' + formatcurrency(userdata.getElementsByTagName('balance')[0].firstChild.nodeValue) + ' AVailable OD: ' + formatcurrency(userdata.getElementsByTagName('od')[0].firstChild.nodeValue);
                } catch (ex) {
                  // sf.innerHTML = 'Data: ' + ex;
                  // alert(ex);
                  document.getElementById("recipientname").value = "INVALID CREDENTIAL";
                  hbankcode.value = "INVALID CREDENTIAL";
                }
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
        saveaccount.addEventListener("click", saveInterbank, false);

        /*var retrtransaction = document.getElementById('retrievebutton');
                retrtransaction.addEventListener('click',retrieveTransaction,false);*/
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

function validateInterbank() {
  var flag = 1;
  var mssg = "";
  if (document.getElementById("nuban").value.length < 1) {
    mssg += "nuban is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("recipientaccountnumber").value.length < 1) {
    mssg += "Account number is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("recipientbanks").options[document.getElementById("recipientbanks").selectedIndex].value.length < 1) {
    mssg += "Recipient bank is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("recipientname").value.length < 1) {
    mssg += "Recipient name is Invalid <br />";
    flag = 0;
  }

  if (flag == 0) {
    toastr.error(mssg);
    return false;
  } else {
    return true;
  }
}

function getInterbankParams() {
  var paramstr = new FormData();

  paramstr.append("recipientname", document.getElementById("recipientname").value);
  paramstr.append("recipientaccountnumber", document.getElementById("recipientaccountnumber").value);
  paramstr.append("description", document.getElementById("recipientname").value);
  paramstr.append("bankcode", document.getElementById("haccountname").value);
  paramstr.append("accounttype", document.getElementById("nuban").value);
  paramstr.append("currency", "NGN");
  paramstr.append("authorizationcode", "NA");

  return paramstr;
}

saveInterbank = function (e) {
  if (!validateInterbank()) {
    return;
  }

  var ans = confirm("Are you sure you want to save this entry?");
  if (ans == false) {
    return;
  }

  var request = getAjaxObject();

  showLoader();
  request.open("POST", "scripts/interbankscript.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
      var respstr = request.responseText;
      showResponse(respstr);
    } else {
      hideLoader();
      //   showResponse("<b>Error getting data</b>");
    }

    e.stopPropagation();
  };

  request.setRequestHeader("Connection", "close");
  request.send(getInterbankParams());
};

//****************Transfers*****************************************************************************************//
function getViewInterBankTransferParams() {
  var paramstr = new FormData();

  paramstr.append("day", document.getElementById("day").options[document.getElementById("day").selectedIndex].value);
  paramstr.append("month", document.getElementById("month").options[document.getElementById("month").selectedIndex].value);
  paramstr.append("year", document.getElementById("year").options[document.getElementById("year").selectedIndex].value);
  paramstr.append("day1", document.getElementById("day1").options[document.getElementById("day1").selectedIndex].value);
  paramstr.append("month1", document.getElementById("month1").options[document.getElementById("month1").selectedIndex].value);
  paramstr.append("year1", document.getElementById("year1").options[document.getElementById("year1").selectedIndex].value);
  paramstr.append("accountnumber", document.getElementById("accountnumber").value);
  return paramstr;
}

openInterBankTransfer = function (e) {
  var params = "menuitem=interbanktransactions";
  var request = getAjaxObject();

  showLoader();
  request.open("POST", "interbanktransactions.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4 && request.status == 200) {
      // sf.innerHTML = '';
      hideLoader();
      if (request.responseText != null) {
        maindiv.innerHTML = request.responseText;

        document.getElementById("accountnumber").onchange = function (event) {
          var accountnumber = document.getElementById("accountnumber");
          var accountname = document.getElementById("accountname");
          var haccountname = document.getElementById("haccountname");

          if (document.getElementById("accountnumber").value.length < 1) return;
          showLoader();
          var inparams = "accountnumber=" + document.getElementById("accountnumber").value + "&curdate=" + returnCurrentDate();
          var inrequest = getAjaxObject();

          showLoader();
          inrequest.open("POST", "scripts/retrieveaccountinfo.php", true);
          inrequest.onreadystatechange = function () {
            if (inrequest.readyState == 4) {
              if (inrequest.status == 200) {
                hideLoader();
                var userdata = inrequest.responseXML;
                //var userdata = inrequest.responseText;
                document.getElementById("accountname").value = userdata.getElementsByTagName("accountname")[0].firstChild.nodeValue;
                haccountname.value = userdata.getElementsByTagName("accountname")[0].firstChild.nodeValue;
                // try {
                //     sf.innerHTML = 'Available Balance for Acct: ' + accountnumber.value + ' = ' + formatcurrency(userdata.getElementsByTagName('balance')[0].firstChild.nodeValue) + ' AVailable OD: ' + formatcurrency(userdata.getElementsByTagName('od')[0].firstChild.nodeValue);
                // } catch (ex) {
                //     sf.innerHTML = 'Available Balance for Acct: ' + accountnumber.value + ' = ' + formatcurrency(userdata.getElementsByTagName('balance')[0].firstChild.nodeValue);
                // }
              }
              hideLoader();
            }
            event.preventDefault();
          };

          inrequest.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
          inrequest.setRequestHeader("Content-length", inparams.length);
          inrequest.setRequestHeader("Connection", "close");
          inrequest.send(encodeURI(inparams));
        };

        var saveaccount = document.getElementById("savebutton");
        saveaccount.addEventListener("click", saveInterbankTransfer, false);

        /*var retrtransaction = document.getElementById('retrievebutton');
                retrtransaction.addEventListener('click',retrieveTransaction,false);*/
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

openViewInterBankTransfer = function (e) {
  showLoader();

  var innerstr = "";

  var params = "menuitem=viewinterbanktransfer";
  var request = getAjaxObject();

  request.open("POST", "viewinterbanktransfer.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4 && request.status == 200) {
      if (request.responseText != null) {
        hideLoader();
        maindiv.innerHTML = request.responseText;

        var saveaccount = document.getElementById("savebutton");
        saveaccount.addEventListener("click", saveViewInterBankTransfer, false);

        // var printdoc = document.getElementById("print-button");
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

saveViewInterBankTransfer = function (e) {
  var submaindiv = document.getElementById("resultdiv");
  var innerstr = "";

  //if(document.getElementById('accountnumber').value.length < 1 || document.getElementById('accountname').value.length < 1) return;

  var request = getAjaxObject();
  showLoader();
  request.open("POST", "scripts/viewinterbanktransferscript.php", true);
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
  request.send(getViewInterBankTransferParams());
};

function validateInterbankTransfer() {
  var flag = 1;
  var mssg = "";
  if (document.getElementById("source").value.length < 1) {
    mssg += "source is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("description").value.length < 1) {
    mssg += "Description is blank <br />";
    //flag =0;
  }
  if (document.getElementById("amount").value.length < 1 || isNaN(parseFloat(document.getElementById("amount").value))) {
    mssg += "amount must be a number <br />";
    flag = 0;
  }

  if (document.getElementById("recipientname").options[document.getElementById("recipientname").selectedIndex].value.length < 1) {
    mssg += "Recipient name is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("reference").value.length < 1) {
    mssg += "Reference is blank <br />";
    //flag =0;
  }

  if (document.getElementById("accountnumber").value.length < 1) {
    mssg += "Account number is blank <br />";
    flag = 0;
  }

  if (document.getElementById("accountname").value.length < 1) {
    mssg += "Account name is blank <br />";
    flag = 0;
  }

  if (flag == 0) {
    toastr.error(mssg);
    return false;
  } else {
    return true;
  }
}

function getInterbankTransferParams() {
  var paramstr = new FormData();

  paramstr.append("reference", document.getElementById("reference").value);
  paramstr.append("recipientname", document.getElementById("recipientname").value);
  paramstr.append("description", document.getElementById("description").value);
  paramstr.append("source", document.getElementById("source").value);
  paramstr.append("amount", document.getElementById("amount").value);
  paramstr.append("accountnumber", document.getElementById("accountnumber").value);
  paramstr.append("accountname", document.getElementById("accountname").value);
  /*paramstr.append('currency','NGN');
    paramstr.append('authorizationcode','NA');*/

  return paramstr;
}

saveInterbankTransfer = function (e) {
  if (!validateInterbankTransfer()) {
    return;
  }

  var ans = confirm("Are you sure you want to save this entry?");
  if (ans == false) {
    return;
  }

  showLoader();

  var request = getAjaxObject();

  request.open("POST", "scripts/interbanktransferscript.php", true);
  request.onreadystatechange = function () {
    var fs = "";
    var sf = document.getElementById("sysfootpanel");
    sf.innerHTML = "";
    if (request.readyState == 1) {
      //sysf.innerHTML = fs + 'Loading...';
      //alert('Loading...' + ' type: ' + e.type + ' Target: ' + e.target.nodeName.toLowerCase());
    }
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
      var respstr = request.responseText;
      showResponse(respstr);
    } else {
      hideLoader();
      //   showResponse("<b>Error getting data</b>");
    }

    e.stopPropagation();
  };

  request.setRequestHeader("Connection", "close");
  request.send(getInterbankTransferParams());
};

openInterBankSettings = function (e) {
  showLoader();

  var innerstr = "";

  var params = "menuitem=interbanksettings";
  var request = getAjaxObject();

  request.open("POST", "interbanksetting.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
      if (request.responseText != null) {
        maindiv.innerHTML = request.responseText;

        /*document.getElementById('recipientaccountnumber').onchange =function(event){
                    var recipientaccountnumber = document.getElementById('recipientaccountnumber');
                    var recipientbanks = document.getElementById('recipientbanks').options[document.getElementById('recipientbanks').selectedIndex].value
                    var recipientname = document.getElementById('recipientname');
                    var nuban = document.getElementById('nuban');
                    
                    var hbankcode = document.getElementById('haccountname');

                    if((document.getElementById('recipientaccountnumber').value.length < 1) || (recipientbanks.length < 1)) return;
                    var inparams = 'recipientaccountnumber=' + document.getElementById('recipientaccountnumber').value + '&nuban=' + nuban + '&recipientbanks=' + recipientbanks;
                    var inrequest = getAjaxObject();

                    inrequest.open('POST','scripts/retrieverecipientaccountinfo.php',true);

                    inrequest.onreadystatechange = function(){
                        if(inrequest.readyState == 4){
                           if(inrequest.status == 200){
                            var userdata = inrequest.responseXML;
                            //var userdata = inrequest.responseText;
                            try{
                                document.getElementById('recipientname').value = userdata.getElementsByTagName('accountname')[0].firstChild.nodeValue;
                                hbankcode.value = userdata.getElementsByTagName('bankcode')[0].firstChild.nodeValue;
                            
                                //sf.innerHTML = 'Available Balance for Acct: ' + accountnumber.value + ' = ' + formatcurrency(userdata.getElementsByTagName('balance')[0].firstChild.nodeValue) + ' AVailable OD: ' + formatcurrency(userdata.getElementsByTagName('od')[0].firstChild.nodeValue);
                            }catch(ex){
                                sf.innerHTML = 'Data: ' + ex;
                            }
                            }
                        }
                        event.preventDefault();
                    }
                    

                    inrequest.setRequestHeader('Content-type','application/x-www-form-urlencoded');
                    inrequest.setRequestHeader('Content-length',inparams.length);
                    inrequest.setRequestHeader('Connection','close');
                    inrequest.send(encodeURI(inparams));
                }*/

        var saveaccount = document.getElementById("savebutton");
        saveaccount.addEventListener("click", saveInterbankSettings, false);

        /*var retrtransaction = document.getElementById('retrievebutton');
                retrtransaction.addEventListener('click',retrieveTransaction,false);*/
      }
      // fs += request.responseText;
      // document.getElementById('sysfootpanel').innerHTML = fs;
    } else {
      hideLoader();
      // sf = '<b>Error getting data</b>';
    }
    e.preventDefault();
    e.stopPropagation();
  };

  request.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
  request.setRequestHeader("Content-length", params.length);
  request.setRequestHeader("Connection", "close");
  request.send(encodeURI(params));
};

function validateInterbankSettings() {
  var flag = 1;
  var mssg = "";
  if (document.getElementById("accountnumber").value.length < 1) {
    mssg += "accountnumber is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("accountname").value.length < 1) {
    mssg += "accountname is blank <br />";
    //flag =0;
  }
  if (flag == 0) {
    toastr.error(mssg);
    return false;
  } else {
    return true;
  }
}

function getInterbankSettingsParams() {
  var paramstr = new FormData();

  paramstr.append("accountnumber", document.getElementById("accountnumber").value);
  paramstr.append("accountname", document.getElementById("accountname").value);
  paramstr.append("glaccountdata", document.getElementById("cashaccount").options[document.getElementById("cashaccount").selectedIndex].value);

  return paramstr;
}

saveInterbankSettings = function (e) {
  if (!validateInterbankSettings()) {
    return;
  }

  var ans = confirm("Are you sure you want to save this entry?");
  if (ans == false) {
    return;
  }

  var request = getAjaxObject();

  showLoader();
  request.open("POST", "scripts/interbanksettingscript.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
      var respstr = request.responseText;
      showResponse(respstr);
    } else {
      hideLoader();
      //   showResponse("<b>Error getting data</b>");
    }

    e.stopPropagation();
  };

  request.setRequestHeader("Connection", "close");
  request.send(getInterbankSettingsParams());
};

openViewRecipient = function (e) {
  var params = "menuitem=viewmemorandum";
  var request = getAjaxObject();

  showLoader();
  request.open("POST", "viewrecipients.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4 && request.status == 200) {
      if (request.responseText != null) {
        hideLoader();
        maindiv.innerHTML = request.responseText;

        var saveaccount = document.getElementById("savebutton");
        saveaccount.addEventListener("click", saveViewRecipients, false);

        var printdoc = document.getElementById("print-button");
        printdoc.addEventListener("click", printResult, false);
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

saveViewRecipients = function (e) {
  var submaindiv = document.getElementById("resultdiv");
  //if(document.getElementById('accountnumber').value.length < 1 || document.getElementById('accountname').value.length < 1) return;

  var request = getAjaxObject();

  showLoader();
  request.open("POST", "scripts/viewrecipientscript.php", true);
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
  request.send();
};

var interbankrecipients = document.getElementById("addrecipient");
if (interbankrecipients) interbankrecipients.addEventListener("click", openInterBankTransactions, false);

var addinterbanktransactions = document.getElementById("addinterbanktransactions");
if (addinterbanktransactions) addinterbanktransactions.addEventListener("click", openInterBankTransfer, false);

var recipientlist = document.getElementById("viewrecipients");
if (recipientlist) recipientlist.addEventListener("click", openViewRecipient, false);

var viewinterbanktransactions = document.getElementById("viewinterbanktransactions");
if (viewinterbanktransactions) viewinterbanktransactions.addEventListener("click", openViewInterBankTransfer, false);
