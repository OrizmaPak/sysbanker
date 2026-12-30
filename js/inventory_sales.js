function validateInventory() {
  var flag = 1;
  var mssg = "";
  // if (document.getElementById("itemid").value.length < 1) {
  //   mssg += "item id is Invalid <br />";
  //   flag = 0;
  // }

  if (document.getElementById("itemdescription").value.length < 1) {
    mssg += "item description is blank <br />";
    flag = 0;
  }
  if (document.getElementById("location").options[document.getElementById("location").selectedIndex].value.length < 1) {
    mssg += "Please select location <br />";
    flag = 0;
  }

  if (document.getElementById("unitcost").value.length < 1 || isNaN(parseFloat(document.getElementById("unitcost").value))) {
    mssg += "unit cost is blank<br />";
    flag = 0;
  }
  if (document.getElementById("unitprice").value.length < 1 || isNaN(parseFloat(document.getElementById("unitprice").value))) {
    mssg += "unit price is blank<br />";
    flag = 0;
  }

  if (document.getElementById("beginbalance").value.length < 1 || isNaN(parseFloat(document.getElementById("beginbalance").value))) {
    mssg += "begin balance is invalid <br />";
    flag = 0;
  }
  if (document.getElementById("entrydate").value.length < 1) {
    mssg += "Please select date <br />";
    flag = 0;
  }
  // if (document.getElementById("month").options[document.getElementById("month").selectedIndex].value.length < 1) {
  //   mssg += "Please select date <br />";
  //   flag = 0;
  // }
  // if (document.getElementById("year").options[document.getElementById("year").selectedIndex].value.length < 1) {
  //   mssg += "Please select date <br />";
  //   flag = 0;
  // }

  if (flag == 0) {
    toastr.error(mssg);
    return false;
  } else {
    return true;
  }
}

function validateSupplier() {
  var flag = 1;
  var mssg = "";
  // if (document.getElementById("supplierid").value.length < 1) {
  //   mssg += "supplier id is Invalid <br />";
  //   flag = 0;
  // }
  if (document.getElementById("companyname").value.length < 1) {
    mssg += "company name is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("contactperson").value.length < 1) {
    mssg += "contact person is Invalid <br />";
    flag = 0;
  }

  if (document.getElementById("address").value.length < 1) {
    mssg += "address is Invalid <br />";
    flag = 0;
  }

  if (document.getElementById("nationality").value.length < 1) {
    mssg += "nationality is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("state").value.length < 1) {
    mssg += "state is Invalid <br />";
    flag = 0;
  }

  if (document.getElementById("telephone").value.length < 1) {
    mssg += "telephone is Invalid <br />";
    flag = 0;
  }

  if (document.getElementById("suppliertype").value.length < 1) {
    mssg += "Type of supplier is Invalid <br />";
    flag = 0;
  }

  // var semail = /^[\w]+(\.[\w]+)*@([\w]+\.)+[a-z]{2,7}$/i;
  // if (document.getElementById("email").value.length < 1) {
  //   mssg += "Email is blank <br />";
  // } else {
  //   if (!semail.test(document.getElementById("email").value)) {
  //     mssg += "email is Invalid <br />";
  //     flag = 0;
  //   }
  // }

  if (flag == 0) {
    toastr.error(mssg);
    return false;
  } else {
    return true;
  }
}

function getInventoryParams() {
  var paramstr = new FormData();

  paramstr.append("itemid", document.getElementById("itemid").value);
  paramstr.append("itemdescription", document.getElementById("itemdescription").value);
  paramstr.append("unitcost", document.getElementById("unitcost").value);
  paramstr.append("unitprice", document.getElementById("unitprice").value);
  paramstr.append("beginbalance", document.getElementById("beginbalance").value);
  paramstr.append("entrydate", document.getElementById("entrydate").value);

  paramstr.append("location", document.getElementById("location").options[document.getElementById("location").selectedIndex].value);

  return paramstr;
}

function getSupplierParams() {
  var paramstr = new FormData();

  paramstr.append("supplierid", document.getElementById("supplierid").value);
  paramstr.append("companyname", document.getElementById("companyname").value);
  paramstr.append("contactperson", document.getElementById("contactperson").value);
  paramstr.append("suppliertype", document.getElementById("suppliertype").value);
  paramstr.append("telephone", document.getElementById("telephone").value);
  paramstr.append("email", document.getElementById("email").value);
  paramstr.append("address", document.getElementById("address").value);
  paramstr.append("nationality", document.getElementById("nationality").value);
  paramstr.append("state", document.getElementById("state").value);
  paramstr.append("city", document.getElementById("city").value);

  return paramstr;
}

