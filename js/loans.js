getAjaxObject = function () {
  var requeste;
  try {
    requeste = new XMLHttpRequest();
  } catch (error) {
    try {
      requeste = new ActiveXobject("Microsoft.XMLHTTP");
    } catch (error) {
      return "Error";
    }
  }
  return requeste;
};

function validateGuarantor() {
  var flag = 1;
  var mssg = "";

  if (document.getElementById("idnumber").value.length < 1) {
    mssg += "ID Number is Invalid <br />";
    flag = 0;
  }
  //user for BVN instead
  if (document.getElementById("customeridnumber").value.length < 1) {
    mssg += "Invalid BVN <br />";
    flag = 0;
  }
  if (document.getElementById("nametitle").value.length < 1) {
    mssg += "Title is invalid  <br />";
    flag = 0;
  }
  if (document.getElementById("idtype").options[document.getElementById("idtype").selectedIndex].value.length < 1) {
    mssg += "Please select type of ID <br />";
    flag = 0;
  }
  if (document.getElementById("maritalstatus").options[document.getElementById("maritalstatus").selectedIndex].value.length < 1) {
    mssg += "Please select marital status <br />";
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

  if (document.getElementById("lastname").value.length < 1) {
    mssg += "Last Name is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("firstname").value.length < 1) {
    mssg += "First Name is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("othernames").value.length < 1) {
    mssg += "Other Names is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("residentialaddress").value.length < 1) {
    mssg += "Residential Address is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("postaladdress").value.length < 1) {
    mssg += "Postal Address is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("employeraddress").value.length < 1) {
    mssg += "Employer Address is Invalid <br />";
    flag = 0;
  }

  var semail = /^[\w]+(\.[\w]+)*@([\w]+\.)+[a-z]{2,7}$/i;
  if (document.getElementById("email").value.length < 1 || !semail.test(document.getElementById("email").value)) {
    //mssg += 'Email is Invalid <br />';
    //flag =0;
  }
  if (document.getElementById("htelephone").value.length < 1) {
    mssg += "Home Phone is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("wtelephone").value.length < 1) {
    mssg += "Work Phone is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("mtelephone").value.length < 1) {
    mssg += "Mobile Phone is Invalid <br />";
    flag = 0;
  }

  if (document.getElementById("occupation").value.length < 1) {
    mssg += "occupation is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("gender").options[document.getElementById("gender").selectedIndex].value.length < 1) {
    mssg += "Please select gender <br />";
    flag = 0;
  }

  if (document.getElementById("employer").value.length < 1) {
    mssg += "employer name is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("nationality").value.length < 1) {
    mssg += "nationality is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("ownertenant").value.length < 1) {
    mssg += "Owner-Tenant info is Invalid <br />";
    flag = 0;
  }

  if (flag == 0) {
    toastr.error(mssg);
    return false;
  } else {
    return true;
  }
}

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
  if (document.getElementById("debit").value.length < 1 || isNaN(parseFloat(document.getElementById("debit").value))) {
    mssg += "debit is blank <br />";
    //flag =0;
  }
  if (document.getElementById("reference").value.length < 1) {
    mssg += "reference is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("tnumber").value.length < 1) {
    mssg += "transaction number is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("haccountname").value == "Does Not Exist") {
    mssg += "Customer Account does not exist <br />";
    flag = 0;
  }
  if (document.getElementById("loanamount").value.length < 1) {
    mssg += "Loan Amount is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("interestrate").value.length < 1) {
    mssg += "Interest rate is Invalid <br />";
    flag = 0;
  }

  if (document.getElementById("day").options[document.getElementById("day").selectedIndex].value.length < 1) {
    mssg += "Please select opening date <br />";
    flag = 0;
  }
  if (document.getElementById("month").options[document.getElementById("month").selectedIndex].value.length < 1) {
    mssg += "Please select opening date <br />";
    flag = 0;
  }
  if (document.getElementById("year").options[document.getElementById("year").selectedIndex].value.length < 1) {
    mssg += "Please select opening date <br />";
    flag = 0;
  }
  if (document.getElementById("daym").options[document.getElementById("daym").selectedIndex].value.length < 1) {
    mssg += "Please select maturity date <br />";
    flag = 0;
  }
  if (document.getElementById("monthm").options[document.getElementById("monthm").selectedIndex].value.length < 1) {
    mssg += "Please select maturity date <br />";
    flag = 0;
  }
  if (document.getElementById("yearm").options[document.getElementById("yearm").selectedIndex].value.length < 1) {
    mssg += "Please select maturity date <br />";
    flag = 0;
  }
  if (document.getElementById("day1").options[document.getElementById("day1").selectedIndex].value.length < 1) {
    mssg += "Please select date <br />";
    flag = 0;
  }
  if (document.getElementById("month1").options[document.getElementById("month1").selectedIndex].value.length < 1) {
    mssg += "Please select date <br />";
    flag = 0;
  }
  if (document.getElementById("year1").options[document.getElementById("year1").selectedIndex].value.length < 1) {
    mssg += "Please select date <br />";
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
  if (document.getElementById("customeraccountnumber").value.length < 1) {
    mssg += "Customer Account number is blank <br />";
    //flag =0;
  }
  if (document.getElementById("customeraccountname").value.length < 1) {
    mssg += "Customer Account name is blank <br />";
    //flag =0;
  }

  if (flag == 0) {
    toastr.error(mssg);
    return false;
  } else {
    return true;
  }
}

function validateLoanInterest() {
  var flag = 1;
  var mssg = "";

  if (document.getElementById("credit").value.length < 1 || document.getElementById("credit").value == "No Existing Gl Accounts") {
    mssg += "GL Account is Invalid <br />";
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

function validateDirector() {
  var flag = 1;
  var mssg = "";
  if (document.getElementById("idnumber").value.length < 1) {
    mssg += "ID number is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("registrationnumber").value.length < 1) {
    mssg += "Invalid Business Registration Number <br />";
    flag = 0;
  }
  if (document.getElementById("nametitle").value.length < 1) {
    mssg += "Title is invalid  <br />";
    flag = 0;
  }
  if (document.getElementById("sharesalloted").value.length < 1) {
    mssg += "Shares Alloted is invalid  <br />";
    flag = 0;
  }

  if (document.getElementById("idtype").options[document.getElementById("idtype").selectedIndex].value.length < 1) {
    mssg += "Please select type of ID <br />";
    flag = 0;
  }
  if (document.getElementById("maritalstatus").options[document.getElementById("maritalstatus").selectedIndex].value.length < 1) {
    mssg += "Please select marital status <br />";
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

  if (document.getElementById("day1").options[document.getElementById("day1").selectedIndex].value.length < 1) {
    mssg += "Please select date <br />";
    flag = 0;
  }
  if (document.getElementById("month1").options[document.getElementById("month1").selectedIndex].value.length < 1) {
    mssg += "Please select date <br />";
    flag = 0;
  }
  if (document.getElementById("year1").options[document.getElementById("year1").selectedIndex].value.length < 1) {
    mssg += "Please select date <br />";
    flag = 0;
  }

  if (document.getElementById("lastname").value.length < 1) {
    mssg += "Last Name is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("firstname").value.length < 1) {
    mssg += "First Name is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("othernames").value.length < 1) {
    mssg += "Other Names is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("residentialaddress").value.length < 1) {
    mssg += "Residential Address is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("postaladdress").value.length < 1) {
    mssg += "Postal Address is Invalid <br />";
    flag = 0;
  }

  var semail = /^[\w]+(\.[\w]+)*@([\w]+\.)+[a-z]{2,7}$/i;
  if (document.getElementById("email").value.length < 1 || !semail.test(document.getElementById("email").value)) {
    //mssg += 'Email is Invalid <br />';
    //flag =0;
  }
  if (document.getElementById("htelephone").value.length < 1) {
    mssg += "Home Phone is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("wtelephone").value.length < 1) {
    mssg += "Work Phone is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("mtelephone").value.length < 1) {
    mssg += "Mobile Phone is Invalid <br />";
    flag = 0;
  }

  if (document.getElementById("occupation").value.length < 1) {
    mssg += "occupation is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("gender").options[document.getElementById("gender").selectedIndex].value.length < 1) {
    mssg += "Please select gender <br />";
    flag = 0;
  }

  if (document.getElementById("nationality").value.length < 1) {
    mssg += "nationality is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("ownertenant").value.length < 1) {
    mssg += "Owner-Tenant info is Invalid <br />";
    flag = 0;
  }

  if (flag == 0) {
    toastr.error(mssg);
    return false;
  } else {
    return true;
  }
}

function getDirectorParams() {
  var paramstr = new FormData();

  paramstr.append("idnumber", document.getElementById("idnumber").value);
  paramstr.append("registrationnumber", document.getElementById("registrationnumber").value);
  paramstr.append("nametitle", document.getElementById("nametitle").value);
  paramstr.append("sharesalloted", document.getElementById("sharesalloted").value);
  paramstr.append("idtype", document.getElementById("idtype").options[document.getElementById("idtype").selectedIndex].value);
  paramstr.append("day", document.getElementById("day").options[document.getElementById("day").selectedIndex].value);
  paramstr.append("month", document.getElementById("month").options[document.getElementById("month").selectedIndex].value);
  paramstr.append("year", document.getElementById("year").options[document.getElementById("year").selectedIndex].value);
  paramstr.append("day1", document.getElementById("day1").options[document.getElementById("day1").selectedIndex].value);
  paramstr.append("month1", document.getElementById("month1").options[document.getElementById("month1").selectedIndex].value);
  paramstr.append("year1", document.getElementById("year1").options[document.getElementById("year1").selectedIndex].value);

  paramstr.append("lastname", document.getElementById("lastname").value);
  paramstr.append("firstname", document.getElementById("firstname").value);
  paramstr.append("othernames", document.getElementById("othernames").value);

  paramstr.append("residentialaddress", document.getElementById("residentialaddress").value);
  paramstr.append("postaladdress", document.getElementById("postaladdress").value);
  paramstr.append("email", document.getElementById("email").value);
  paramstr.append("htelephone", document.getElementById("htelephone").value);
  paramstr.append("wtelephone", document.getElementById("wtelephone").value);
  paramstr.append("mtelephone", document.getElementById("mtelephone").value);
  paramstr.append("occupation", document.getElementById("occupation").value);
  paramstr.append("gender", document.getElementById("gender").options[document.getElementById("gender").selectedIndex].value);

  paramstr.append("nationality", document.getElementById("nationality").value);
  paramstr.append("ownertenant", document.getElementById("ownertenant").value);
  paramstr.append("maritalstatus", document.getElementById("maritalstatus").value);

  return paramstr;
}

function getLoanPaymentParams() {
  var paramstr = new FormData();

  paramstr.append("reference", document.getElementById("reference").value);
  paramstr.append("tnumber", document.getElementById("tnumber").value);
  paramstr.append("accountnumber", document.getElementById("accountnumber").value);
  paramstr.append("accountname", document.getElementById("accountname").value);
  paramstr.append("customeraccountnumber", document.getElementById("customeraccountnumber").value);
  paramstr.append("customeraccountname", document.getElementById("customeraccountname").value);
  paramstr.append("description", document.getElementById("description").value);
  paramstr.append("credit", document.getElementById("credit").value);
  paramstr.append("debit", document.getElementById("debit").value);
  paramstr.append("day1", document.getElementById("day1").options[document.getElementById("day1").selectedIndex].value);
  paramstr.append("month1", document.getElementById("month1").options[document.getElementById("month1").selectedIndex].value);
  paramstr.append("year1", document.getElementById("year1").options[document.getElementById("year1").selectedIndex].value);
  return paramstr;
}

function getLoanInterestParams() {
  var paramstr = new FormData();

  paramstr.append("credit", document.getElementById("credit").options[document.getElementById("credit").selectedIndex].value);
  paramstr.append("day", document.getElementById("day").options[document.getElementById("day").selectedIndex].value);
  paramstr.append("month", document.getElementById("month").options[document.getElementById("month").selectedIndex].value);
  paramstr.append("year", document.getElementById("year").options[document.getElementById("year").selectedIndex].value);
  return paramstr;
}

function getGuarantorParams() {
  var paramstr = new FormData();

  paramstr.append("idnumber", document.getElementById("idnumber").value);
  paramstr.append("customeridnumber", document.getElementById("customeridnumber").value);
  paramstr.append("nametitle", document.getElementById("nametitle").value);
  paramstr.append("idtype", document.getElementById("idtype").options[document.getElementById("idtype").selectedIndex].value);
  paramstr.append("day", document.getElementById("day").options[document.getElementById("day").selectedIndex].value);
  paramstr.append("month", document.getElementById("month").options[document.getElementById("month").selectedIndex].value);
  paramstr.append("year", document.getElementById("year").options[document.getElementById("year").selectedIndex].value);

  paramstr.append("lastname", document.getElementById("lastname").value);
  paramstr.append("firstname", document.getElementById("firstname").value);
  paramstr.append("othernames", document.getElementById("othernames").value);

  paramstr.append("residentialaddress", document.getElementById("residentialaddress").value);
  paramstr.append("postaladdress", document.getElementById("postaladdress").value);
  paramstr.append("employeraddress", document.getElementById("employeraddress").value);
  paramstr.append("email", document.getElementById("email").value);
  paramstr.append("htelephone", document.getElementById("htelephone").value);
  paramstr.append("wtelephone", document.getElementById("wtelephone").value);
  paramstr.append("mtelephone", document.getElementById("mtelephone").value);
  paramstr.append("occupation", document.getElementById("occupation").value);
  paramstr.append("gender", document.getElementById("gender").options[document.getElementById("gender").selectedIndex].value);

  paramstr.append("nationality", document.getElementById("nationality").value);
  paramstr.append("employer", document.getElementById("employer").value);
  paramstr.append("ownertenant", document.getElementById("ownertenant").value);
  paramstr.append("maritalstatus", document.getElementById("maritalstatus").value);

  try {
    paramstr.append("photofilename", document.getElementById("userphotoname").files[0].name);
    paramstr.append("userphotoname", document.getElementById("userphotoname").files[0]);
    paramstr.append("photofilename2", document.getElementById("userphotoname2").files[0].name);
    paramstr.append("userphotoname2", document.getElementById("userphotoname2").files[0]);

    paramstr.append("status", document.getElementById("userphotoname").files[0].size);
  } catch (ex) {
    paramstr.append("photofilename", "-");
    paramstr.append("userphotoname", "-");
    paramstr.append("photofilename2", "-");
    paramstr.append("userphotoname2", "-");

    paramstr.append("status", "-");
  }

  return paramstr;
}
/**********Add Loans*********************************************************************************************/

openLoanPayments = function (e) {
  var innerstr = "";

  var params = "menuitem=loanpayments";
  var request = getAjaxObject();
  showLoader();
  request.open("POST", "loanpayments.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
      if (request.responseText != null) {
        maindiv.innerHTML = request.responseText;

        document.getElementById("reference").onchange = function (event) {
          var accountnumber = document.getElementById("accountnumber");
          var accountname = document.getElementById("accountname");
          var laccountname = document.getElementById("laccountname");

          if (document.getElementById("reference").value.length < 1) return;
          var inparams = "reference=" + document.getElementById("reference").value + "&curdate=" + returnCurrentDate();
          var inrequest = getAjaxObject();
          showLoader();
          inrequest.open("POST", "scripts/retrieveloaninfo.php", true);

          inrequest.onreadystatechange = function () {
            if (inrequest.readyState == 4) {
              if (inrequest.status == 200) {
                hideLoader();
                var userdata = inrequest.responseXML;
                document.getElementById("accountnumber").value = userdata.getElementsByTagName("accountnumber")[0].firstChild.nodeValue;
                document.getElementById("accountname").value = userdata.getElementsByTagName("accountname")[0].firstChild.nodeValue;
                document.getElementById("loanamount").value = userdata.getElementsByTagName("amount")[0].firstChild.nodeValue;
                document.getElementById("interestrate").value = userdata.getElementsByTagName("interestrate")[0].firstChild.nodeValue;

                var strday = userdata.getElementsByTagName("day")[0].firstChild.nodeValue;
                var strmonth = userdata.getElementsByTagName("month")[0].firstChild.nodeValue;

                if (strmonth.charAt(0) == "0") {
                  strmonth = strmonth.charAt(1);
                }
                if (strday.charAt(0) == "0") {
                  strday = strday.charAt(1);
                }

                document.getElementById("day").value = strday; //userdata.getElementsByTagName('day')[0].firstChild.nodeValue;
                document.getElementById("month").value = strmonth; //userdata.getElementsByTagName('month')[0].firstChild.nodeValue;
                document.getElementById("year").value = userdata.getElementsByTagName("year")[0].firstChild.nodeValue;

                strday = userdata.getElementsByTagName("daym")[0].firstChild.nodeValue;
                strmonth = userdata.getElementsByTagName("monthm")[0].firstChild.nodeValue;

                if (strmonth.charAt(0) == "0") {
                  strmonth = strmonth.charAt(1);
                }
                if (strday.charAt(0) == "0") {
                  strday = strday.charAt(1);
                }

                document.getElementById("daym").value = strday; //userdata.getElementsByTagName('daym')[0].firstChild.nodeValue;
                document.getElementById("monthm").value = strmonth; //userdata.getElementsByTagName('monthm')[0].firstChild.nodeValue;
                document.getElementById("yearm").value = userdata.getElementsByTagName("yearm")[0].firstChild.nodeValue;

                document.getElementById("balance").value = userdata.getElementsByTagName("balance")[0].firstChild.nodeValue;
                laccountname.value = userdata.getElementsByTagName("accountname")[0].firstChild.nodeValue;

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

        document.getElementById("customeraccountnumber").onchange = function (event) {
          var accountnumber = document.getElementById("customeraccountnumber");
          var accountname = document.getElementById("customeraccountname");
          var haccountname = document.getElementById("haccountname");

          if (document.getElementById("customeraccountnumber").value.length < 1) return;
          var inparams = "accountnumber=" + document.getElementById("customeraccountnumber").value + "&curdate=" + returnCurrentDate();
          var inrequest = getAjaxObject();
          showLoader();
          inrequest.open("POST", "scripts/retrieveaccountinfo.php", true);

          inrequest.onreadystatechange = function () {
            if (inrequest.readyState == 4) {
              if (inrequest.status == 200) {
                hideLoader();
                var userdata = inrequest.responseXML;
                document.getElementById("customeraccountname").value = userdata.getElementsByTagName("accountname")[0].firstChild.nodeValue;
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
        saveaccount.addEventListener("click", saveLoanPayments, false);

        //var retrtransactgl = document.getElementById('retrievebutton');
        //retrtransactgl.addEventListener('click',retrieveTransactGL,false);
      }
    } else {
      hideLoader();
      sf = "<b>Error getting data</b>";
    }
    e.preventDefault();
    e.stopPropagation();
  };

  request.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
  request.setRequestHeader("Content-length", params.length);
  request.setRequestHeader("Connection", "close");
  request.send(encodeURI(params));
};

saveLoanPayments = function (e) {
  var innerstr = "";

  if (!validateLoanPayments()) {
    return;
  }
  var request = getAjaxObject();

  showLoader();
  request.open("POST", "scripts/loanpaymentscript.php", true);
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
      //   sf = "<b>Error getting data</b>";
    }

    e.stopPropagation();
  };
  request.setRequestHeader("Connection", "close");
  request.send(getLoanPaymentParams());
};

openLoanInterest = function (e) {
  var innerstr = "";

  var params = "menuitem=loaninterest";
  var request = getAjaxObject();
  showLoader();
  request.open("POST", "loaninterest.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
      if (request.responseText != null) {
        maindiv.innerHTML = request.responseText;

        var saveaccount = document.getElementById("savebutton");
        saveaccount.addEventListener("click", saveLoanInterest, false);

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

saveLoanInterest = function (e) {
  if (!validateLoanInterest()) {
    return;
  }

  var request = getAjaxObject();

  showLoader();
  request.open("POST", "scripts/loaninterestscript.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
      var respstr = request.responseText;
      if (respstr.length > 0) {
        document.getElementById("totalinterest").value = request.responseText;
        showResponse(request.responseText);
      } else {
        showResponse(request.responseText);
      }
    } else {
      hideLoader();
    }

    e.stopPropagation();
  };
  request.setRequestHeader("Connection", "close");
  request.send(getLoanInterestParams());
};

async function openLoanReport() {
  // document.getElementById("sysmainpanel").innerHTML = await httpRequest("loanreport.php");
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("viewallnewloans.php");
  addTableUtils("loans", 10);
  // $("#resulttable").DataTable({ pageLength: 100 });

  // var saveaccount = document.getElementById("savebutton");
  // saveaccount.addEventListener("click", saveLoanReport, false);

  // var printdoc = document.getElementById("printbutton");
  // printdoc.addEventListener("click", printResult, false);

  // var exportdoc = document.getElementById("exportbutton");
  // exportdoc.addEventListener("click", (e) => {
  //   e.preventDefault();
  //   exportExcel("#resulttable", `loanreport_${new Date().toLocaleString().split(",")[0].replace(/["/"]/g, "_")}`);
  // });
};

async function saveLoanReport() {
  var submaindiv = document.getElementById("resultdiv");
  const params = new FormData();
  params.append("officer", document.getElementById("officer").options[document.getElementById("officer").selectedIndex].value);
  params.append("loantype", document.getElementById("loantype").options[document.getElementById("loantype").selectedIndex].value);
  params.append("purpose", document.getElementById("purpose").options[document.getElementById("purpose").selectedIndex].value);
  params.append(
    
    "performancestatus",
    
    document.getElementById("performancestatus").options[document.getElementById("performancestatus").selectedIndex].value
  );
  params.append("filter", document.getElementById("filter").value);
  params.append("startdate", document.getElementById("startdate").value);
  params.append("enddate", document.getElementById("enddate").value);

  submaindiv.innerHTML = await httpRequest("scripts/loanreportscript.php", params);
};

openLoanTransactionReport = function (e) {
  var innerstr = "";

  var params = "menuitem=loantransactionreport";
  var request = getAjaxObject();
  showLoader();
  request.open("POST", "loantransactionreport.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
      if (request.responseText != null) {
        maindiv.innerHTML = request.responseText;

        var saveaccount = document.getElementById("savebutton");
        saveaccount.addEventListener("click", saveLoanTransactionReport, false);

        var printdoc = document.getElementById("printbutton");
        printdoc.addEventListener("click", printResult, false);

        var exportdoc = document.getElementById("exportbutton");
        exportdoc.addEventListener("click", (e) => {
          e.preventDefault();
          exportExcel("#resulttable", `LOAN_TRANSACTION_REPORT_${new Date().toLocaleString().split(",")[0].replace(/["/"]/g, "_")}`);
        });

        //var retraccommo = document.getElementById('retrievebutton');
        //retraccommo.addEventListener('click',retrieveAccommodation,false);

        //var deluser = document.getElementById('deleteuser');
        //deluser.addEventListener('click',removeUser,false);
      }
    } else {
      hideLoader();
      sf = "<b>Error getting data</b>";
    }

    e.stopPropagation();
  };

  request.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
  request.setRequestHeader("Content-length", params.length);
  request.setRequestHeader("Connection", "close");
  request.send(encodeURI(params));
};

saveLoanTransactionReport = function (e) {
  var submaindiv = document.getElementById("resultdiv");

  var params =
    "filter=" +
    document.getElementById("filter").value +
    "&day=" +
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
  request.open("POST", "scripts/loantransactionreportscript.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
      var respstr = request.responseText;

      submaindiv.style.visibility = "visible";
      submaindiv.innerHTML = request.responseText;
      printbutton.style.visibility = "visible";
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

openGuarantors = function (e) {
  showLoader();

  var innerstr = "";

  var params = "menuitem=guarantors";
  var request = getAjaxObject();

  request.open("POST", "guarantor.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
      if (request.responseText != null) {
        maindiv.innerHTML = request.responseText;

        document.getElementById("userphotoname").onchange = function (event) {
          //var selectedfile = document.getElementById('photofile');

          var selectedfile = event.target.files[0];
          //var selectedfile2 = event.target.files[1];
          document.getElementById("sysfootpanel").innerHTML = selectedfile.name;
          var reader = new FileReader();

          var imgtag = document.getElementById("userphoto");
          //var imgtag2 = document.getElementById('userphoto2');
          imgtag.title = selectedfile.name;
          //imgtag2.title = selectedfile2.name;

          reader.onload = function (event) {
            imgtag.src = event.target.result;
            //imgtag2.src = event.target.result[1];
          };
          reader.readAsDataURL(selectedfile);

          //reader.readAsDataURL(selectedfile2);
          //imgtag.src = selectedfile.readAsDataURL();
          //imgtag2.src = selectedfile2.readAsDataURL();
        };

        document.getElementById("userphotoname2").onchange = function (event) {
          //var selectedfile = document.getElementById('photofile');

          //var selectedfile = event.target.files[0];
          selectedfile2 = event.target.files[0];
          document.getElementById("sysfootpanel").innerHTML = selectedfile2.name;
          var reader = new FileReader();

          //var imgtag = document.getElementById('userphoto');
          var imgtag2 = document.getElementById("userphoto2");
          //imgtag.title = selectedfile.name;
          imgtag2.title = selectedfile2.name;

          reader.onload = function (event) {
            //imgtag.src = event.target.result;
            imgtag2.src = event.target.result;
          };
          reader.readAsDataURL(selectedfile2);

          //reader.readAsDataURL(selectedfile2);
          //imgtag.src = selectedfile.readAsDataURL();
          //imgtag2.src = selectedfile2.readAsDataURL();
        };

        var saveaccount = document.getElementById("savebutton");
        saveaccount.addEventListener("click", saveGuarantor, false);

        var retrguarantor = document.getElementById("retrievebutton");
        retrguarantor.addEventListener("click", retrieveGuarantor, false);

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

saveGuarantor = function (e) {
  if (!validateGuarantor()) {
    return;
  }
  var request = getAjaxObject();

  // try {
  //   if (request.upload && document.getElementById("userphotoname").files[0].type == "image/jpeg") {
  //     document.getElementById("sysfootpanel").innerHTML = "image type: " + document.getElementById("userphotoname").files[0].type;
  //   }
  // } catch (ex) {}

  showLoader();
  request.open("POST", "scripts/guarantorscript.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
      var respstr = request.responseText;
      if (respstr.substr(0, 9) == "Guarantor") {
        showResponse(request.responseText);
      } else {
        showResponse(request.responseText);
      }
    } else {
      hideLoader();
    }

    e.stopPropagation();
  };
  request.setRequestHeader("Connection", "close");
  request.send(getGuarantorParams());
};

retrieveGuarantor = function (e) {
  if (
    document.getElementById("idnumber").value.length < 1 ||
    document.getElementById("location").options[document.getElementById("location").selectedIndex].value.length < 1
  )
    return;

  var params =
    "idnumber=" +
    document.getElementById("idnumber").value +
    "&location=" +
    document.getElementById("location").options[document.getElementById("location").selectedIndex].value;
  var request = getAjaxObject();

  showLoader();
  request.open("POST", "scripts/retrieveguarantor.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4) {
      if (request.status == 200) {
        hideLoader();
        if (request.responseXML != null) {
          //maindiv.innerHTML = request.responseText;

          var userdata = request.responseXML;
          document.getElementById("idnumber").value = userdata.getElementsByTagName("idnumber")[0].firstChild.nodeValue;
          document.getElementById("idtype").value = userdata.getElementsByTagName("idtype")[0].firstChild.nodeValue;
          document.getElementById("nametitle").value = userdata.getElementsByTagName("nametitle")[0].firstChild.nodeValue;
          document.getElementById("maritalstatus").value = userdata.getElementsByTagName("maritalstatus")[0].firstChild.nodeValue;
          document.getElementById("day").value = userdata.getElementsByTagName("day")[0].firstChild.nodeValue;
          document.getElementById("month").value = userdata.getElementsByTagName("month")[0].firstChild.nodeValue;
          document.getElementById("year").value = userdata.getElementsByTagName("year")[0].firstChild.nodeValue;

          document.getElementById("lastname").value = userdata.getElementsByTagName("lastname")[0].firstChild.nodeValue;
          document.getElementById("firstname").value = userdata.getElementsByTagName("firstname")[0].firstChild.nodeValue;
          document.getElementById("othernames").value = userdata.getElementsByTagName("othernames")[0].firstChild.nodeValue;

          document.getElementById("residentialaddress").value = userdata.getElementsByTagName("residentialaddress")[0].firstChild.nodeValue;
          document.getElementById("postaladdress").value = userdata.getElementsByTagName("postaladdress")[0].firstChild.nodeValue;
          document.getElementById("employeraddress").value = userdata.getElementsByTagName("employeraddress")[0].firstChild.nodeValue;
          document.getElementById("email").value = userdata.getElementsByTagName("email")[0].firstChild.nodeValue;
          document.getElementById("htelephone").value = userdata.getElementsByTagName("htelephone")[0].firstChild.nodeValue;
          document.getElementById("wtelephone").value = userdata.getElementsByTagName("wtelephone")[0].firstChild.nodeValue;
          document.getElementById("mtelephone").value = userdata.getElementsByTagName("mtelephone")[0].firstChild.nodeValue;
          document.getElementById("occupation").value = userdata.getElementsByTagName("occupation")[0].firstChild.nodeValue;
          document.getElementById("gender").value = userdata.getElementsByTagName("gender")[0].firstChild.nodeValue;

          document.getElementById("nationality").value = userdata.getElementsByTagName("nationality")[0].firstChild.nodeValue;
          document.getElementById("employer").value = userdata.getElementsByTagName("employer")[0].firstChild.nodeValue;
          document.getElementById("ownertenant").value = userdata.getElementsByTagName("ownertenant")[0].firstChild.nodeValue;
          document.getElementById("customeridnumber").value = userdata.getElementsByTagName("customeridnumber")[0].firstChild.nodeValue;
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

openDirectors = function (e) {
  showLoader();

  var innerstr = "";

  var params = "menuitem=directors";
  var request = getAjaxObject();

  request.open("POST", "director.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
      if (request.responseText != null) {
        maindiv.innerHTML = request.responseText;

        var saveaccount = document.getElementById("savebutton");
        saveaccount.addEventListener("click", saveDirector, false);

        var retrdirector = document.getElementById("retrievebutton");
        retrdirector.addEventListener("click", retrieveDirector, false);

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

saveDirector = function (e) {
  if (!validateDirector()) {
    return;
  }
  var request = getAjaxObject();

  showLoader();
  request.open("POST", "scripts/directorscript.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
      var respstr = request.responseText;
      if (respstr.substr(0, 8) == "Director") {
        showResponse(request.responseText);
      }
    } else {
      hideLoader();
    }

    e.stopPropagation();
  };
  request.setRequestHeader("Connection", "close");
  request.send(getDirectorParams());
};

retrieveDirector = function (e) {
  if (
    document.getElementById("idnumber").value.length < 1 ||
    document.getElementById("location").options[document.getElementById("location").selectedIndex].value.length < 1
  )
    return;

  var params =
    "idnumber=" +
    document.getElementById("idnumber").value +
    "&location=" +
    document.getElementById("location").options[document.getElementById("location").selectedIndex].value;
  var request = getAjaxObject();

  showLoader();
  request.open("POST", "scripts/retrievedirector.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4) {
      if (request.status == 200) {
        hideLoader();
        if (request.responseXML != null) {
          var userdata = request.responseXML;
          document.getElementById("idnumber").value = userdata.getElementsByTagName("idnumber")[0].firstChild.nodeValue;
          document.getElementById("idtype").value = userdata.getElementsByTagName("idtype")[0].firstChild.nodeValue;
          document.getElementById("nametitle").value = userdata.getElementsByTagName("nametitle")[0].firstChild.nodeValue;
          document.getElementById("sharesalloted").value = userdata.getElementsByTagName("sharesalloted")[0].firstChild.nodeValue;
          document.getElementById("maritalstatus").value = userdata.getElementsByTagName("maritalstatus")[0].firstChild.nodeValue;
          document.getElementById("day").value = userdata.getElementsByTagName("day")[0].firstChild.nodeValue;
          document.getElementById("month").value = userdata.getElementsByTagName("month")[0].firstChild.nodeValue;
          document.getElementById("year").value = userdata.getElementsByTagName("year")[0].firstChild.nodeValue;
          document.getElementById("day1").value = userdata.getElementsByTagName("day1")[0].firstChild.nodeValue;
          document.getElementById("month1").value = userdata.getElementsByTagName("month1")[0].firstChild.nodeValue;
          document.getElementById("year1").value = userdata.getElementsByTagName("year1")[0].firstChild.nodeValue;

          document.getElementById("lastname").value = userdata.getElementsByTagName("lastname")[0].firstChild.nodeValue;
          document.getElementById("firstname").value = userdata.getElementsByTagName("firstname")[0].firstChild.nodeValue;
          document.getElementById("othernames").value = userdata.getElementsByTagName("othernames")[0].firstChild.nodeValue;

          document.getElementById("residentialaddress").value = userdata.getElementsByTagName("residentialaddress")[0].firstChild.nodeValue;
          document.getElementById("postaladdress").value = userdata.getElementsByTagName("postaladdress")[0].firstChild.nodeValue;
          document.getElementById("email").value = userdata.getElementsByTagName("email")[0].firstChild.nodeValue;
          document.getElementById("htelephone").value = userdata.getElementsByTagName("htelephone")[0].firstChild.nodeValue;
          document.getElementById("wtelephone").value = userdata.getElementsByTagName("wtelephone")[0].firstChild.nodeValue;
          document.getElementById("mtelephone").value = userdata.getElementsByTagName("mtelephone")[0].firstChild.nodeValue;
          document.getElementById("occupation").value = userdata.getElementsByTagName("occupation")[0].firstChild.nodeValue;
          document.getElementById("gender").value = userdata.getElementsByTagName("gender")[0].firstChild.nodeValue;

          document.getElementById("nationality").value = userdata.getElementsByTagName("nationality")[0].firstChild.nodeValue;
          document.getElementById("ownertenant").value = userdata.getElementsByTagName("ownertenant")[0].firstChild.nodeValue;
          document.getElementById("registrationnumber").value = userdata.getElementsByTagName("registrationnumber")[0].firstChild.nodeValue;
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

function getLoanParams() {
  const approvelater = document.querySelector("#approvelater");
  const approvetransaction = document.getElementById("approvetransaction");
  const cnumber = document.getElementById("customeraccountnumber");  
  const principle = document.getElementById("amount");
  const installmentamount = document.getElementById("installmentamount");
  const customeraccountnumber = cnumber.value.trim() === "" ? "-" : cnumber.value;
  const approvaltype = approvelater.checked ? "LATER" : "NOW";
  const params = new FormData(document.getElementById("loanform"));
  params.append("authorized", approvaltype);
  params.append("interesttype", document.getElementById("interesttype").options[document.getElementById("interesttype").selectedIndex].value);
  params.append("interestperiod", document.getElementById("interestperiod").options[document.getElementById("interestperiod").selectedIndex].value);
  params.append("password", approvetransaction.value);
  params.append("customeraccountnumber", customeraccountnumber);
  params.append("amount", reverseCurrencyFormat(principle.value));
  params.append("installmentamount", reverseCurrencyFormat(installmentamount.value));
  return params;
}

function validateLoanParams() {
  const integerRegex = /^[0-9]+$/;
  const interestmethod = document.getElementById("interestmethod");
  const principle = document.getElementById("amount");
  const interesttype = document.getElementById("interesttype");
  const interestrate = document.getElementById("interestrate");
  const loanduration = document.getElementById("loanduration");
  const durationfactor = document.getElementById("durationfactor");
  const frequency = document.getElementById("frequency");
  const totalrepayments = document.getElementById("totalrepayments");
  const installmentamount = document.getElementById("installmentamount");
  const customerids = document.getElementById("customerids");
  const begindate = document.getElementById("begindate");
  const loanproduct = document.getElementById("loanproduct");
  const loanfeevalue = document.getElementById("loanfeepercent");
  const loanfeename = document.getElementById("loanfeename"); 
  const loanfeename2 = document.getElementById("loanfeename2");
  const loanfeevalue2 = document.getElementById("loanfeepercent2");
  const loanfeename3 = document.getElementById("loanfeename3");
  const loanfeevalue3 = document.getElementById("loanfeepercent3");
  const loanfeename4 = document.getElementById("loanfeename4");
  const loanfeevalue4 = document.getElementById("loanfeepercent4");
  const loanfeename5 = document.getElementById("loanfeename5");
  const loanfeevalue5 = document.getElementById("loanfeepercent5");
  const loanfeename6 = document.getElementById("loanfeename6");
  const loanfeevalue6 = document.getElementById("loanfeepercent6");
  const glcashaccount = document.getElementById("glcashaccount");
  const glloanaccount = document.getElementById("glloanaccount");
  const customeraccountnumber = document.getElementById("customeraccountnumber");
  const customeraccountname = document.getElementById("customeraccountname");
  const customeraccount = document.getElementById("customeraccount");

  let errors = 0;
  let mssg = "";
  reverseCurrencyFormat(principle.value).trim() === "" || isNaN(parseFloat(principle.value))
    ? (principle.classList.add("border-danger"), errors++, (mssg += "Loan principle is invalid<br/>"))
    : principle.classList.remove("border-danger");

  if (customeraccount.options[customeraccount.selectedIndex].value == "YES") {
    customeraccountnumber.value.trim() === "" || customeraccountname.value.trim() === "" || customeraccountname.value === "Does Not Exist"
      ? (customeraccountnumber.classList.add("border-danger"),
        errors++,
        (mssg += "Please enter a valid savings account number to connect to customers loan account<br/>"))
      : customeraccountnumber.classList.remove("border-danger");
  }

  customeraccountname.value === "Does Not Exist"
    ? (customeraccountname.classList.add("border-danger"), errors++, (mssg += "Account Does not Match any record <br/>"))
    : customeraccountname.classList.remove("border-danger");

  if(interestmethod.value.trim() != "" && interestmethod.value.trim() != "No Interest") {
    interesttype.value.trim() === ""
      ? (interesttype.classList.add("border-danger"), errors++, (mssg += "Loan interest type is invalid<br/>"))
      : interesttype.classList.remove("border-danger");
  
    interestrate.value.trim() === ""
    ? (interestrate.classList.add("border-danger"), errors++, (mssg += "Loan interestrate is invalid<br/>"))
    : interestrate.classList.remove("border-danger");
  }

  interestmethod.value.trim() === ""
  ? (interestmethod.classList.add("border-danger"), errors++, (mssg += "Loan interestmethod is invalid<br/>"))
  : interestmethod.classList.remove("border-danger");

  begindate.value.trim() === "" ? (begindate.classList.add("border-danger"), errors++, (mssg += "Loan begindate is invalid<br/>")) : begindate.classList.remove("border-danger");

  customerids.value.trim() === ""
    ? (customerids.classList.add("border-danger"), errors++, (mssg += "Borrower is empty<br/>"))
    : customerids.classList.remove("border-danger");

  loanproduct.options[loanproduct.selectedIndex].value.trim() === ""
    ? (loanproduct.classList.add("border-danger"), errors++, (mssg += "A Loan product is not selected<br/>"))
    : loanproduct.classList.remove("border-danger");


  frequency.value.trim() === ""
    ? (frequency.classList.add("border-danger"), errors++, (mssg += "Loan frequency is invalid<br/>"))
    : frequency.classList.remove("border-danger");

  loanduration.value.trim() === "" || loanduration.value == "NaN"
    ? (loanduration.classList.add("border-danger"), errors++, (mssg += "Loan loanduration is invalid<br/>"))
    : loanduration.classList.remove("border-danger");

  if (loanfeename.options[loanfeename.selectedIndex].value !== "") {
    loanfeevalue.value.trim() === "" || loanfeevalue.value == "NaN"
      ? (loanfeevalue.classList.add("border-danger"), errors++, (mssg += "Loan fee value is invalid<br/>"))
      : loanfeevalue.classList.remove("border-danger");
  } else {
    loanfeevalue.classList.remove("border-danger");
  }

  if (loanfeename2.options[loanfeename2.selectedIndex].value !== "") {
    loanfeevalue2.value.trim() === "" || loanfeevalue2.value == "NaN"
      ? (loanfeevalue2.classList.add("border-danger"), errors++, (mssg += "Loan fee 2 value is invalid<br/>"))
      : loanfeevalue2.classList.remove("border-danger");
  } else {
    loanfeevalue2.classList.remove("border-danger");
  }

  if (loanfeename3.options[loanfeename3.selectedIndex].value !== "") {
    loanfeevalue3.value.trim() === "" || loanfeevalue3.value == "NaN"
      ? (loanfeevalue3.classList.add("border-danger"), errors++, (mssg += "Loan fee 3 value is invalid<br/>"))
      : loanfeevalue3.classList.remove("border-danger");
  } else {
    loanfeevalue3.classList.remove("border-danger");
  }

  if (loanfeename4.options[loanfeename4.selectedIndex].value !== "") {
    loanfeevalue4.value.trim() === "" || loanfeevalue4.value == "NaN"
      ? (loanfeevalue4.classList.add("border-danger"), errors++, (mssg += "Loan fee 4 value is invalid<br/>"))
      : loanfeevalue4.classList.remove("border-danger");
  } else {
    loanfeevalue4.classList.remove("border-danger");
  }

  if (loanfeename5.options[loanfeename5.selectedIndex].value !== "") {
    loanfeevalue5.value.trim() === "" || loanfeevalue5.value == "NaN"
      ? (loanfeevalue5.classList.add("border-danger"), errors++, (mssg += "Loan fee 5 value is invalid<br/>"))
      : loanfeevalue5.classList.remove("border-danger");
  } else {
    loanfeevalue5.classList.remove("border-danger");
  }

  if (loanfeename6.options[loanfeename6.selectedIndex].value !== "") {
    loanfeevalue6.value.trim() === "" || loanfeevalue6.value == "NaN"
      ? (loanfeevalue6.classList.add("border-danger"), errors++, (mssg += "Loan fee 6 value is invalid<br/>"))
      : loanfeevalue6.classList.remove("border-danger");
  } else {
    loanfeevalue6.classList.remove("border-danger");
  }

  durationfactor.value.trim() === ""
    ? (durationfactor.classList.add("border-danger"), errors++, (mssg += "Loan durationfactor is invalid<br/>"))
    : durationfactor.classList.remove("border-danger");

  installmentamount.value === "" || installmentamount.value == 0
    ? (installmentamount.classList.add("border-danger"), errors++, (mssg += "Loan installment amount is invalid<br/>"))
    : installmentamount.classList.remove("border-danger");

  totalrepayments.value === "" || totalrepayments.value == 0
    ? (totalrepayments.classList.add("border-danger"), errors++, (mssg += "Number of repayments is invalid<br/>"))
    : totalrepayments.classList.remove("border-danger");

  glcashaccount.options[glcashaccount.selectedIndex].value.trim() === ""
    ? (glcashaccount.classList.add("border-danger"), errors++, (mssg += "Loan glcashaccount is not selected<br/>"))
    : glcashaccount.classList.remove("border-danger");

  glloanaccount.options[glloanaccount.selectedIndex].value.trim() === ""
    ? (glloanaccount.classList.add("border-danger"), errors++, (mssg += "Loan glloanaccount is not selected<br/>"))
    : glloanaccount.classList.remove("border-danger");

  if (errors > 0) {
    toastr.error(mssg);
    return false;
  } else {
    return true;
  }
}

async function openLoan() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("nloans.php");

  formatCurrencyInput(["#amount"]);

  var saveaccount = document.getElementById("savebutton");
  //   var retrloan = document.getElementById("retrieveuser");
  const interestmethod = document.getElementById("interestmethod");
  const principle = document.getElementById("amount");
  const begindate = document.getElementById("begindate");
  const interesttype = document.getElementById("interesttype");
  const interestrate = document.getElementById("interestrate");
  const interestperiod = document.getElementById("interestperiod");
  const loanduration = document.getElementById("loanduration");
  const durationfactor = document.getElementById("durationfactor");
  const frequency = document.getElementById("frequency");
  const totalrepayments = document.getElementById("totalrepayments");
  const installmentamount = document.getElementById("installmentamount");
  const approvelater = document.querySelector("#approvelater");
  const approvetransaction = document.getElementById("approvetransaction");
  const calculatebtn = document.getElementById("calculatebtn");
  const loanfeename = document.getElementById("loanfeename");
  const loanfeepercent = document.getElementById("loanfeepercent");
  const loanfeename2 = document.getElementById("loanfeename2");
  const loanfeepercent2 = document.getElementById("loanfeepercent2");
  const loanfeename3 = document.getElementById("loanfeename3");
  const loanfeepercent3 = document.getElementById("loanfeepercent3");
  const loanfeename4 = document.getElementById("loanfeename4");
  const loanfeepercent4 = document.getElementById("loanfeepercent4");

  const loanfeename5 = document.getElementById("loanfeename5");
  const loanfeepercent5 = document.getElementById("loanfeepercent5");
  const loanfeename6 = document.getElementById("loanfeename6");
  const loanfeepercent6 = document.getElementById("loanfeepercent6");
  const connnectaccountcontainer = document.getElementById("connnectaccountcontainer");
  const customeraccountnumber = document.getElementById("customeraccountnumber");
  const customeraccountname = document.getElementById("customeraccountname");
  const customeraccount = document.getElementById("customeraccount");

  customeraccount.addEventListener("change", (e) => {
    if (e.target.value === "YES") {
      connnectaccountcontainer.classList.remove("hide");
    } else {
      connnectaccountcontainer.classList.add("hide");
      customeraccountname.value = "";
      customeraccountnumber.value = "";
    }
  });

  customeraccountnumber.addEventListener("change", async (e) => {
    const today = new Date();
    const params = new FormData();
    params.append("accountnumber", e.target.value);
    params.append("curdate", `${today.getFullYear()}-${today.getMonth()}-${today.getDay()}`);

    const result = await httpRequest("scripts/retrieveaccountinfo.php", params);
    var userdata = $.parseXML(result);
    customeraccountname.value = userdata.getElementsByTagName("accountname")[0].firstChild.nodeValue;
  });

  interestperiod.addEventListener("change", (e) => {
    $(`#frequency option[value='${e.target.value}']`).prop("selected", true);
  });

  frequency.addEventListener("change", (e) => {
    $(`#interestperiod option[value='${e.target.value}']`).prop("selected", true);
  });

  approvelater.addEventListener("change", (e) => {
    if (e.target.checked) {
      document.getElementById("savebutton").disabled = false;
      approvetransaction.disabled = true;
    } else {
      document.getElementById("savebutton").disabled = true;
      approvetransaction.disabled = false;
    }
  });

  loanfeename.addEventListener("change", (e) => {
    if (e.target.options[e.target.selectedIndex].value == "") {
      loanfeepercent.placeholder = "Loan fee";
      loanfeepercent.value = "";
    } else if (e.target.options[e.target.selectedIndex].innerHTML.split("|")[1].trim() == "FIXED") {
      loanfeepercent.placeholder = "Enter fee Amount";
      loanfeepercent.value = "";
    } else if (e.target.options[e.target.selectedIndex].innerHTML.split("|")[1].trim() == "PERCENTAGE") {
      loanfeepercent.value = "";
      loanfeepercent.placeholder = "Enter fee percent (%)";
    } else {
      loanfeepercent.value = "";
      loanfeepercent.placeholder = "Loan fee";
    }
  });

  loanfeepercent.addEventListener("change", (e) => {
    if (e.target.value.trim() === "") {
      e.target.value = "";
    } else {
      e.target.value = parseFloat(e.target.value) == NaN ? "" : parseFloat(e.target.value);
    }
  });

  loanfeename2.addEventListener("change", (e) => {
    if (e.target.options[e.target.selectedIndex].value == "") {
      loanfeepercent2.placeholder = "Loan fee";
      loanfeepercent2.value = "";
    } else if (e.target.options[e.target.selectedIndex].innerHTML.split("|")[1].trim() == "FIXED") {
      loanfeepercent2.placeholder = "Enter fee Amount";
      loanfeepercent2.value = "";
    } else if (e.target.options[e.target.selectedIndex].innerHTML.split("|")[1].trim() == "PERCENTAGE") {
      loanfeepercent2.value = "";
      loanfeepercent2.placeholder = "Enter fee percent (%)";
    } else {
      loanfeepercent2.value = "";
      loanfeepercent2.placeholder = "Loan fee";
    }
  });

  loanfeepercent2.addEventListener("change", (e) => {
    if (e.target.value.trim() === "") {
      e.target.value = "";
    } else {
      e.target.value = parseFloat(e.target.value) == NaN ? "" : parseFloat(e.target.value);
    }
  });

  loanfeename3.addEventListener("change", (e) => {
    if (e.target.options[e.target.selectedIndex].value == "") {
      loanfeepercent3.placeholder = "Loan fee";
      loanfeepercent3.value = "";
    } else if (e.target.options[e.target.selectedIndex].innerHTML.split("|")[1].trim() == "FIXED") {
      loanfeepercent3.placeholder = "Enter fee Amount";
      loanfeepercent3.value = "";
    } else if (e.target.options[e.target.selectedIndex].innerHTML.split("|")[1].trim() == "PERCENTAGE") {
      loanfeepercent3.value = "";
      loanfeepercent3.placeholder = "Enter fee percent (%)";
    } else {
      loanfeepercent3.value = "";
      loanfeepercent3.placeholder = "Loan fee";
    }
  });

  loanfeepercent3.addEventListener("change", (e) => {
    if (e.target.value.trim() === "") {
      e.target.value = "";
    } else {
      e.target.value = parseFloat(e.target.value) == NaN ? "" : parseFloat(e.target.value);
    }
  });

  loanfeename4.addEventListener("change", (e) => {
    if (e.target.options[e.target.selectedIndex].value == "") {
      loanfeepercent4.placeholder = "Loan fee";
      loanfeepercent4.value = "";
    } else if (e.target.options[e.target.selectedIndex].innerHTML.split("|")[1].trim() == "FIXED") {
      loanfeepercent4.placeholder = "Enter fee Amount";
      loanfeepercent4.value = "";
    } else if (e.target.options[e.target.selectedIndex].innerHTML.split("|")[1].trim() == "PERCENTAGE") {
      loanfeepercent4.value = "";
      loanfeepercent4.placeholder = "Enter fee percent (%)";
    } else {
      loanfeepercent4.value = "";
      loanfeepercent4.placeholder = "Loan fee";
    }
  });

  loanfeepercent4.addEventListener("change", (e) => {
    if (e.target.value.trim() === "") {
      e.target.value = "";
    } else {
      e.target.value = parseFloat(e.target.value) == NaN ? "" : parseFloat(e.target.value);
    }
  });

  loanfeename5.addEventListener("change", (e) => {
    if (e.target.options[e.target.selectedIndex].value == "") {
      loanfeepercent5.placeholder = "Loan fee";
      loanfeepercent5.value = "";
    } else if (e.target.options[e.target.selectedIndex].innerHTML.split("|")[1].trim() == "FIXED") {
      loanfeepercent5.placeholder = "Enter fee Amount";
      loanfeepercent5.value = "";
    } else if (e.target.options[e.target.selectedIndex].innerHTML.split("|")[1].trim() == "PERCENTAGE") {
      loanfeepercent5.value = "";
      loanfeepercent5.placeholder = "Enter fee percent (%)";
    } else {
      loanfeepercent5.value = "";
      loanfeepercent5.placeholder = "Loan fee";
    }
  });

  loanfeepercent5.addEventListener("change", (e) => {
    if (e.target.value.trim() === "") {
      e.target.value = "";
    } else {
      e.target.value = parseFloat(e.target.value) == NaN ? "" : parseFloat(e.target.value);
    }
  });

  loanfeename6.addEventListener("change", (e) => {
    if (e.target.options[e.target.selectedIndex].value == "") {
      loanfeepercent6.placeholder = "Loan fee";
      loanfeepercent6.value = "";
    } else if (e.target.options[e.target.selectedIndex].innerHTML.split("|")[1].trim() == "FIXED") {
      loanfeepercent6.placeholder = "Enter fee Amount";
      loanfeepercent6.value = "";
    } else if (e.target.options[e.target.selectedIndex].innerHTML.split("|")[1].trim() == "PERCENTAGE") {
      loanfeepercent6.value = "";
      loanfeepercent6.placeholder = "Enter fee percent (%)";
    } else {
      loanfeepercent6.value = "";
      loanfeepercent6.placeholder = "Loan fee";
    }
  });

  loanfeepercent6.addEventListener("change", (e) => {
    if (e.target.value.trim() === "") {
      e.target.value = "";
    } else {
      e.target.value = parseFloat(e.target.value) == NaN ? "" : parseFloat(e.target.value);
    }
  });

  loanduration.addEventListener("change", (e) => {
    if (e.target.value.trim() === "") {
      e.target.value = "";
    } else {
      e.target.value = parseFloat(e.target.value) == NaN ? "" : parseFloat(e.target.value);
    }
  });

  approvetransaction.addEventListener("input", (e) => {
    if (e.target.value.toString().length >= 4) {
      document.getElementById("savebutton").disabled = false;
      if (approvelater.checked) {
        approvelater.checked = false;
      }
    } else {
      document.getElementById("savebutton").disabled = true;
    }
  });

  interestmethod.addEventListener("change", (e) => {
    if (e.target.value === "Flat Rate") {
      $(`#interesttype option[value='Percentage Based']`).prop("selected", true);
      $(`#interesttype option[value='One Off Amount']`).prop("disabled", true);

      interesttype.addEventListener("change", (e) => {
        if (e.target.value !== "Percentage Based") {
          interestrate.placeholder = "Enter Amount";
        } else {
          interestrate.placeholder = "Interest (%)";
        }
      });
    }

    if (e.target.value === "Interest Only") {
      $(`#interesttype option[value='Percentage Based']`).prop("selected", true);
      $(`#interesttype option[value='One Off Amount']`).prop("disabled", true);
      interesttype.disabled = true;
    }

    if (e.target.value === "No Interest") {
      $(`#interesttype option[value='']`).prop("selected", true);
      $(`#interesttype option[value='Percentage Based']`).prop("disabled", true);
      $(`#interesttype option[value='Fixed Amount Per Cycle']`).prop("disabled", true);
      $(`#interesttype option[value='One Off Amount']`).prop("disabled", true);

      interestrate.value = 0;
      interesttype.disabled = true;
    }

    if (e.target.value === "One Off Interest") {
      $(`#interesttype option[value='One Off Amount']`).prop("selected", true);
      $(`#interesttype option[value='One Off Amount']`).prop("disabled", false);
      $(`#interesttype option[value='Fixed Amount Per Cycle']`).prop("disabled", true);
      interesttype.disabled = true;
      interestrate.placeholder = "Enter Amount";
    } else {
      $(`#interesttype option[value='Fixed Amount Per Cycle']`).prop("disabled", false);
    }

    if (e.target.value === "Equal Installments (Reducing Balance)") {
      $(`#interesttype option[value='Percentage Based']`).prop("selected", true);
      $(`#interesttype option[value='One Off Amount']`).prop("disabled", true);
      interesttype.disabled = true;
      interestrate.placeholder = "Interest (%)";
    } else {
      interesttype.disabled = false;
    }
  });

  function validateCalculateLoanParams() {
    let errors = 0;
    let mssg = "";
    reverseCurrencyFormat(principle.value).trim() === ""
      ? (principle.classList.add("border-danger"), errors++, (mssg += "Loan principle is invalid<br/>"))
      : principle.classList.remove("border-danger");
      begindate.value.trim() === "" ? (begindate.classList.add("border-danger"), errors++, (mssg += "Loan begindate is invalid<br/>")) : begindate.classList.remove("border-danger");
    frequency.value.trim() === ""
      ? (frequency.classList.add("border-danger"), errors++, (mssg += "Loan frequency is invalid<br/>"))
      : frequency.classList.remove("border-danger");
    loanduration.value.trim() === ""
      ? (loanduration.classList.add("border-danger"), errors++, (mssg += "Loan loanduration is invalid<br/>"))
      : loanduration.classList.remove("border-danger");
    durationfactor.value.trim() === ""
      ? (durationfactor.classList.add("border-danger"), errors++, (mssg += "Loan durationfactor is invalid<br/>"))
      : durationfactor.classList.remove("border-danger");
    interestmethod.value.trim() === ""
      ? (interestmethod.classList.add("border-danger"), errors++, (mssg += "Loan interestmethod is invalid<br/>"))
      : interestmethod.classList.remove("border-danger");

      if(interestmethod.value.trim() != "" && interestmethod.value.trim() != "No Interest") {
        interesttype.value.trim() === ""
          ? (interesttype.classList.add("border-danger"), errors++, (mssg += "Loan interest type is invalid<br/>"))
          : interesttype.classList.remove("border-danger");
      
        interestrate.value.trim() === ""
        ? (interestrate.classList.add("border-danger"), errors++, (mssg += "Loan interestrate is invalid<br/>"))
        : interestrate.classList.remove("border-danger");
      }

    if (errors > 0) {
      toastr.error(mssg);
      return false;
    } else {
      return true;
    }
  }

  function getCalculateLoanParams() {
    const params = new FormData();
    params.append("principle", parseFloat(reverseCurrencyFormat(principle.value)));
    params.append("interestrate", parseFloat(interestrate.value));
    params.append("frequency", frequency.value);
    params.append("loanduration", parseFloat(loanduration.value));
    params.append("durationfactor", durationfactor.value);
    params.append("interestmethod", interestmethod.value);
    params.append("interesttype", interesttype.options[interesttype.selectedIndex].value);
    params.append("begindate", begindate.value);
    return params;
  }

  async function calculateLoans() {
    if (!validateCalculateLoanParams()) return;
    try {
      calculatebtn.innerHTML = `<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>&nbsp;&nbsp;Calculating...`;
      calculatebtn.disabled = true;
      const result = await httpJsonRequest("scripts/calculateloanscript.php", getCalculateLoanParams());
      calculatebtn.innerHTML = `Calculate`;
      calculatebtn.disabled = false;
      if (result.status) {
        if (result.type === "flatrate" || result.type === "One Off Interest" || result.type === "interestonly" || result.type === "No Interest") {
          installmentamount.value = numberFormat(result.data.installmentamount);
          totalrepayments.value = result.data.numberofpayments;
          showResponse(result.message);
        }
  
        if (result.type === "reducingbalance") {
          installmentamount.value = "N/A";
          totalrepayments.value = result.data.numberofpayments;
          showResponse(result.message);
        }
      } else {
        showResponse(result.message);
        installmentamount.value = 0;
        totalrepayments.value = 0;
      }
    } catch(error) {
      showResponse("Error, please check your inputs");
    } finally {
      calculatebtn.innerHTML = `Calculate`;
      calculatebtn.disabled = false;
    }

  }

  saveaccount.addEventListener("click", saveLoan, false);
  calculatebtn.addEventListener("click", (e) => {
    e.preventDefault();
    calculateLoans();
  });
}

async function saveLoan() {
  if (!validateLoanParams()) return;
  const result = await httpRequest("scripts/newloanscript.php", getLoanParams());
  
  if (result == "Invalid Supervisor Credentials") {
    showResponse(result);
  } else {
    document.getElementById("sysmainpanel").innerHTML = `
      <div class='d-flex justify-content-center mt-5'>
        <div class='bg-light shadow p-3' id="printcontainer">
            <div class='d-flex justify-content-center p-2'>
                <button onclick='openLoan()' class='btn btn-sm btn-success text-white m-1'>New&nbsp;Loan</button>
                <button onclick='window.print()' type='submit' id='printbtn' name='printbtn' class='btn btn-sm btn-primary m-1'>Print&nbsp;<i class='fa fa-print' ></i></button><br/>
            </div>
            ${result}
        </div>
    </div>`;
  }
}

retrieveLoan = function (e) {
  showLoader();
  var maindiv = document.getElementById("sysmainpanel");
  var innerstr = "";

  if (
    document.getElementById("accountnumber").value.length < 1 ||
    document.getElementById("location").options[document.getElementById("location").selectedIndex].value.length < 1
  )
    return;

  var params =
    "idnumber=" +
    document.getElementById("accountnumber").value +
    "&location=" +
    document.getElementById("location").options[document.getElementById("location").selectedIndex].value;
  var request = getAjaxObject();

  request.open("POST", "scripts/retrieveloan.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4) {
      if (request.status == 200) {
        hideLoader();
        if (request.responseXML != null) {
          //maindiv.innerHTML = request.responseText;

          var userdata = request.responseXML;
          //try{
          document.getElementById("accountnumber").value = userdata.getElementsByTagName("accountnumber")[0].firstChild.nodeValue;
          document.getElementById("accountname").value = userdata.getElementsByTagName("accountname")[0].firstChild.nodeValue;
          document.getElementById("customerids").value = userdata.getElementsByTagName("customerids")[0].firstChild.nodeValue;
          document.getElementById("amount").value = userdata.getElementsByTagName("amount")[0].firstChild.nodeValue;
          document.getElementById("item").value = userdata.getElementsByTagName("item")[0].firstChild.nodeValue;
          //   document.getElementById("loanownership").value = userdata.getElementsByTagName("loanownership")[0].firstChild.nodeValue;
          //   document.getElementById("participants").value = userdata.getElementsByTagName("participants")[0].firstChild.nodeValue;
          document.getElementById("loantype").value = userdata.getElementsByTagName("loantype")[0].firstChild.nodeValue;
          document.getElementById("loanduration").value = userdata.getElementsByTagName("loanduration")[0].firstChild.nodeValue;
          document.getElementById("instalmentamount").value = userdata.getElementsByTagName("instalmentamount")[0].firstChild.nodeValue;
          document.getElementById("frequency").value = userdata.getElementsByTagName("frequency")[0].firstChild.nodeValue;

          var strday = userdata.getElementsByTagName("day")[0].firstChild.nodeValue;
          var strmonth = userdata.getElementsByTagName("month")[0].firstChild.nodeValue;

          if (strmonth.charAt(0) == "0") {
            strmonth = strmonth.charAt(1);
          }
          if (strday.charAt(0) == "0") {
            strday = strday.charAt(1);
          }

          document.getElementById("day").value = strday; //userdata.getElementsByTagName('day')[0].firstChild.nodeValue;
          document.getElementById("month").value = strmonth; //userdata.getElementsByTagName('month')[0].firstChild.nodeValue;
          document.getElementById("year").value = userdata.getElementsByTagName("year")[0].firstChild.nodeValue;

          strday = userdata.getElementsByTagName("day1")[0].firstChild.nodeValue;
          strmonth = userdata.getElementsByTagName("month1")[0].firstChild.nodeValue;

          if (strmonth.charAt(0) == "0") {
            strmonth = strmonth.charAt(1);
          }
          if (strday.charAt(0) == "0") {
            strday = strday.charAt(1);
          }

          document.getElementById("day1").value = strday; //userdata.getElementsByTagName('daym')[0].firstChild.nodeValue;
          document.getElementById("month1").value = strmonth; //userdata.getElementsByTagName('monthm')[0].firstChild.nodeValue;
          document.getElementById("year1").value = userdata.getElementsByTagName("year1")[0].firstChild.nodeValue;

          //document.getElementById('day').value = userdata.getElementsByTagName('day')[0].firstChild.nodeValue;
          //document.getElementById('month').value = userdata.getElementsByTagName('month')[0].firstChild.nodeValue;
          //document.getElementById('year').value = userdata.getElementsByTagName('year')[0].firstChild.nodeValue;
          //document.getElementById('day1').value = userdata.getElementsByTagName('day1')[0].firstChild.nodeValue;
          //document.getElementById('month1').value = userdata.getElementsByTagName('month1')[0].firstChild.nodeValue;
          //document.getElementById('year1').value = userdata.getElementsByTagName('year1')[0].firstChild.nodeValue;

          document.getElementById("lcurrency").value = userdata.getElementsByTagName("lcurrency")[0].firstChild.nodeValue;
          document.getElementById("category").value = userdata.getElementsByTagName("category")[0].firstChild.nodeValue;
          document.getElementById("purpose").value = userdata.getElementsByTagName("purpose")[0].firstChild.nodeValue;
          document.getElementById("security").value = userdata.getElementsByTagName("security")[0].firstChild.nodeValue;
          document.getElementById("glaccount").value = userdata.getElementsByTagName("glaccount")[0].firstChild.nodeValue;
          document.getElementById("reference").value = userdata.getElementsByTagName("reference")[0].firstChild.nodeValue;
          document.getElementById("interestrate").value = userdata.getElementsByTagName("interestrate")[0].firstChild.nodeValue;
          document.getElementById("authorisation").value = userdata.getElementsByTagName("authorisation")[0].firstChild.nodeValue;
          document.getElementById("loanofficer").value = userdata.getElementsByTagName("loanofficer")[0].firstChild.nodeValue;
          document.getElementById("description").value = userdata.getElementsByTagName("description")[0].firstChild.nodeValue;

          document.getElementById("previousbranch").value = userdata.getElementsByTagName("previousbranch")[0].firstChild.nodeValue;
          document.getElementById("previousaccount").value = userdata.getElementsByTagName("previousaccount")[0].firstChild.nodeValue;
          document.getElementById("customeraccount").value = userdata.getElementsByTagName("customeraccount")[0].firstChild.nodeValue;

          //   showResponse("Error: " + ex);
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

async function openDueLoans(pageno = 1) {
  const param = new FormData();
  let listlimit = document.getElementById("listlimit");
  param.append("limit", listlimit ? listlimit.value : 20);
  param.append("pageno", pageno);
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("scripts/dueloanscript.php", param);
  addTableUtils("dueloans", 10);
}

async function openMissedRepayment(pageno = 1) {
  const param = new FormData();
  let listlimit = document.getElementById("listlimit");
  param.append("limit", listlimit ? listlimit.value : 20);
  param.append("pageno", pageno);
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("scripts/missedrepaymentsscript.php", param);
}

async function openLoanInArrears(pageno = 1) {
  const param = new FormData();
  let listlimit = document.getElementById("listlimit");
  param.append("limit", listlimit ? listlimit.value : 20);
  param.append("pageno", pageno);
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("scripts/loaninarrearsscript.php", param);
}

async function openPastMaturityDate(pageno = 1) {
  const param = new FormData();
  let listlimit = document.getElementById("listlimit");
  param.append("limit", listlimit ? listlimit.value : 20);
  param.append("pageno", pageno);
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("scripts/pastmaturityscript.php", param);
}

async function openNoRepayment() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("norepayment.php");
  const filterbtn = document.getElementById("filterbtn");
  const printbtn = document.getElementById("printbtn");

  filterbtn.addEventListener("click", async (e) => {
    e.preventDefault();
    document.getElementById("resultdiv").innerHTML = await httpRequest(
      "scripts/norepaymentsscript.php",
      new FormData(document.getElementById("norepaymentform"))
    );
  });

  printbtn.addEventListener("click", (e) => {
    e.preventDefault();
    printResult();
  });

  var exportdoc = document.getElementById("exportbutton");
  exportdoc.addEventListener("click", (e) => {
    e.preventDefault();
    exportExcel("#resulttable", `norepayments${new Date().toLocaleString().split(",")[0].replace(/["/"]/g, "")}`);
  });
}

async function openPrincipalOutstanding() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("scripts/principaloutstandingscript.php");
}

async function openOneMonthLateLoan(pageno = 1) {
  const param = new FormData();
  let listlimit = document.getElementById("listlimit");
  param.append("limit", listlimit ? listlimit.value : 20);
  param.append("pageno", pageno);
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("scripts/1monthlateloanscript.php", param);
}

async function openThreeMonthLateLoan(pageno = 1) {
  const param = new FormData();
  let listlimit = document.getElementById("listlimit");
  param.append("limit", listlimit ? listlimit.value : 20);
  param.append("pageno", pageno);
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("scripts/3monthlateloanscript.php", param);
}

async function openApproveLoans() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("scripts/approveloans.php");
  const approvebtns = document.querySelectorAll(".aprrovebtn");
  const declinebtns = document.querySelectorAll(".declinebtn");
  const confirmbtn = document.getElementById("confirm-loan-btn");
  const reference = document.getElementById("reference");
  const status = document.getElementById("status");

  approvebtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      setLoanApprovalResponseValues(e.target.getAttribute("data-ref"), "approve");
    });
  });

  declinebtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      setLoanApprovalResponseValues(e.target.getAttribute("data-ref"), "decline");
    });
  });

  confirmbtn.addEventListener("click", () => {
    loanApprovalResponse(reference.value, status.value);
  });
}

async function bulkLoanApprovalResponse(status) {
  showLoader();

  await document.querySelectorAll('.authorize').forEach(async element => {
    if (element.checked) {
      let reference = element.getAttribute('data-ref')
      
      const params = new FormData();
      params.append("reference", reference);
      params.append("status", status);
    
      let resp = await httpJsonRequest("scripts/approveloanscript.php", params);
      if (resp.status == true)
      toastr.success(`${reference}(${status}): ${resp.message}`);
      else
      toastr.error(`${reference}(${status}): ${resp.message}`);
    }
  });

  await hideLoader();
  await updateLNotifications();
  openApproveLoans();
}

async function selectAll()
{
  await document.querySelectorAll('.authorize').forEach(async element => {
    element.checked = !element.checked;
  });
}

async function updateLNotifications() {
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
                <small>Reference : ${result.customer[i].reference}</small><br/>
                <small>Amount : ${numberFormat(result.customer[i].debit)}</small><br/>
                <small class='text-truncate'>Description: ${result.customer[i].description}</small><br/>
                <small class='d-flex justify-content-center'>
                    <button class='btn btn-sm btn-primary m-1' onclick='openApproveTransactions()'>View</button>
                    <button class='btn btn-sm btn-success m-1'>Approve</button>
                    <button class='btn btn-sm btn-danger m-1'>Decline</button>
                </small></li>`;
    }
  }

  if(result.loan.length > 0) {
     
    // the loan description
    for(let i = 0; i < result.loan.length; i++) {
      // the loan transactions
      if (result.loan[i].transactions.length > 0) {
        for (let a = 0; a < result.loan[i].transactions.length; a++) {
          const transaction = result.loan[i].transactions[a];
          transactionlist += `
          <small>Description : ${transaction.description}</small><br/>
          <small>Amount : ${numberFormat(transaction.debit)}</small><br/>
          <hr class='my-0 py-0'>
          `;
        }
      }
      
      notificationlist += `
      <li class="list-group-item">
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
        <small>Description: ${result.loan[i].description}</small><br/>
        <small><b>Loan Charges / Fees</b></small><br>${transactionlist}
        <small class='d-flex justify-content-center'>
          <button class='btn btn-sm btn-primary m-1' onclick='openApproveLoans()'>View</button>
          <button class='btn btn-sm btn-success m-1 approvebtn' onclick="setApprovalResponseValues('${result.loan[i].reference}', 'approve', 'loans')">Approve</button>
          <button class='btn btn-sm btn-danger m-1 declinebtn' onclick="setApprovalResponseValues('${result.loan[i].reference}', 'decline', 'loans')">Decline</button>
        </small>
      </li>`;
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

function setLoanApprovalResponseValues(reference, status) {
  document.getElementById("reference").value = reference;
  document.getElementById("status").value = status;
  alertConfirm();
}

async function loanApprovalResponse(reference, status) {
  const params = new FormData();
  params.append("reference", reference);
  params.append("status", status);

  showLoader();
  try {
      const result = await httpJsonRequest("scripts/approveloanscript.php", params);
      if (result.status) {
        showResponse(result.message);
        openApproveLoans();
        updateLNotifications();
      } else {
        showResponse(result.message);
      }
    } catch  ({  message: error  }) {
      console.error(error);
    } finally {
      hideLoader();
    }
}

async function saveLoanFee() {
  const params = new FormData(document.getElementById("loanfeeform"));
  let msg = "";
  let errors = 0;
  if (document.getElementById("feename").value.trim() === "") {
    msg += "Loan fee name is empty<br/>";
    errors++;
  }

  if (document.getElementById("glaccount").options[document.getElementById("glaccount").selectedIndex].value.trim() === "") {
    msg +=  "please select an Income GL Account";
    errors++;
  }

  if  (errors > 0) {
    toastr.error(msg);
    return;
  }

  showLoader();
  const result = await httpJsonRequest("scripts/loanfeescript.php", params);
  hideLoader();
  if (result.status) {
    toastr.success(result.message);
    document.getElementById("feename").value = "";
    openLoanFee();
  } else {
    toastr.error(result.message);
  }
}

async function openLoanFee() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("loanfee.php");
  const savebtn = document.getElementById("savebtn");
  const resetbtn = document.getElementById("resetbtn");

  const exportdoc = document.getElementById("exportbutton");
  if (exportdoc)
    exportdoc.addEventListener("click", (e) => {
      e.preventDefault();
      exportExcel("#resulttable", `loanfees`);
    });

  savebtn.addEventListener("click", (e) => {
    e.preventDefault();
    saveLoanFee();
  });

  resetbtn.addEventListener("click", (e) => {
    e.preventDefault();
    document.getElementById("feename").value = "";
  });
}

function validateLoanTransaction() {
  let errors = 0;
  let mssg = "";
  const digitRegex = /^[0-9]+$/;
  const accountnumber = document.getElementById("accountnumber");
  const accountname = document.getElementById("accountname");

  if (!digitRegex.test(accountnumber.value)) {
    mssg += `Account number is not valid<br/>`;
    errors++;
    accountnumber.classList.add("border-danger");
  } else {
    accountnumber.classList.remove("border-danger");
  }

  if (accountname.value === "Does Not Exist") {
    mssg += `Account name does not match any record<br/>`;
    errors++;
    accountnumber.classList.add("border-danger");
  } else {
    accountnumber.classList.remove("border-danger");
  }

  if (errors > 0) {
    toastr.error(mssg);
    return false;
  } else {
    return true;
  }
}

async function openLoanTransaction() {
  // document.getElementById("sysmainpanel").innerHTML = await httpRequest("loantransactionreport.php");
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("viewloantransaction.php");
  const printbtn = document.getElementById("print-btn");
  const viewbtn = document.getElementById("viewbtn");
  const accountname = document.getElementById("accountname");
  const accountnumber = document.getElementById("accountnumber");

  accountnumber.addEventListener("change", async (e) => {
    const today = new Date();

    const params = new FormData();
    params.append("accountnumber", e.target.value);
    params.append("curdate", `${today.getFullYear()}-${today.getMonth()}-${today.getDay()}`);
    const result = await httpRequest("scripts/retrieveaccountinfo.php", params);
    var userdata = $.parseXML(result);
    accountname.value = userdata.getElementsByTagName("accountname")[0].firstChild.nodeValue;
  });

  printbtn.addEventListener("click", (e) => {
    e.preventDefault();
    printResult();
  });

  viewbtn.addEventListener("click", (e) => {
    e.preventDefault();
    viewOpenLoanTransaction();
  });

  var exportdoc = document.getElementById("export-button");
  exportdoc.addEventListener("click", (e) => {
    e.preventDefault();
    exportExcel("#resulttable", `loantransactionreport${accountnumber.value}`);
  });
}

async function viewOpenLoanTransaction() {
  if (!validateLoanTransaction()) return;
  document.getElementById("resultdiv").innerHTML = await httpRequest(
    "scripts/viewloantransactionsscript.php",
    new FormData(document.getElementById("loantransactionform"))
  );
}

async function openLoanClassification() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("loanclassification.php");

  var saveaccount = document.getElementById("savebutton");
  saveaccount.addEventListener("click", e => {
    e.preventDefault();
    displayClassificationReport();
  });

  var printdoc = document.getElementById("printbutton");
  printdoc.addEventListener("click", printResult, false);

  var exportdoc = document.getElementById("exportbutton");
  exportdoc.addEventListener("click", (e) => {
    e.preventDefault();
    exportExcel("#resulttable", document.getElementById("reporttype").value);
  });
}

async function displayClassificationReport() {
  const reporttype = document.getElementById("reporttype");
  const date = document.getElementById("date");
  let url = "";
  if(reporttype.value.trim() == "") {
    toastr.error("please select a report type");
    return;
  }

  const param = new FormData();
  param.append("date", date.value);

  if(reporttype.value == "LENDING MODEL") url = "loanlendingschedule.php";
  if(reporttype.value == "BREAKDOWN OF OTHER LOANS") url = "otherloansreport.php";
  if(reporttype.value == "SUMMARY OF LOAN CLASSIFICATTION") url = "loanclassificationsummary.php";
  if(reporttype.value == "SUMMARY OF NON PERFORMING LOANS") url = "nonperformingloansummary.php";
  if(reporttype.value == "SECTORIAL ANALYSIS OF LOANS AND ADVANCES") url = "sectorialloananalysis.php";


  document.getElementById("resultdiv").innerHTML = await httpRequest(`scripts/${url}`, param);
}

var addloan = document.getElementById("addloan");
if (addloan) addloan.addEventListener("click", openLoan, false);

var interests = document.getElementById("interests");
if (interests) interests.addEventListener("click", openLoanInterest, false);

var viewallloans = document.getElementById("viewallloans");
if (viewallloans) viewallloans.addEventListener("click", openLoanReport, false);

var guarantors = document.getElementById("guarantors");
if (guarantors) guarantors.addEventListener("click", openGuarantors, false);

var directors = document.getElementById("directors");
if (directors) directors.addEventListener("click", openDirectors, false);

var dueloans = document.getElementById("dueloans");
if (dueloans) dueloans.addEventListener("click", (e) => openDueLoans(1));

var missedrepayments = document.getElementById("missedrepayments");
if (missedrepayments) missedrepayments.addEventListener("click", (e) => openMissedRepayment(1));

var loansinarrears = document.getElementById("loansinarrears");
if (loansinarrears) loansinarrears.addEventListener("click", (e) => openLoanInArrears(1), false);

var pastmaturitydate = document.getElementById("pastmaturitydate");
if (pastmaturitydate) pastmaturitydate.addEventListener("click", (e) => openPastMaturityDate(1), false);

var norepayments = document.getElementById("norepayments");
if (norepayments) norepayments.addEventListener("click", openNoRepayment, false);

var principaloutstanding = document.getElementById("principaloutstanding");
if (principaloutstanding) principaloutstanding.addEventListener("click", openPrincipalOutstanding, false);

var onemonthlateloans = document.getElementById("onemonthlateloans");
if (onemonthlateloans) onemonthlateloans.addEventListener("click", (e) => openOneMonthLateLoan(1), false);

var threemonthslateloans = document.getElementById("threemonthslateloans");
if (threemonthslateloans) threemonthslateloans.addEventListener("click", (e) => openThreeMonthLateLoan(1), false);

var approveloans = document.getElementById("approveloans");
if (approveloans) approveloans.addEventListener("click", openApproveLoans, false);

var viewloantransactions = document.getElementById("viewloantransactions");
if (viewloantransactions) viewloantransactions.addEventListener("click", openLoanTransaction, false);

var loanfee = document.getElementById("loanfee");
if (loanfee) loanfee.addEventListener("click", openLoanFee, false);

const loanclassification = document.getElementById("loanclassification");
if(loanclassification) loanclassification.addEventListener("click", openLoanClassification, false);