openPurchaseInventory = function (e) {
  var params = "menuitem=receivedrugs";
  var request = getAjaxObject();

  showLoader();
  request.open("POST", "receivestock.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
      if (request.responseText != null) {
        maindiv.innerHTML = request.responseText;

        var saveprofile = document.getElementById("savebutton");
        saveprofile.addEventListener("click", savePurchaseInventory, false);

        //var retrprofile = document.getElementById('retrievebutton');
        //retrprofile.addEventListener('click',retrievePersonnelProfile,false);

        //var delprofile = document.getElementById('deletebutton');
        //delprofile.addEventListener('click',removePersonnelProfile,false);

        var resetf = document.getElementById("resetbutton");
        resetf.addEventListener("click", resetForm, false);

        attachEventsToItemsGridQty();
        attachEventsToItemsGridUnitCost();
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

openInventory = function (e) {
  var params = "menuitem=inventory";
  var request = getAjaxObject();

  showLoader();
  request.open("POST", "inventory.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
      if (request.responseText != null) {
        maindiv.innerHTML = request.responseText;

        var saveinventory = document.getElementById("savebutton");
        saveinventory.addEventListener("click", saveInventory, false);

        var retrinventory = document.getElementById("retrievebutton");
        retrinventory.addEventListener("click", retrieveInventory, false);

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

openSearchInventory = function (e) {
  var params = "menuitem=stockbalance";
  var request = getAjaxObject();

  showLoader();
  request.open("POST", "searchinventory.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
      if (request.responseText != null) {
        maindiv.innerHTML = request.responseText;

        var savebutton = document.getElementById("savebutton");
        savebutton.addEventListener("click", retrieveSearchInventory, false);

        // var printdoc = document.getElementById("printbutton");
        // printdoc.addEventListener("click", printResult, false);

        // const exportbtn = document.getElementById("exportbutton");
        // exportbtn.addEventListener("click", e => {
        //   e.preventDefault();
        //   exportExcel("#resulttable", `inventory`);
        // });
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

openMaintainSuppliers = function (e) {
  var params = "menuitem=suppliers";
  var request = getAjaxObject();

  showLoader();
  request.open("POST", "vendors.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
      if (request.responseText != null) {
        maindiv.innerHTML = request.responseText;

        var saves = document.getElementById("savebutton");
        saves.addEventListener("click", saveSuppliers, false);

        var retrs = document.getElementById("retrievebutton");
        retrs.addEventListener("click", retrieveSuppliers, false);

        //var delprofile = document.getElementById('deletebutton');
        //delprofile.addEventListener('click',removePersonnelProfile,false);

        var resetf = document.getElementById("resetbutton");
        resetf.addEventListener("click", resetForm, false);

        document.getElementById("supplierid").onchange = function (event) {
          //var staff = document.getElementById('accountnumber');
          var companyname = document.getElementById("companyname");
          var contactperson = document.getElementById("contactperson");
          //var othernames = document.getElementById('othernames');
          //var hstaffname = document.getElementById('hstaffname');

          if (document.getElementById("supplierid").value.length < 1) return;
          var inparams = "supplierid=" + document.getElementById("supplierid").value + "&curdate=" + returnCurrentDate();
          var inrequest = getAjaxObject();

          inrequest.open("POST", "scripts/retrievesupplier.php", true);

          inrequest.onreadystatechange = function () {
            if (inrequest.readyState == 4) {
              if (inrequest.status == 200) {
                var userdata = inrequest.responseXML;

                document.getElementById("companyname").value = userdata.getElementsByTagName("companyname")[0].firstChild.nodeValue;
                document.getElementById("contactperson").value = userdata.getElementsByTagName("contactperson")[0].firstChild.nodeValue;
                document.getElementById("address").value = userdata.getElementsByTagName("address")[0].firstChild.nodeValue;
                document.getElementById("nationality").value = userdata.getElementsByTagName("nationality")[0].firstChild.nodeValue;
                document.getElementById("state").value = userdata.getElementsByTagName("state")[0].firstChild.nodeValue;
                document.getElementById("telephone").value = userdata.getElementsByTagName("telephone")[0].firstChild.nodeValue;
                document.getElementById("suppliertype").value = userdata.getElementsByTagName("suppliertype")[0].firstChild.nodeValue;

                //hstaffname.value = userdata.getElementsByTagName('staffname')[0].firstChild.nodeValue;
                var ln = "";
                var ln = userdata.getElementsByTagName("companyname")[0].firstChild.nodeValue;
                if (ln.length > 0) {
                  //sf.innerHTML = 'There is an existing data for this supplier id. Saving this form will modify the existing record. <br />---<br />' + sf.innerHTML;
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

openSaleReport = function (e) {
  var params = "menuitem=loanreport";
  var request = getAjaxObject();

  showLoader();
  request.open("POST", "salereport.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();

      if (request.responseText != null) {
        maindiv.innerHTML = request.responseText;

        var saveaccount = document.getElementById("savebutton");
        saveaccount.addEventListener("click", saveSaleReport, false);

        // var printdoc = document.getElementById("printbutton");
        // printdoc.addEventListener("click", printResult, false);

        // const exportbtn = document.getElementById("exportbutton");
        // exportbtn.addEventListener("click", e => {
        //   e.preventDefault();
        //   exportExcel("#resulttable", `salesreport`);
        // });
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

openSaleTransactionReport = function (e) {
  var params = "menuitem=loantransactionreport";
  var request = getAjaxObject();

  showLoader();
  request.open("POST", "saletransactionreport.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
      if (request.responseText != null) {
        maindiv.innerHTML = request.responseText;

        var saveaccount = document.getElementById("savebutton");
        saveaccount.addEventListener("click", saveSaleTransactionReport, false);

        var printdoc = document.getElementById("printbutton");
        printdoc.addEventListener("click", printResult, false);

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

function validatePurchaseInventory() {
  var flag = 1;
  var mssg = "";
  if (document.getElementById("supplier").value.length < 1) {
    mssg += "supplier is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("reference").value.length < 1) {
    mssg += "Voucher No is Invalid <br />";
    flag = 0;
  }

  if (document.getElementById("department").value.length < 1) {
    mssg += "department is Invalid <br />";
    flag = 0;
  }

  if (document.getElementById("supplystatus").value.length < 1) {
    mssg += "supply status is invalid <br />";
    flag = 0;
  }

  if (document.getElementById("totalamount").value.length < 1) {
    mssg += "total amount is invalid <br />";
    flag = 0;
  }

  if (document.getElementById("tdetail").value.length < 1) {
    mssg += "other transaction detail is blank <br />";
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

  var idescr = document.getElementsByName("itemdescription[]");
  var qty = document.getElementsByName("qty[]");
  var ucost = document.getElementsByName("unitcost[]");
  var amount = document.getElementsByName("amount[]");
  var sn = document.getElementsByName("serialnumber[]");

  if (idescr[0].value.length < 1) {
    mssg += "You must enter item detail(s) in at least the first row for this transaction to be successful<br />";
    flag = 0;
  }

  if (idescr) {
    var rs = idescr.length;
    for (var i = 0; i < rs; i++) {
      if (idescr[i].value.length > 1) {
        if (qty[i].value.length < 1 || ucost[i].value.length < 1 || amount[i].value.length < 1) {
          mssg += "Item detail is Invalid <br /> Remove all entries on this row if you do not want it included <br />";
          flag = 0;
        }
      }
    }
  }

  if (flag == 0) {
    // showResponse(mssg + '<br />--<br />' + document.getElementById('sysfootpanel').innerHTML;
    toastr.error(mssg);
    return false;
  } else {
    return true;
  }
}

function getPurchaseInventoryParams() {
  var paramstr = new FormData();

  paramstr.append("supplierid", document.getElementById("supplier").value);
  paramstr.append("reference", document.getElementById("reference").value);
  paramstr.append("department", document.getElementById("department").value);
  paramstr.append("supplystatus", document.getElementById("supplystatus").value);
  paramstr.append("otherdetail", document.getElementById("tdetail").value);
  paramstr.append("totalamount", document.getElementById("totalamount").value);
  paramstr.append("day", document.getElementById("day").options[document.getElementById("day").selectedIndex].value);
  paramstr.append("month", document.getElementById("month").options[document.getElementById("month").selectedIndex].value);
  paramstr.append("year", document.getElementById("year").options[document.getElementById("year").selectedIndex].value);

  var idescr = document.getElementsByName("itemdescription[]");
  var qty = document.getElementsByName("qty[]");
  var ucost = document.getElementsByName("unitcost[]");
  var amount = document.getElementsByName("amount[]");
  var sn = document.getElementsByName("serialnumber[]");
  var sday = document.getElementsByName("sday[]");
  var smonth = document.getElementsByName("smonth[]");
  var syear = document.getElementsByName("syear[]");

  for (var i = 0; i < idescr.length; i++) {
    paramstr.append("itemdescription" + (i + 1), idescr[i].value);
    paramstr.append("qty" + (i + 1), qty[i].value);
    paramstr.append("cost" + (i + 1), ucost[i].value);
    paramstr.append("amount" + (i + 1), amount[i].value);
    paramstr.append("snbn" + (i + 1), sn[i].value);
    paramstr.append("sday" + (i + 1), sday[i].value);
    paramstr.append("smonth" + (i + 1), smonth[i].value);
    paramstr.append("syear" + (i + 1), syear[i].value);
  }

  return paramstr;
}

savePurchaseInventory = function (e) {
  if (!validatePurchaseInventory()) {
    return;
  }

  var ans = confirm("Are you sure you want to save this entry?");
  if (ans == false) {
    return;
  }
  var request = getAjaxObject();
  showLoader();
  request.open("POST", "scripts/receivedrugsscript.php", true);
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
      showResponse(request.responseText);
    }

    e.stopPropagation();
  };

  //request.setRequestHeader('Content-type','application/x-www-form-urlencoded');
  //request.setRequestHeader('Content-length',params.length);
  //request.setRequestHeader('X_FILENAME',document.getElementById('userphotoname').files[0].name);
  request.setRequestHeader("Connection", "close");
  request.send(getPurchaseInventoryParams());
};

saveInventory = function (e) {
  if (!validateInventory()) {
    return;
  }

  showLoader();
  var sysf = document.getElementById("sysfootpanel");
  var request = getAjaxObject();

  request.open("POST", "scripts/inventoryscript.php", true);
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
  request.setRequestHeader("Connection", "close");
  request.send(getInventoryParams());
};

saveSuppliers = function (e) {
  if (!validateSupplier()) {
    return;
  }

  var ans = confirm(
    "Do you want to save this entry? If you already have this supplier in the database, the existing record will automatically be updated. Do you want to continue?"
  );
  if (ans == false) {
    return;
  }

  var request = getAjaxObject();

  showLoader();
  request.open("POST", "scripts/vendorscript.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
      var respstr = request.responseText;
      if (respstr == "Successful") {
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
  request.send(getSupplierParams());
};

saveSaleReport = function (e) {
  var submaindiv = document.getElementById("resultdiv");

  var params =
    "officer=" +
    document.getElementById("officer").options[document.getElementById("officer").selectedIndex].value +
    "&purpose=" +
    document.getElementById("purpose").options[document.getElementById("purpose").selectedIndex].value +
    "&performancestatus=" +
    document.getElementById("performancestatus").options[document.getElementById("performancestatus").selectedIndex].value +
    "&filter=" +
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
  request.open("POST", "scripts/salereportscript.php", true);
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
      //   sf.innerHTML = "<b>Error getting data</b>";
    }

    e.stopPropagation();
  };

  request.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
  request.setRequestHeader("Content-length", params.length);
  request.setRequestHeader("Connection", "close");
  request.send(encodeURI(params));
};

saveSaleTransactionReport = function (e) {
  var submaindiv = document.getElementById("resultdiv");
  var innerstr = "";

  //if(!validatePersonnelReport()){ return; }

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

  //var params = getParams();
  //document.getElementById('sysfootpanel').innerHTML=params;
  showLoader();
  var sysf = document.getElementById("sysfootpanel");
  var request = getAjaxObject();

  request.open("POST", "scripts/saletransactionreportscript.php", true);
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

retrieveInventory = function (e) {
  var innerstr = "";

  if (document.getElementById("itemid").value.length < 1) return;

  var params = "itemid=" + document.getElementById("itemid").value;
  var request = getAjaxObject();
  showLoader();
  request.open("POST", "scripts/retrieveinventory.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4) {
      if (request.status == 200) {
        hideLoader();
        if (request.responseXML != null) {
          var userdata = request.responseXML;
          document.getElementById("itemdescription").value = userdata.getElementsByTagName("itemdescription")[0].firstChild.nodeValue;
          document.getElementById("unitcost").value = userdata.getElementsByTagName("unitcost")[0].firstChild.nodeValue;
          document.getElementById("unitprice").value = userdata.getElementsByTagName("unitprice")[0].firstChild.nodeValue;
          document.getElementById("beginbalance").value = userdata.getElementsByTagName("beginbalance")[0].firstChild.nodeValue;
          document.getElementById("entrydate").value = userdata.getElementsByTagName("entrydate")[0].firstChild.nodeValue;
          document.getElementById("location").value = userdata.getElementsByTagName("location")[0].firstChild.nodeValue;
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

retrieveSearchInventory = function (e) {
  var submaindiv = document.getElementById("resultdiv");
  var params = "filter=" + document.getElementById("filter").value;

  showLoader();
  var sysf = document.getElementById("sysfootpanel");
  var request = getAjaxObject();

  request.open("POST", "scripts/searchinventoryscript.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
      var respstr = request.responseText;

      submaindiv.style.visibility = "visible";
      submaindiv.innerHTML = request.responseText;
      // printbutton.style.visibility = "visible";
      //exportbutton.style.visibility = 'visible';

      // attach reference anchor events
      //attachEventsToPendingBillAnchors();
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

retrieveSuppliers = function (e) {
  if (document.getElementById("supplierid").value.length < 1) return;

  var params = "supplierid=" + document.getElementById("supplierid").value;
  var request = getAjaxObject();
  showLoader();
  request.open("POST", "scripts/retrievesupplier.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4) {
      if (request.status == 200) {
        hideLoader();
        if (request.responseXML != null) {
          //maindiv.innerHTML = request.responseText;
          try {
            var userdata = request.responseXML;
            document.getElementById("companyname").value = userdata.getElementsByTagName("companyname")[0].firstChild.nodeValue;
            document.getElementById("contactperson").value = userdata.getElementsByTagName("contactperson")[0].firstChild.nodeValue;
            document.getElementById("address").value = userdata.getElementsByTagName("address")[0].firstChild.nodeValue;
            document.getElementById("nationality").value = userdata.getElementsByTagName("nationality")[0].firstChild.nodeValue;
            document.getElementById("state").value = userdata.getElementsByTagName("state")[0].firstChild.nodeValue;
            document.getElementById("telephone").value = userdata.getElementsByTagName("telephone")[0].firstChild.nodeValue;
            document.getElementById("suppliertype").value = userdata.getElementsByTagName("suppliertype")[0].firstChild.nodeValue;
            document.getElementById("email").value = userdata.getElementsByTagName("email")[0].firstChild.nodeValue;
            document.getElementById("city").value = userdata.getElementsByTagName("city")[0].firstChild.nodeValue;
          } catch (ex) {}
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

retrieveSales = function (e) {
  var maindiv = document.getElementById("sysmainpanel");

  if (
    document.getElementById("accountnumber").value.length < 1 ||
    document.getElementById("location").options[document.getElementById("location").selectedIndex].value.length < 1 ||
    document.getElementById("reference").value.length < 1
  )
    return;

  var params =
    "idnumber=" +
    document.getElementById("accountnumber").value +
    "&location=" +
    document.getElementById("location").options[document.getElementById("location").selectedIndex].value +
    "&reference=" +
    document.getElementById("reference").value;

  var request = getAjaxObject();

  showLoader();
  request.open("POST", "scripts/retrieveloan.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4) {
      if (request.status == 200) {
        hideLoader();
        if (request.responseXML != null) {
          //maindiv.innerHTML = request.responseText;

          var userdata = request.responseXML;
          try {
            document.getElementById("accountnumber").value = userdata.getElementsByTagName("accountnumber")[0].firstChild.nodeValue;
            document.getElementById("accountname").value = userdata.getElementsByTagName("accountname")[0].firstChild.nodeValue;
            document.getElementById("customerids").value = userdata.getElementsByTagName("customerids")[0].firstChild.nodeValue;
            document.getElementById("amount").value = userdata.getElementsByTagName("amount")[0].firstChild.nodeValue;
            document.getElementById("item").value = userdata.getElementsByTagName("item")[0].firstChild.nodeValue;
            document.getElementById("loanownership").value = userdata.getElementsByTagName("loanownership")[0].firstChild.nodeValue;
            document.getElementById("participants").value = userdata.getElementsByTagName("participants")[0].firstChild.nodeValue;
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
          } catch ({ message: error }) {
            console.error(error);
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

function validateSales() {
  let error = 0;
  let mssg = "";
  let digitregex = /[0-9]$/;

  const amount = document.getElementById("amount").value;
  const interestrate = document.getElementById("interestrate").value;
  const loanduration = document.getElementById("loanduration").value;
  const instalmentamount = document.getElementById("instalmentamount").value;
  const quantity = document.getElementById("quantity").value;
  const frequency = document.getElementById("frequency").value;
  const customeraccount = document.getElementById("customeraccount").value;
  const customeraccountname = document.getElementById("customeraccountname").value;
  const accountname = document.getElementById("accountname").value;
  const customerids = document.getElementById("customerids"); //option
  const openingdate = document.getElementById("openingdate").value;
  const item = document.getElementById("item"); //option
  const maturitydate = document.getElementById("maturitydate").value;
  const loanofficer = document.getElementById("loanofficer"); //option
  const authorisation = document.getElementById("authorisation"); //option

  !digitregex.test(amount) ? (error++, (mssg += "invalid amount <br/>")) : null;
  !digitregex.test(interestrate) ? (error++, (mssg += "invalid interestrate <br/>")) : null;
  !digitregex.test(loanduration) ? (error++, (mssg += "invalid loanduration <br/>")) : null;
  !digitregex.test(instalmentamount) ? (error++, (mssg += "invalid instalmentamount <br/>")) : null;
  !digitregex.test(quantity) ? (error++, (mssg += "invalid quantity <br/>")) : null;
  frequency.trim() == "" ? (error++, (mssg += "invalid frequency <br/>")) : null;
  customeraccount.trim() == "" ? (error++, (mssg += "invalid customeraccount <br/>")) : null;
  accountname.trim() == "" ? (error++, (mssg += "invalid accountname <br/>")) : null;
  customerids.options[customerids.selectedIndex].value.trim() == "" ? (error++, (mssg += "invalid customerids <br/>")) : null;
  openingdate.trim() == "" ? (error++, (mssg += "invalid openingdate <br/>")) : null;
  item.options[item.selectedIndex].value.trim() == "" ? (error++, (mssg += "please select item<br/>")) : null;
  maturitydate.trim() == "" ? (error++, (mssg += "invalid maturitydate <br/>")) : null;
  loanofficer.options[loanofficer.selectedIndex].value.trim() == "" ? (error++, (mssg += "please select loanofficer <br/>")) : null;
  authorisation.options[authorisation.selectedIndex].value.trim() == "" ? (error++, (mssg += "please select authorising officer <br/>")) : null;
  if (customeraccountname) customeraccountname.match("No match found") ? (error++, (mssg += "invalid customeraccount <br/>")) : null;

  if (error > 0) {
    toastr.error(mssg);
    return false;
  } else {
    return true;
  }
}

function getSalesParam() {
  const params = new FormData(document.getElementById("salesform"));
  return params;
}

async function retrieveSalesData() {
  const accountnumber = document.getElementById("accountnumber");
  if (accountnumber.value.length < 1) {
    toastr.warning("please enter account number to retrieve");
    return;
  }
  const param = new FormData();
  param.append("accountnumber", accountnumber.value);

  const result = await httpJsonRequest("scripts/retrievesales.php", param);

  if (result.status) {
    document.getElementById("amount").value = result.data.amount;
    document.getElementById("interestrate").value = result.data.interestrate;
    document.getElementById("loanduration").value = result.data.loanduration;
    document.getElementById("instalmentamount").value = result.data.instalmentamount;
    document.getElementById("quantity").value = result.data.quantity;
    document.getElementById("customeraccount").value = result.data.customeraccount;
    document.getElementById("accountname").value = result.data.accountname;
    document.getElementById("accountnumber").value = result.data.accountnumber;
    document.getElementById("openingdate").value = result.data.openingdate;
    document.getElementById("maturitydate").value = result.data.maturitydate;
    document.getElementById("reference").value = result.data.amount;
    document.getElementById("purpose").value = result.data.purpose;
    document.getElementById("lcurrency").value = result.data.lcurrency;
    document.getElementById("description").value = result.data.description;

    $(`#authorisation option[value='${result.data.authorisation}']`).prop("selected", true);
    $(`#loanofficer option[value='${result.data.loanofficer}']`).prop("selected", true);
    $(`#item option[value='${result.data.item}']`).prop("selected", true);
    $(`#customerids option[value='${result.data.customerids}']`).prop("selected", true);
    $(`#security option[value='${result.data.security}']`).prop("selected", true);
    $(`#purpose option[value='${result.data.purpose}']`).prop("selected", true);
    $(`#customerids option[value='${result.data.customerids}']`).prop("selected", true);
    $(`#location option[value='${result.data.location}']`).prop("selected", true);
    $(`#durationfactor option[value='${result.data.durationfactor}']`).prop("selected", true);
    $(`#loantype option[value='${result.data.loantype}']`).prop("selected", true);
    $(`#loanownership option[value='${result.data.loanownership}']`).prop("selected", true);
    $(`#frequency option[value='${result.data.frequency}']`).prop("selected", true);
  } else {
    toastr.error(result.message);
  }
}

async function openAddSales() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("sales.php");
  const savebutton = document.getElementById("savebutton");
  const resetbutton = document.getElementById("resetbutton");
  const retrievebtn = document.getElementById("retrievebutton");

  const amount = document.getElementById("amount");
  const item = document.getElementById("item");
  const verifyitem = document.getElementById("verifyitem");
  const unitprice = document.getElementById("unitprice");
  const remainingqty = document.getElementById("remainingqty");
  const interestrate = document.getElementById("interestrate");
  const loanduration = document.getElementById("loanduration");
  const durationfactor = document.getElementById("durationfactor");
  const instalmentamount = document.getElementById("instalmentamount");
  const quantity = document.getElementById("quantity");
  const frequency = document.getElementById("frequency");
  const customeraccount = document.getElementById("customeraccount");

  item.addEventListener("change", async e => {
    if (e.target.value.trim() == "") return;
    const param = new FormData();
    param.append("itemid", e.target.value);

    verifyitem.classList.remove("hide");

    const result = await httpJsonRequest("scripts/retrieveitemdetail.php", param);

    verifyitem.classList.add("hide");

    if (result.status) {
      amount.value = result.data.unitprice;
      unitprice.value = result.data.unitprice;
      remainingqty.value = result.data.qtyremaining == null ? 0 : result.data.qtyremaining;
    } else {
      toastr.error("item not found in inventory");
    }
  });

  const getTotalAmount = (amount, quantity, interestrate, duration) => {
    const actualamount = Number(amount) * Number(quantity);
    const interest = (actualamount * Number(interestrate) * Number(duration)) / 100;

    return Math.round(actualamount + interest);
  };

  const getDuration = (duration, durationfactor) => {
    let currentyear = new Date().getFullYear();
    let yeardays = currentyear % 4 === 0 ? 366 : 365;
    switch (durationfactor) {
      case "DAY":
        return Number(duration) * 1;
      case "WEEK":
        return (Number(duration) * yeardays) / 7;
      case "MONTH":
        return (Number(duration) * yeardays) / 30;
      case "YEAR":
        return currentyear % 4 === 0 ? duration * yeardays : duration * yeardays;
      default:
        return 1;
    }
  };

  const getInstallmentAmount = () => {
    const digitregex = /[0-9.]/;
    if (
      unitprice.value < 1 ||
      interestrate.value < 1 ||
      loanduration.value < 1 ||
      durationfactor.value.trim() == "" ||
      quantity.value < 1 ||
      frequency.value.trim() == ""
    )
      return;

    if (
      !digitregex.test(unitprice.value) ||
      !digitregex.test(interestrate.value) ||
      !digitregex.test(quantity.value) ||
      !digitregex.test(loanduration.value)
    )
      return;

    const total = getTotalAmount(unitprice.value, quantity.value, interestrate.value, loanduration.value);
    const duration = getDuration(loanduration.value, durationfactor.value);
    const paymentfrequency = getFrequency(frequency.value, duration);

    instalmentamount.value = (Number(total) / Math.ceil(paymentfrequency)).toFixed(2);
    amount.value = total;
  };

  const getFrequency = (frequency, loanduration) => {
    let currentyear = new Date().getFullYear();
    let yeardays = currentyear % 4 === 0 ? 366 : 365;

    switch (frequency) {
      case "Daily":
        return loanduration / 1;
      case "Weekly":
        return loanduration / 7;
      case "Every 2 Weeks":
        return loanduration / 14;
      case "Monthly":
        return loanduration / 30;
      case "Every 2 Months":
        return loanduration / 60;
      case "Quarterly":
        return loanduration / 90;
      case "Every 4 Months":
        return loanduration / 120;
      case "Bi-Annually":
        return loanduration / 180;
      case "Annually":
        return loanduration / yeardays;
      default:
        return 1;
    }
  };

  loanduration.addEventListener("input", e => {
    getInstallmentAmount();
  });

  quantity.addEventListener("input", e => {
    getInstallmentAmount();
  });

  amount.addEventListener("input", e => {
    getInstallmentAmount();
  });

  interestrate.addEventListener("input", e => {
    getInstallmentAmount();
  });

  frequency.addEventListener("change", e => {
    getInstallmentAmount();
  });

  durationfactor.addEventListener("change", e => {
    getInstallmentAmount();
  });

  customeraccount.addEventListener("change", async e => {
    const param = new FormData();
    param.append("accountnumber", e.target.value);
    const confirmcustomeraccount = document.getElementById("confirmcustomeraccount");
    const customeraccountname = document.getElementById("customeraccountname");

    customeraccountname.classList.add("hide");
    confirmcustomeraccount.classList.remove("hide");

    const result = await httpJsonRequest("scripts/verifycustomeraccount.php", param);

    confirmcustomeraccount.classList.add("hide");

    if (result.status) {
      customeraccountname.classList.remove("hide");
      customeraccountname.innerHTML = result.data.accountname;
    } else {
      customeraccountname.classList.remove("hide");
      customeraccountname.innerHTML = "No match found";
    }
  });

  retrievebtn.addEventListener("click", () => {
    retrieveSalesData();
  });

  savebutton.addEventListener("click", e => {
    e.preventDefault();
    saveAddSales();
  });
  resetbutton.addEventListener("click", e => {
    e.preventDefault();
    resetForm();
  });
}

async function saveAddSales() {
  if (!validateSales()) return;
  const result = await httpRequest("scripts/salesscript.php", getSalesParam());
  if (result == "Update successful") {
    showResponse(result);
  } else if (result == "Access denied") {
    showResponse(result);
  } else if (result.includes("Requested quantity is more than available quantity")) {
    showResponse(result);
  } else if (result == "Not Successful. Account may already exist.") {
    showResponse(result);
  } else {
    document.getElementById("sysmainpanel").innerHTML = `
    <div class='d-flex justify-content-center mt-5'>
      <div class='bg-light shadow p-2' id="printcontainer">
          <div class='d-flex justify-content-center p-2'>
              <button onclick='openAddSales()' class='btn btn-sm btn-success text-white m-1'>New&nbsp;Sale</button>
              <button onclick='window.print()' type='button' id='print-btn' name='print-btn' class='btn btn-sm btn-primary m-1'>Print&nbsp;<i class='fa fa-print' ></i></button><br/>
          </div>
          ${result}
      </div>
  </div>`;
  }
}

async function openViewInventory() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("scripts/viewinventoryscript.php");

  // var printdoc = document.getElementById("printbutton");
  // printdoc.addEventListener("click", printResult, false);

  // const exportbtn = document.getElementById("exportbutton");
  // exportbtn.addEventListener("click", e => {
  //   e.preventDefault();
  //   exportExcel("#resulttable", `inventory`);
  // });
}

async function openViewSuppliers() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("scripts/viewsupplierscript.php");

  // var printdoc = document.getElementById("printbutton");
  // printdoc.addEventListener("click", printResult, false);

  // const exportbtn = document.getElementById("exportbutton");
  // exportbtn.addEventListener("click", e => {
  //   e.preventDefault();
  //   exportExcel("#resulttable", `suplliers`);
  // });
}

function validateSalePayments() {
  var flag = 1;
  var mssg = "";

  if (document.getElementById("reference").value.length < 1) {
    mssg += "reference is Invalid <br />";
    flag = 0;
  }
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

  if (document.getElementById("tnumber").value.length < 1) {
    mssg += "transaction number is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("haccountname").value == "Does Not Exist") {
    mssg += "Customer Account does not exist <br />";
    flag = 0;
  }
  if (document.getElementById("saleamount").value.length < 1) {
    mssg += "sale Amount is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("interestrate").value.length < 1) {
    mssg += "Interest rate is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("date").value.length < 1) {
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

  if (document.getElementById("customeraccountname").value == "Does Not Exist") {
    mssg += "Customer Account is invalid <br />";
    flag = 0;
  }

  if (flag == 0) {
    toastr.error(mssg);
    return false;
  } else {
    return true;
  }
}

async function openSalesRepayment() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("salesrepayment.php");
  const savebtn = document.getElementById("savebutton");
  const accountnumber = document.getElementById("accountnumber");
  const reference = document.getElementById("reference");
  const accountname = document.getElementById("accountname");
  const customeraccountnumber = document.getElementById("customeraccountnumber");
  const customeraccountname = document.getElementById("customeraccountname");
  const openingdate = document.getElementById("openingdate");
  const maturitydate = document.getElementById("maturitydate");
  const saleamount = document.getElementById("saleamount");
  const interestrate = document.getElementById("interestrate");
  const balance = document.getElementById("balance");
  const retrievebtn = document.getElementById("retrievebtn");

  customeraccountnumber.addEventListener("change", async e => {
    const today = new Date();
    const params = new FormData();
    params.append("accountnumber", e.target.value);
    params.append("curdate", `${returnCurrentDate()}`);
    const result = await httpRequest("scripts/retrieveaccountinfo.php", params);
    var userdata = $.parseXML(result);
    customeraccountname.value = userdata.getElementsByTagName("accountname")[0].firstChild.nodeValue;
    showResponse(
      "Available Balance for Acct: " + e.target.value + " = " + numberFormat(userdata.getElementsByTagName("balance")[0].firstChild.nodeValue)
    );
  });

  retrievebtn.addEventListener("click", async e => {
    if (reference.value.trim() == "" && accountnumber.value.trim() == "") {
      toastr.error("please provide account number or reference number to retrieve");
      return;
    }

    let url = "";

    if (reference.value.trim() !== "" && accountnumber.value.trim() == "") url = "retrieveloaninfo.php";
    if (accountnumber.value.trim() !== "" && reference.value.trim() == "") url = "retrieveloaninfoacctno.php";
    if (reference.value.trim() !== "" && accountnumber.value.trim() !== "") url = "retrieveloaninfo.php";

    var laccountname = document.getElementById("laccountname");
    const params = new FormData();
    params.append("reference", reference.value);
    params.append("accountnumber", accountnumber.value);
    params.append("curdate", `${returnCurrentDate()}`);
    const result = await httpRequest(`scripts/${url}`, params);
    var userdata = $.parseXML(result);

    accountnumber.value = userdata.getElementsByTagName("accountnumber")[0].firstChild.nodeValue;
    accountname.value = userdata.getElementsByTagName("accountname")[0].firstChild.nodeValue;
    openingdate.value = userdata.getElementsByTagName("openingdate")[0].firstChild.nodeValue;
    maturitydate.value = userdata.getElementsByTagName("maturitydate")[0].firstChild.nodeValue;
    saleamount.value = userdata.getElementsByTagName("amount")[0].firstChild.nodeValue;
    interestrate.value = userdata.getElementsByTagName("interestrate")[0].firstChild.nodeValue;
    balance.value = userdata.getElementsByTagName("balance")[0].firstChild.nodeValue;
    laccountname.value = userdata.getElementsByTagName("accountname")[0].firstChild.nodeValue;
    reference.value = userdata.getElementsByTagName("reference")[0].firstChild.nodeValue;
  });

  savebtn.addEventListener("click", e => {
    e.preventDefault();
    saveSaleRepayment();
  });
}

function getSalesRepaymentParams() {
  const params = new FormData(document.getElementById("salesrepaymentform"));
  params.append("reference", document.getElementById("reference").value);
  params.append("accountnumber", document.getElementById("accountnumber").value);
  params.append("accountname", document.getElementById("accountname").value);
  params.append("saleamount", document.getElementById("saleamount").value);
  params.append("interestrate", document.getElementById("interestrate").value);
  params.append("openingdate", document.getElementById("openingdate").value);
  params.append("maturitydate", document.getElementById("maturitydate").value);
  params.append("balance", document.getElementById("balance").value);
  params.append("tnumber", document.getElementById("tnumber").value);
  params.append("date", document.getElementById("date").value);
  params.append("credit", document.getElementById("credit").value);
  params.append("debit", document.getElementById("debit").value);
  params.append("description", document.getElementById("description").value);
  params.append("customeraccountnumber", document.getElementById("customeraccountnumber").value);
  params.append("customeraccountname", document.getElementById("customeraccountname").value);
  return params;
}

async function saveSaleRepayment() {
  if (!validateSalePayments()) return;
  const result = await httpRequest("scripts/salesrepaymentscript.php", getSalesRepaymentParams());

  document.getElementById("sysmainpanel").innerHTML = `<div class='mt-5'>
  <div class='mt-5 shadow p-2'>
      <div class='text-center my-2'>
        <h6>${result}</h6>
      </div>
   <div class='d-flex justify-content-center'>
      <button class='btn btn-sm btn-success' onclick="openSalesRepayment()">New</button>
  </div>
  </div>
</div>`;
}

async function openODInterest() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("odinterest.php");

  const savebtn = document.getElementById("savebutton");

  savebtn.addEventListener("click", e => {
    e.preventDefault();
    calculateODInterest();
  });
}

function validatecalculateODInterest() {
  let errors = 0;
  let mssg = "";
  const date = document.getElementById("date");
  const credit = document.getElementById("credit");

  date.value.trim() == ""
    ? (date.classList.add("border-danger"), errors++, (mssg += "Date is invalid <br/>"))
    : date.classList.remove("border-danger");

  credit.value.trim() == ""
    ? (credit.classList.add("border-danger"), errors++, (mssg += "Please select a GL credit Account <br/>"))
    : credit.classList.remove("border-danger");
  if (errors > 0) {
    toastr.error(mssg);
    return false;
  } else {
    return true;
  }
}

async function calculateODInterest() {
  if (!validatecalculateODInterest()) return;
  const credit = document.getElementById("credit");
  const date = document.getElementById("date");
  const totalinterest = document.getElementById("totalinterest");
  const savebtn = document.getElementById("savebutton");

  const params = new FormData();
  params.append("credit", credit.options[credit.selectedIndex].value);
  params.append("date", date.value);

  savebtn.innerHTML = `<span class="spinner-border spinner-border-sm" role="status"></span>&nbsp;&nbsp;Calculating...`;
  savebtn.disabled = true;
  const result = await httpPost("scripts/odinterestscript.php", params);
  savebtn.innerHTML = `Calculate`;
  savebtn.disabled = false;
  totalinterest.value = result;
  showResponse(result);
}

function validatePaymentSchedule() {
  let errors = 0;
  let mssg = "";
  const cashaccount = document.getElementById("cashaccount");
  const loanaccount = document.getElementById("loanaccount");
  const userphotoname = document.getElementById("userphotoname");
  const documenttitle = document.getElementById("documenttitle");
  const date = document.getElementById("date");
  const description = document.getElementById("description");

  date.value.trim() == ""
    ? (date.classList.add("border-danger"), errors++, (mssg += "Date is invalid <br/>"))
    : date.classList.remove("border-danger");

  description.value.trim() == ""
    ? (description.classList.add("border-danger"), errors++, (mssg += "description is invalid <br/>"))
    : description.classList.remove("border-danger");

  documenttitle.value.trim() == ""
    ? (documenttitle.classList.add("border-danger"), errors++, (mssg += "documenttitle is invalid <br/>"))
    : documenttitle.classList.remove("border-danger");

  userphotoname.value.length < 1
    ? (userphotoname.classList.add("border-danger"), errors++, (mssg += "please select an excel file <br/>"))
    : userphotoname.classList.remove("border-danger");

  loanaccount.options[loanaccount.selectedIndex].value.trim() == ""
    ? (loanaccount.classList.add("border-danger"), errors++, (mssg += "Please select a GL loan/sales Account <br/>"))
    : loanaccount.classList.remove("border-danger");

  cashaccount.options[loanaccount.selectedIndex].value.trim() == ""
    ? (cashaccount.classList.add("border-danger"), errors++, (mssg += "Please select a GL cash Account <br/>"))
    : cashaccount.classList.remove("border-danger");
  if (errors > 0) {
    toastr.error(mssg);
    return false;
  } else {
    return true;
  }
}

async function openPaymentSchedule() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("paymentschedule.php");
  const savebtn = document.getElementById("savebutton");

  savebtn.addEventListener("click", e => {
    e.preventDefault();
    submitPaymentSchedule();
  });
}

async function submitPaymentSchedule() {
  if (!validatePaymentSchedule()) return;
  const cashaccount = document.getElementById("cashaccount");
  const loanaccount = document.getElementById("loanaccount");
  const userphotoname = document.getElementById("userphotoname");
  const documenttitle = document.getElementById("documenttitle");
  const date = document.getElementById("date");
  const description = document.getElementById("description");

  const params = new FormData();
  params.append("loanaccount", loanaccount.options[loanaccount.selectedIndex].value);
  params.append("cashaccount", cashaccount.options[cashaccount.selectedIndex].value);
  params.append("date", date.value);
  params.append("description", description.value);
  params.append("documenttitle", documenttitle.value);
  params.append("photofilename", userphotoname.files[0].name);
  params.append("userphotoname", userphotoname.files[0]);
  params.append("status", userphotoname.files[0].size);

  const result = await httpRequest("scripts/paymentschedulescript.php", params);

  showResponse(result);
  resetForm();
}

function updateUnitCost() {
  var amounts = document.getElementsByName("amount[]");
  var unitcosts = document.getElementsByName("unitcost[]");
  var qtys = document.getElementsByName("qty[]");

  for (var i = 0; i < unitcosts.length; i++) {
    if (!isNaN(qtys[i].value) && !isNaN(unitcosts[i].value)) {
      amounts[i].value = roundNumber(parseFloat(qtys[i].value) * parseFloat(unitcosts[i].value), 2);
      //amounts[i].value = parseFloat(qtys[i].value) * parseFloat(unitcosts[i].value);
    }
  }
  reCalculateTotal();
}

function updateQty() {
  var amounts = document.getElementsByName("amount[]");
  var unitcosts = document.getElementsByName("unitcost[]");
  var qtys = document.getElementsByName("qty[]");

  for (var i = 0; i < qtys.length; i++) {
    if (!isNaN(qtys[i].value) && !isNaN(unitcosts[i].value)) {
      amounts[i].value = roundNumber(parseFloat(qtys[i].value) * parseFloat(unitcosts[i].value), 2);
      //amounts[i].value = parseFloat(qtys[i].value) * parseFloat(unitcosts[i].value);
    }
  }
  reCalculateTotal();
}

function reCalculateTotal() {
  var amounts = document.getElementsByName("amount[]");
  var totalAmount = 0;
  for (var i = 0; i < amounts.length; i++) {
    if (!isNaN(amounts[i].value)) {
      totalAmount = totalAmount + Number(roundNumber(parseFloat(Number(amounts[i].value)), 2));
    }
  }
  document.getElementById("totalamount").value = totalAmount;
}

attachEventsToItemsGridQty = function () {
  var anchors = document.getElementsByName("qty[]");
  for (var i = 0, length = anchors.length; i < length; i++) {
    var anchor = anchors[i];
    anchor.addEventListener("change", updateQty, false);
  }
};

attachEventsToItemsGridUnitCost = function () {
  var anchors = document.getElementsByName("unitcost[]");
  for (var i = 0, length = anchors.length; i < length; i++) {
    var anchor = anchors[i];
    anchor.addEventListener("change", updateUnitCost, false);
  }
};

var addinventory = document.getElementById("addinventory");
if (addinventory) addinventory.addEventListener("click", openInventory, false);

var viewstockhistory = document.getElementById("viewstockhistory");
if (viewstockhistory) viewstockhistory.addEventListener("click", openSearchInventory, false);

var addsuppliers = document.getElementById("addsuppliers");
if (addsuppliers) addsuppliers.addEventListener("click", openMaintainSuppliers, false);

var viewsales = document.getElementById("viewsales");
if (viewsales) viewsales.addEventListener("click", openSaleReport, false);

var addpurchaseinventory = document.getElementById("addpurchaseinventory");
if (addpurchaseinventory) addpurchaseinventory.addEventListener("click", openPurchaseInventory, false);

var addsales = document.getElementById("addsales");
if (addsales) addsales.addEventListener("click", openAddSales, false);

var viewinventory = document.getElementById("viewinventory");
if (viewinventory) viewinventory.addEventListener("click", openViewInventory, false);

var viewsuppliers = document.getElementById("viewsuppliers");
if (viewsuppliers) viewsuppliers.addEventListener("click", openViewSuppliers, false);

const salesrepayment = document.getElementById("salesrepayment");
if (salesrepayment) salesrepayment.addEventListener("click", openSalesRepayment, false);

const odinterest = document.getElementById("odinterest");
if (odinterest) odinterest.addEventListener("click", openODInterest, false);

const paymentschedule = document.getElementById("paymentschedule");
if (paymentschedule) paymentschedule.addEventListener("click", openPaymentSchedule, false);
