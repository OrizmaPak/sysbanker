function addBioDataInfo() {
  var tr0 = document.createElement("tr");
  var tr1 = document.createElement("tr");
  var tr2 = document.createElement("tr");
  var tr3 = document.createElement("tr");
  var tr4 = document.createElement("tr");
  var tableobject = document.getElementById("savingstable1");

  var tdstr = "<td align='right'>Last Name:</td>";
  tdstr += "<td>&nbsp</td>";
  tdstr += "<td align='left' colspan='2'>";
  tdstr += "<input type='text' class='form-control' id='lastname[]' name='lastname[]' style='width:150px;' title='Enter last name or surname.' /> ";
  // tdstr += "</td>";
  tr1.innerHTML = tdstr;

  tdstr = "<td align='right'>First Name:</td>";
  tdstr += "<td>&nbsp</td>";
  tdstr += "<td align='left' colspan='2'>";
  tdstr += "<input type='text' class='form-control id='firstname[]' name='firstname[]' style='width:150px;' title='Enter first name.' /> ";
  tdstr += "</td> ";
  tr2.innerHTML = tdstr;

  tdstr = "<td align='right'>Other Names:</td>";
  tdstr += "<td>&nbsp</td>";
  tdstr += "<td align='left' colspan='2'>";
  tdstr += "<input type='text' class='form-control id='othernames[]' name='othernames[]' style='width:150px;' title='Enter other names.' /> ";
  tdstr += "</td> ";

  tr3.innerHTML = tdstr;

  tdstr = "<td align='right'>&nbsp</td>";
  tdstr += "<td>&nbsp</td>";
  tdstr += "<td align='left' colspan='2'>&nbsp</td>";

  tr4.innerHTML = tdstr;

  tdstr = "<td align='right'>&nbsp</td>";
  tdstr += "<td>&nbsp</td>";
  tdstr += "<td align='left' colspan='2'>&nbsp</td>";
  tr0.innerHTML = tdstr;

  tableobject.appendChild(tr0);
  tableobject.appendChild(tr1);
  tableobject.appendChild(tr2);
  tableobject.appendChild(tr3);
  tableobject.appendChild(tr4);

  document.getElementById("removebutton").style.visibility = "visible";
}

function validateSavings() {
  var flag = 1;
  var mssg = "";
  let docType = ["gif", "png", "jpg", "jpeg", "bmp", "pdf", "doc", "docx"];
  const userphoto = document.getElementById("userphotoname");
  const signature = document.getElementById("userphotoname2");
  const commercialaccountname = document.getElementById("commercialaccountname");
  const dateofbirth = document.getElementById("dateofbirth");
  const lga = document.getElementById("lga");
  const stateoforigin = document.getElementById("stateoforigin");
  const maritalstatus = document.getElementById("maritalstatus");
  const accountofficer = document.getElementById("accountofficer");

  if (dateofbirth.value.length < 1) {
    mssg += "Date of birth is empty <br />";
  }

  if (accountofficer.value.length < 1) {
    mssg += "Please select account officer <br />";
  }

  if (stateoforigin.options[stateoforigin.selectedIndex].value.length < 1) {
    mssg += "Please select state of origin<br />";
  }

  if (maritalstatus.options[maritalstatus.selectedIndex].value.length < 1) {
    mssg += "Please select marital status<br />";
  }

  if (lga.value.length < 1) {
    mssg += "LGA of origin is empty <br />";
  }

  if (userphoto.value.length < 1) {
    mssg += "User Image is empty <br />";
  }

  if (commercialaccountname.value === "INVALID CREDENTIALS") {
    mssg += "Customer's commercial bank account is invalid <br/>";
  }

  if (signature.value.length < 1) {
    mssg += "User signature is empty <br />";
  }

  if (userphoto.value.length > 1) {
    if (!docType.includes(userphoto.value.substring(userphoto.value.lastIndexOf(".") + 1).toLowerCase()))
      mssg += "user photo file type not supported. Only gif, jpeg, jpg, png, bmp, pdf,doc, docx are allowed <br />";
  }

  if (signature.value.length > 1) {
    if (!docType.includes(signature.value.substring(signature.value.lastIndexOf(".") + 1).toLowerCase()))
      mssg += "user Signature file type not supported. Only gif, jpeg, jpg, png, bmp, pdf,doc, docx are allowed <br />";
  }

  // if (document.getElementById("accountnumber").value.length < 1) {
  //   mssg += "account number is Invalid <br />";
  //   //flag =0;
  // }
  if (document.getElementById("interestrate").value.length < 1 || isNaN(parseFloat(document.getElementById("interestrate").value))) {
    mssg += "interestrate is blank <br />";
    flag = 0;
  }
  if (document.getElementById("category").options[document.getElementById("category").selectedIndex].value.length < 1) {
    mssg += "Please select Category <br />";
    flag = 0;
  }
  if (document.getElementById("openingdate").value.length < 1) {
    mssg += "Please select opening date <br />";
    flag = 0;
  }

  if (document.getElementById("numbpersons").value.length < 1 || isNaN(parseInt(document.getElementById("numbpersons").value))) {
    mssg += "Number of persons is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("mandate").value.length < 1) {
    mssg += "Mandate is Invalid <br />";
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
  // if (document.getElementById("othernames").value.length < 1) {
  //   mssg += "Other Names is Invalid <br />";
  //   flag = 0;
  // }
  if (document.getElementById("contactaddress").value.length < 1) {
    mssg += "Contact Address is Invalid <br />";
    flag = 0;
  }
  // if (document.getElementById("email").value.trim() !== "") {
  //   var semail = /^[\w]+(\.[\w]+)*@([\w]+\.)+[a-z]{2,7}$/i;
  //   if (!semail.test(document.getElementById("email").value)) {
  //     mssg += "Email is Invalid <br />";
  //     flag = 0;
  //   }
  // }
  // if (document.getElementById("telephone").value.length < 1) {
  //   mssg += "Phone is Invalid <br />";
  //   flag = 0;
  // }
  if (document.getElementById("occupation").value.length < 1) {
    mssg += "occupation is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("gender").options[document.getElementById("gender").selectedIndex].value.length < 1) {
    mssg += "Please select gender <br />";
    flag = 0;
  }

  if (document.getElementById("nextofkin").value.length < 1) {
    mssg += "next of kin is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("kinaddress").value.length < 1) {
    mssg += "next of kin address is Invalid <br />";
    flag = 0;
  }
  var lnames = document.getElementsByName("lastname[]");
  var fnames = document.getElementsByName("firstname[]");
  var onames = document.getElementsByName("othernames[]");
  if (lnames) {
    var rs = lnames.length;
    try {
      if (document.getElementById("numbpersons").value - 1 != rs) {
        mssg += "Incorrect number of partners supplied <br />";
        flag = 0;
      }
    } catch (ex) {}
    for (var i = 0; i < rs; i++) {
      if (lnames[i].value.length < 1) {
        mssg += "Partner last name is Invalid <br />";
        flag = 0;
      }
      if (onames[i].value.length < 1) {
        mssg += "Partner other names is Invalid <br />";
        flag = 0;
      }
      if (fnames[i].value.length < 1) {
        mssg += "Partner first name is Invalid <br />";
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

function validateSavingsInterest() {
  var flag = 1;
  var mssg = "";
  if (document.getElementById("debit").value.length < 1 || document.getElementById("debit").value == "No Existing Gl Accounts") {
    mssg += "GL Account is Invalid <br />";
    flag = 0;
  }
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
  if (document.getElementById("withholdingtax").value.length < 1 || isNaN(parseFloat(document.getElementById("withholdingtax").value))) {
    mssg += "withholding tax must be a number <br />";
    flag = 0;
  }

  if (flag == 0) {
    toastr.error(mssg);
    return false;
  } else {
    return true;
  }
}

function validateCommissions() {
  var flag = 1;
  var mssg = "";
  if (document.getElementById("description").value.length < 1) {
    mssg += "Description is Invalid <br />";
    flag = 0;
  }

  if (document.getElementById("category").options[document.getElementById("category").selectedIndex].value.length < 1) {
    mssg += "Invalid Category <br />";
    flag = 0;
  }

  if (document.getElementById("commission").value.length < 1 || isNaN(parseFloat(document.getElementById("commission").value))) {
    mssg += "Invalid Charge/Commission <br />";
    flag = 0;
  }

  if (document.getElementById("minbalance").value.length < 1 || isNaN(parseFloat(document.getElementById("minbalance").value))) {
    mssg += "Invalid Min balance <br />";
    flag = 0;
  }
  if (document.getElementById("maxbalance").value.length < 1 || isNaN(parseFloat(document.getElementById("maxbalance").value))) {
    mssg += "Invalid Max balance <br />";
    flag = 0;
  }

  if (document.getElementById("date").value.length < 1) {
    mssg += "Please select date <br />";
    flag = 0;
  }

  if (document.getElementById("creditgl").options[document.getElementById("creditgl").selectedIndex].value.length < 1) {
    mssg += "Please select GL account <br />";
    flag = 0;
  }

  if (document.getElementById("category").options[document.getElementById("category").selectedIndex].value == "User-Selected") {
    if (document.getElementById("listview").innerHTML.length < 1) {
      mssg += "Please select the account numbers <br />";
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

function getCommissionParams() {
  var paramstr = new FormData();

  paramstr.append("category", document.getElementById("category").options[document.getElementById("category").selectedIndex].value);
  paramstr.append("description", document.getElementById("description").value);
  paramstr.append("commission", document.getElementById("commission").value);
  paramstr.append("minbalance", document.getElementById("minbalance").value);
  paramstr.append("maxbalance", document.getElementById("maxbalance").value);
  paramstr.append("creditgl", document.getElementById("creditgl").options[document.getElementById("creditgl").selectedIndex].value);
  paramstr.append("list", document.getElementById("listview").innerHTML);
  paramstr.append("date", document.getElementById("date").value);
  return paramstr;
}

function getSavingsParams() {
  var paramstr = new FormData();
  const commercialaccountname = document.getElementById("commercialaccountname");
  const bank = document.getElementById("commercialbankname");
  const accountnumber = document.getElementById("commercialaccountnumber");
  const dateofbirth = document.getElementById("dateofbirth");
  const lga = document.getElementById("lga");
  const mothermaidenname = document.getElementById("mothermaidenname");
  const stateoforigin = document.getElementById("stateoforigin");
  const maritalstatus = document.getElementById("maritalstatus");
  const smsalert = document.getElementById("smsalert");
  const accountofficer = document.getElementById("accountofficer");

  paramstr.append("maritalstatus", maritalstatus.options[maritalstatus.selectedIndex].value);
  paramstr.append("stateoforigin", stateoforigin.options[stateoforigin.selectedIndex].value);
  paramstr.append("accountofficer", accountofficer.options[accountofficer.selectedIndex].value);
  paramstr.append("mothermaidenname", mothermaidenname.value);
  paramstr.append("dateofbirth", dateofbirth.value);
  paramstr.append("sms", smsalert.options[smsalert.selectedIndex].value);
  paramstr.append("lga", lga.value);

  if (commercialaccountname.value.length > 1 || commercialaccountname.value !== "INVALID CREDENTIALS" || bank.value.length > 1) {
    paramstr.append("commercialaccountnumber", accountnumber.value);
    paramstr.append("commercialbankname", bank.options[bank.selectedIndex].innerHTML);
    paramstr.append("commercialbankcode", bank.options[bank.selectedIndex].value);
    paramstr.append("commercialaccountname", commercialaccountname.value);
  } else {
    paramstr.append("commercialaccountnumber", "");
    paramstr.append("commercialbankname", "");
    paramstr.append("commercialbankcode", "");
    paramstr.append("commercialaccountname", "");
  }

  paramstr.append("accountnumber", document.getElementById("accountnumber").value);
  paramstr.append("bvn", document.getElementById("bvn").value);
  paramstr.append("interestrate", document.getElementById("interestrate").value);
  paramstr.append("category", document.getElementById("category").options[document.getElementById("category").selectedIndex].value);
  paramstr.append("openingdate", document.getElementById("openingdate").value);
  paramstr.append("numbpersons", document.getElementById("numbpersons").value);
  paramstr.append("introducedby", document.getElementById("introducedby").value);
  paramstr.append("introduceraccountno", document.getElementById("introduceraccountno").value);
  paramstr.append("mandate", document.getElementById("mandate").value);
  paramstr.append("accountname", document.getElementById("accountname").value);

  var alnames = "";
  var afnames = "";
  var aonames = "";
  if (document.getElementById("numbpersons").value > 1) {
    var lnames = document.getElementsByName("lastname[]");
    for (var i = 0; i < document.getElementById("numbpersons").value - 1; i++) {
      alnames += "|" + lnames[i].value;
    }
    var fnames = document.getElementsByName("firstname[]");
    for (var i = 0; i < document.getElementById("numbpersons").value - 1; i++) {
      afnames += "|" + fnames[i].value;
    }
    var onames = document.getElementsByName("othernames[]");
    for (var i = 0; i < document.getElementById("numbpersons").value - 1; i++) {
      aonames += "|" + onames[i].value;
    }
  }

  paramstr.append("lastname", document.getElementById("lastname").value + alnames);
  paramstr.append("firstname", document.getElementById("firstname").value + afnames);
  paramstr.append("othernames", document.getElementById("othernames").value + aonames);

  paramstr.append("contactaddress", document.getElementById("contactaddress").value);
  paramstr.append("email", document.getElementById("email").value);
  paramstr.append("telephone", document.getElementById("telephone").value);
  paramstr.append("occupation", document.getElementById("occupation").value);
  paramstr.append("gender", document.getElementById("gender").options[document.getElementById("gender").selectedIndex].value);
  paramstr.append("nextofkin", document.getElementById("nextofkin").value);
  paramstr.append("kinaddress", document.getElementById("kinaddress").value);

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

  //alert('NEXT PHOTO: ' + document.getElementById('userphotoname2').files[0].name);
  return paramstr;
}

function getSavingsInterestParams() {
  var paramstr = new FormData();

  paramstr.append("debit", document.getElementById("debit").options[document.getElementById("debit").selectedIndex].value);
  paramstr.append("credit", document.getElementById("credit").options[document.getElementById("credit").selectedIndex].value);
  paramstr.append("withholdingtax", document.getElementById("withholdingtax").value);
  paramstr.append("day", document.getElementById("day").options[document.getElementById("day").selectedIndex].value);
  paramstr.append("month", document.getElementById("month").options[document.getElementById("month").selectedIndex].value);
  paramstr.append("year", document.getElementById("year").options[document.getElementById("year").selectedIndex].value);
  return paramstr;
}

function printSavings() {
  var DocumentContainer = document.getElementById("resultdiv");
  var WindowObject = window.open(
    "",
    "PrintWindow",
    "menubar=yes,width=900,height=650,top=50,left=50,toolbars=no,scrollbars=yes,status=no,resizable=yes"
  );
  WindowObject.document.writeln(DocumentContainer.innerHTML);
  WindowObject.document.close();
  WindowObject.focus();
  WindowObject.print();
  //WindowObject.close();
}

async function saveSavings() {
  if (!validateSavings()) return;

  const result = await httpRequest("scripts/savingsscript.php", getSavingsParams());
  if (result == "could not save user photo file type not supported. Only gif, jpeg, jpg, png, bmp, pdf, docx, doc are allowed") {
    showResponse(result);
  } else if (result == "could not save user signature file type not supported. Only gif, jpeg, jpg, png, bmp, pdf, docx, doc are allowed") {
    showResponse(result);
  } else if (result == "could not save user photo") {
    showResponse(result);
  } else if (result == "could not save user signature") {
    showResponse(result);
  } else {
    document.getElementById("sysmainpanel").innerHTML = `
          <div class='d-flex justify-content-center mt-5'>
            <div class='bg-light shadow p-2' id="printcontainer">
                <div class='d-flex justify-content-center p-2'>
                    <button onclick='openSavings()' class='btn btn-sm btn-success text-white m-1'>Add&nbsp;New</button>
                </div>
                ${result}
            </div>
        </div>`;
  }
};

saveSavingsInterest = function (e) {
  if (!validateSavingsInterest()) {
    return;
  }

  var request = getAjaxObject();

  showLoader();
  request.open("POST", "scripts/savingsinterestscript.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
      var respstr = request.responseText;
      if (respstr.length > 0) {
        showResponse(request.responseText);
        document.getElementById("totalinterest").value = request.responseText;
      } else {
        showResponse("<b>" + request.responseText + "</b>");
      }
    } else {
      hideLoader();
      // sf = '<b>Error getting data</b>';
    }

    e.stopPropagation();
  };
  request.setRequestHeader("Connection", "close");
  request.send(getSavingsInterestParams());
};

async function saveListSavings(pageno = 1) {
  var paramstr = new FormData();
  let listlimit = document.getElementById("listlimit");
  paramstr.append("limit", listlimit ? listlimit.value : 20);
  paramstr.append("sortcode", document.getElementById("sortcode").value);
  paramstr.append("startdate", document.getElementById("startdate").value);
  paramstr.append("enddate", document.getElementById("enddate").value);
  paramstr.append("accountofficer", document.getElementById("accountofficer").value);
  paramstr.append("pageno", pageno);
  paramstr.append("category", document.getElementById("category").options[document.getElementById("category").selectedIndex].value);
  document.getElementById("resultdiv").innerHTML = await httpRequest("scripts/viewsavingsscript.php", paramstr);
};

async function openSavings() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("savings.php");
  let docType = ["gif", "png", "jpg", "jpeg", "bmp", "pdf", "doc", "docx"];

  document.getElementById("userphotoname").onchange = function (event) {
    if (!docType.includes(event.target.value.substring(event.target.value.lastIndexOf(".") + 1).toLowerCase())) {
      event.target.classList.add("border-danger");
      toastr.error("file type not supported. Only gif, jpeg, jpg, png, bmp, pdf, doc, docx are allowed");
      return;
    } else {
      event.target.classList.remove("border-danger");

      var selectedfile = event.target.files[0];
      // showResponse(selectedfile.name);
      var reader = new FileReader();

      var imgtag = document.getElementById("userphoto");
      imgtag.title = selectedfile.name;

      reader.onload = function (event) {
        imgtag.src = event.target.result;
      };
      reader.readAsDataURL(selectedfile);
    }
  };

  document.getElementById("userphotoname2").onchange = function (event) {
    if (!docType.includes(event.target.value.substring(event.target.value.lastIndexOf(".") + 1).toLowerCase())) {
      event.target.classList.add("border-danger");
      toastr.error("file type not supported. Only gif, jpeg, jpg, png, bmp, pdf, doc, docx are allowed");
      return;
    } else {
      event.target.classList.remove("border-danger");
      selectedfile2 = event.target.files[0];
      var reader = new FileReader();
      var imgtag2 = document.getElementById("userphoto2");
      imgtag2.title = selectedfile2.name;

      reader.onload = function (event) {
        imgtag2.src = event.target.result;
      };
      reader.readAsDataURL(selectedfile2);
    }
  };

  const accountnumber = document.getElementById("commercialaccountnumber");
  const bank = document.getElementById("commercialbankname");
  const commercialaccountname = document.getElementById("commercialaccountname");

  // BVN Verification Uncomment when demanded by clients
  const bvn = document.getElementById("bvn");
  const confirmbvn = document.getElementById("confirmbvn");

  // document.getElementById("numbpersons").addEventListener("input", (e) => {
  //   if (/[0-9]$/g.test(e.target.value)) {
  //     if (Number(e.target.value) > 1) {
  //       $(`#category option[value='JOINT']`).prop("selected", true);
  //     } else {
  //       $(`#category option[value='NORMAL']`).prop("selected", true);
  //     }
  //   } else {
  //     $(`#category option[value='NORMAL']`).prop("selected", true);
  //   }
  // });

  document.getElementById("verifybvnbtn").addEventListener("click", async (e) => {
    e.preventDefault();
    if (bvn.value.trim() === "") {
      toastr.error("please enter bvn to verify");
      return;
    }
    try {
      confirmbvn.classList.remove("hide");
      await verifyBvn(bvn.value);
      confirmbvn.classList.add("hide");
    } catch ({ message }) {
      console.error(message);
    } finally {
      confirmbvn.classList.add("hide");
    }
  });

  accountnumber.addEventListener("change", (e) => {
    e.preventDefault();
    if (e.target.value.trim() == "" || bank.options[bank.selectedIndex].value.trim() == "") {
      commercialaccountname.value = "";
      return;
    } else {
      verifyCommercialBankAccount();
    }
  });

  bank.addEventListener("change", (e) => {
    e.preventDefault();
    if (e.target.value.trim() == "" || accountnumber.value.trim() == "") {
      commercialaccountname.value = "";
      return;
    } else {
      verifyCommercialBankAccount();
    }
  });

  document.getElementById("stateoforigin").addEventListener("change", async (e) => {
    const loadingdata = document.getElementById("loadingdata");
    const lga = document.getElementById("lga");
    try {
      loadingdata.classList.remove("hide");
      const state = new FormData();
      state.append("state", e.target.value);
      const result = await httpJsonRequest("scripts/getlgas.php", state);
      if (result.length < 1) {
        lga.innerHTML = "";
      } else {
        let lgalist = "";
        for (let i = 0; i < result.length; i++) {
          lgalist += `<option value='${result[i].lga}'>${result[i].lga}</option>`;
        }
        lga.innerHTML = lgalist;
      }
    } catch (error) {
      showResponse("Failed to load LGAs, check you internet connnection");
    } finally {
      loadingdata.classList.add("hide");
    }
  });

  var saveaccount = document.getElementById("savebutton");
  saveaccount.addEventListener("click", saveSavings, false);

  var retrsavings = document.getElementById("retrievebutton");
  retrsavings.addEventListener("click", retrieveSavings, false);

  var delsgacct = document.getElementById("deletesgbutton");
  delsgacct.addEventListener("click", (e) => {
    if (document.getElementById("accountnumber").value.length < 1 || document.getElementById("location").options[document.getElementById("location").selectedIndex].value.length < 1) return;
    alertConfirm();
  });

  document.getElementById("resetbutton").addEventListener("click", (e) => {
    e.preventDefault();
    resetForm();
    document.getElementById("userphoto").src = "";
    document.getElementById("userphoto2").src = "";
  });

  var confirmbtn = document.getElementById("savingsconfirm-btn");
  confirmbtn.addEventListener("click", deleteSavingsAccount, false);

  document.getElementById("partnerbutton").onclick = function (e) {
    //for(var i=0;i<document.getElementById('numbpersons').value;i++){
    addBioDataInfo();
    //}
  };

  document.getElementById("removebutton").onclick = function (e) {
    var lname = document.getElementsByName("lastname[]");
    var fname = document.getElementsByName("firstname[]");
    var oname = document.getElementsByName("othernames[]");
    if (lname) {
      var ans = confirm("Are you sure you want to remove the bottom partner info?");
      var rwsize = fname.length - 1;
      var thetr0 = lname[rwsize].parentNode.parentNode;
      var thetbl0 = lname[rwsize].parentNode.parentNode.parentNode;
      var thetr1 = fname[rwsize].parentNode.parentNode;
      var thetbl1 = fname[rwsize].parentNode.parentNode.parentNode;
      var thetr2 = oname[rwsize].parentNode.parentNode;
      var thetbl2 = oname[rwsize].parentNode.parentNode.parentNode;
      //alert('thetbl: ' + thetbl.nodeName.toLowerCase() + ' thetr: ' + thetr.nodeName.toLowerCase());
      if (ans) {
        thetbl0.removeChild(thetr0);
        thetbl1.removeChild(thetr1);
        thetbl2.removeChild(thetr2);
        thetr0 = null;
        thetr1 = null;
        thetr2 = null;
      }
    }
  };
};

async function verifyCommercialBankAccount() {
  const bank = document.getElementById("commercialbankname");
  const accountnumber = document.getElementById("commercialaccountnumber");
  const commercialaccountname = document.getElementById("commercialaccountname");
  const confirmbank = document.getElementById("confirmbank");
  const params = new FormData();
  params.append("commercialaccountnumber", accountnumber.value);
  params.append("bankcode", bank.options[bank.selectedIndex].value);

  confirmbank.classList.remove("hide");
  const result = await httpJsonRequest("scripts/verifycommercialbankaccount.php", params);
  confirmbank.classList.add("hide");
  if (result.status && result.data.account_name !== "default") {
    commercialaccountname.value = result.data.account_name;
  } else {
    commercialaccountname.value = "INVALID CREDENTIALS";
    showResponse(result.message);
  }
}

openSavingsInterest = function (e) {
  var params = "menuitem=savingsinterest";
  var request = getAjaxObject();
  showLoader();
  request.open("POST", "savingsinterest.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
      if (request.responseText != null) {
        maindiv.innerHTML = request.responseText;

        var saveaccount = document.getElementById("savebutton");
        saveaccount.addEventListener("click", saveSavingsInterest, false);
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

async function openListSavings() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("viewsavings.php");
  var saveaccount = document.getElementById("savebutton");
  saveaccount.addEventListener("click", (e) => {
    e.preventDefault();
    saveListSavings();
  });

  // var printdoc = document.getElementById("printbutton");
  // printdoc.addEventListener("click", (e) => {
  //   e.preventDefault();
  //   printSavings();
  // });

  // var exportdoc = document.getElementById("exportbutton");
  // exportdoc.addEventListener("click", (e) => {
  //   e.preventDefault();
  //   exportExcel("#resulttable", `SAVINGS_${new Date().toLocaleString().split(",")[0].replace(/["/"]/g, "_")}`);
  // });
};

openCommissions = function (e) {
  var params = "menuitem=commissions";
  var request = getAjaxObject();
  showLoader();
  request.open("POST", "commissions.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
      if (request.responseText != null) {
        maindiv.innerHTML = request.responseText;

        document.getElementById("category").onchange = function (event) {
          var td = document.getElementById("userselected");
          var acct = document.getElementById("category");

          if (acct.value == "User-Selected") {
            td.style.visibility = "visible";
          } else {
            td.style.visibility = "hidden";
          }
        };

        document.getElementById("addbutton").onclick = function (event) {
          var accountnumber = document.getElementById("accountnumber");
          var list = document.getElementById("listview");
          list.innerHTML += accountnumber.value + " - <br />";
        };
        document.getElementById("clearbutton").onclick = function (event) {
          //var accountnumber = document.getElementById('accountnumber');
          var list = document.getElementById("listview");
          list.innerHTML = "";
        };

        var savecom = document.getElementById("comsavebutton");
        savecom.addEventListener("click", saveCommissions, false);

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

saveCommissions = function (e) {
  if (!validateCommissions()) {
    return;
  }
  var request = getAjaxObject();

  showLoader();
  request.open("POST", "scripts/commissionscript.php", true);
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
    }

    e.stopPropagation();
  };

  //request.setRequestHeader('Content-type','application/x-www-form-urlencoded');
  //request.setRequestHeader('Content-length',params.length);
  //request.setRequestHeader('X_FILENAME',document.getElementById('userphotoname').files[0].name);
  request.setRequestHeader("Connection", "close");
  request.send(getCommissionParams());
};

async function retrieveSavings () {
  if (document.getElementById("accountnumber").value.length < 1) {
    toastr.warning("please enter account number to retrieve");
    return;
  }
  const confirmsavings = document.getElementById("confirmsavings");

  var params = new FormData();
  params.append("accountnumber", document.getElementById("accountnumber").value);

  try {
    confirmsavings.classList.remove("hide");
  const result = await httpJsonRequest("scripts/getsavingsaccount.php", params);
  if(result.status) {
    document.getElementById("dateofbirth").value = result.data.dateofbirth;
    // document.getElementById("lga").value = result.data.lga;
    document.getElementById("mothermaidenname").value = result.data.mothermaidenname;
    document.getElementById("accountnumber").value = result.data.accountnumber;
    document.getElementById("interestrate").value = result.data.interestrate;
    document.getElementById("category").value = result.data.category;
    document.getElementById("numbpersons").value = result.data.numbpersons;
    $(`#smsalert option[value='${result.data.sms}']`).prop("selected", true);
    $(`#accountofficer option[value='${result.data.accountofficer}']`).prop("selected", true);
    $(`#stateoforigin option[value='${result.data.stateoforigin}']`).prop("selected", true);
    $(`#maritalstatus option[value='${result.data.maritalstatus}']`).prop("selected", true); 
    $(`#commercialbankname option[value='${result.data.commercial_bankcode}']`).prop("selected", true); 
    document.getElementById("commercialaccountnumber").value = result.data.commercial_bank_accountnumber;
    document.getElementById("commercialaccountname").value = result.data.commercial_bank_accountname;
    document.getElementById("contactaddress").value = result.data.contactaddress;
    document.getElementById("telephone").value = result.data.telephone;
    document.getElementById("occupation").value = result.data.occupation;
    document.getElementById("gender").value = result.data.gender;
    document.getElementById("nextofkin").value = result.data.nextofkin;
    document.getElementById("kinaddress").value = result.data.kinaddress;
    document.getElementById("bvn").value = result.data.bvn;
    document.getElementById("email").value = result.data.email;
    document.getElementById("openingdate").value = result.data.openingdate;

        const state = new FormData();
        state.append("state", result.data.stateoforigin);
        const lgaresult = await httpJsonRequest("scripts/getlgas.php", state);
        if (lgaresult.length < 1) {
          lga.innerHTML = "";
        } else {
          let lgalist = "";
          for (let i = 0; i < lgaresult.length; i++) {
            lgalist += `<option value='${lgaresult[i].lga}'>${lgaresult[i].lga}</option>`;
          }
          lga.innerHTML = lgalist;
        }
        
        $(`#lga option[value='${result.data.lga}']`).prop("selected", true); 

            document.getElementById("introducedby").value = result.data.introducedby;
            document.getElementById("introduceraccountno").value = result.data.introduceraccountno;
            document.getElementById("mandate").value = result.data.mandate;
            document.getElementById("accountname").value = result.data.accountname;

            var partners = document.getElementById("numbpersons").value;
            var alnames = result.data.lastname;
            var lnames = alnames.split("|");
            var afnames = result.data.firstname;
            var fnames = afnames.split("|");
            var aonames = result.data.othernames;
            var onames = aonames.split("|");

            document.getElementById("lastname").value = lnames[0];
            document.getElementById("firstname").value = fnames[0];
            document.getElementById("othernames").value = onames[0];
            var imgtag = document.getElementById("userphoto");
            var imgtag2 = document.getElementById("userphoto2");
            try {
              imgtag.src = "images/" + result.data.userphotoname;
            } catch (ex) {}
            try {
              imgtag2.src = "images/" + result.data.userphotoname2;
            } catch (ex) {}
  
            if (partners > 1) {
              for (var i = 0; i < partners - 1; i++) {
                addBioDataInfo();
              }
              var ilnames = document.getElementsByName("lastname[]");
              var ifnames = document.getElementsByName("firstname[]");
              var ionames = document.getElementsByName("othernames[]");
              for (var i = 0; i < partners - 1; i++) {
                ilnames[i].value = lnames[i + 1];
                ifnames[i].value = fnames[i + 1];
                ionames[i].value = onames[i + 1];
              }
            }
  } else {
    
    $(`#smsalert option[value='']`).prop("selected", true);
    $(`#stateoforigin option[value='']`).prop("selected", true);
    $(`#maritalstatus option[value='']`).prop("selected", true);
    $(`#commercialbankname option[value='']`).prop("selected", true);
    
    var imgtag = document.getElementById("userphoto");
    var imgtag2 = document.getElementById("userphoto2");
    imgtag.src = "";
    imgtag2.src = "";
    resetForm();
    showResponse("Account number does not match any savings record");
  }
} catch({message: error}) {
  showResponse(error)
} finally {
  confirmsavings.classList.add("hide");
}
};

deleteSavingsAccount = function (e) {
  if (
    document.getElementById("accountnumber").value.length < 1 ||
    document.getElementById("location").options[document.getElementById("location").selectedIndex].value.length < 1
  )
    return;

  var params =
    "accountnumber=" +
    document.getElementById("accountnumber").value +
    "&location=" +
    document.getElementById("location").options[document.getElementById("location").selectedIndex].value;
  var request = getAjaxObject();

  showLoader();
  request.open("POST", "scripts/deletesavingsaccount.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4) {
      hideLoader();
      if (request.status == 200) {
        showResponse(request.responseText);
        if (request.responseText != "Access denied") {
          resetForm();
          document.getElementById("userphoto").src = "";
          document.getElementById("userphoto2").src = "";
        }
      } else {
        // showResponse('Error reading xml:  ' + request.status);
      }
    }
    e.stopPropagation();
  };

  request.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
  request.setRequestHeader("Content-length", params.length);
  request.setRequestHeader("Connection", "close");
  request.send(encodeURI(params));
};

function getViewParams() {
  const params = new FormData();
  params.append("start", document.getElementById("startdate").value);
  params.append("end", document.getElementById("enddate").value);
  return params;
}

async function openViewCommissions() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("viewsavingscommissions.php");

  const viewbtn = document.getElementById("savebutton");
  viewbtn.addEventListener("click", (e) => {
    e.preventDefault();
    viewCommissions();
  });

  // const printbutton = document.getElementById("printbutton");
  // printbutton.addEventListener("click", (e) => {
  //   e.preventDefault();
  //   printResult();
  // });

  // var exportdoc = document.getElementById("exportbutton");
  // exportdoc.addEventListener("click", (e) => {
  //   e.preventDefault();
  //   exportExcel("#resulttable", `SAVINGS_COMMISSION_${new Date().toLocaleString().split(",")[0].replace(/["/"]/g, "_")}`);
  // });
}

async function openViewSavingsInterest() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("viewsavingsinterest.php");

  const viewbtn = document.getElementById("savebutton");
  viewbtn.addEventListener("click", (e) => {
    e.preventDefault();
    viewSavingsInterest();
  });

  // const printbutton = document.getElementById("printbutton");
  // printbutton.addEventListener("click", (e) => {
  //   e.preventDefault();
  //   printResult();
  // });

  // var exportdoc = document.getElementById("exportbutton");
  // exportdoc.addEventListener("click", (e) => {
  //   e.preventDefault();
  //   exportExcel("#resulttable", `SAVINGS_COMMISSION_${new Date().toLocaleString().split(",")[0].replace(/["/"]/g, "_")}`);
  // });
}

async function viewCommissions() {
  document.getElementById("resultdiv").innerHTML = await httpRequest("scripts/viewsavingscommissionsscript.php", getViewParams());
  document.getElementById("resultdiv").style.visibility = "visible";
  // document.getElementById("printbutton").style.visibility = "visible";
  // document.getElementById("exportbutton").style.visibility = "visible";
}

async function viewSavingsInterest() {
  document.getElementById("resultdiv").innerHTML = await httpRequest("scripts/viewsavingsinterestscript.php", getViewParams());
  document.getElementById("resultdiv").style.visibility = "visible";
  // document.getElementById("printbutton").style.visibility = "visible";
  // document.getElementById("exportbutton").style.visibility = "visible";
}


// Send email to saving account
async function openSavingsEmail() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("savingsemail.php");
  const selectall = document.getElementById("selectall");
  const resetall = document.getElementById("reset");
  const sendbtn = document.getElementById("send");
  const individualreset = document.getElementById("individualreset");
  const individualselect = document.getElementById("individualselect");

  $("#myTab a").on("click", function (e) {
    e.preventDefault();
    $(this).tab("show");
  });

  function reset() {
    document.querySelectorAll(".form-check-input").forEach((checkbox) => (checkbox.checked = false));
    document.querySelector("#subject").value = "";
    document.querySelector("#message").value = "";
  }

  selectall.addEventListener("change", (e) => {
    e.preventDefault();
    if (e.target.checked) {
      selectAll();
    }
  });
  resetall.addEventListener("click", (e) => {
    e.preventDefault();
    reset();
  });

  individualselect.addEventListener("click", (e) => {
    e.preventDefault();
    checkTab("#individual .form-check-input");
  });
  individualreset.addEventListener("click", (e) => {
    e.preventDefault();
    resetTab("#individual .form-check-input");
  });

  sendbtn.addEventListener("click", (e) => {
    e.preventDefault();
    sendSavingsEmail();
  });
}

function getChecks() {
  let values = [];
  document.querySelectorAll(".form-check-input").forEach((checkbox) => {
    if (checkbox.checked) {
      if (!values.includes(checkbox.value)) {
        values.push(checkbox.value);
      }
    }
  });
  return values;
}

function getCheckedAccount() {
  let values = [];
  document.querySelectorAll(".form-check-input").forEach((checkbox) => {
    if (checkbox.checked) {
      if (!values.includes(checkbox.getAttribute("data-account"))) {
        values.push(checkbox.getAttribute("data-account"));
      }
    }
  });
  return values;
}

function validateSavingsEmailParams() {
  var flag = 1;
  var mssg = "";
  var checked = 0;

  if (document.getElementById("subject").value.length < 1) {
    mssg += "Email subject is empty<br />";
    flag = 0;
  }

  if (document.getElementById("message").value.length < 1) {
    mssg += "Message is empty <br />";
    flag = 0;
  }

  document.querySelectorAll(".form-check-input").forEach((check) => {
    if (check.checked) {
      checked++;
    }
  });

  if (checked === 0) {
    mssg += "Please select a recipient <br />";
    flag = 0;
  }

  if (flag == 0) {
    toastr.error(mssg);
    return false;
  } else {
    return true;
  }
}

function validateSavingsSMSParams() {
  var flag = 1;
  var mssg = "";
  var checked = 0;

  if (document.getElementById("message").value.length < 1) {
    mssg += "Message is empty <br />";
    flag = 0;
  }

  document.querySelectorAll(".form-check-input").forEach((check) => {
    if (check.checked) {
      checked++;
    }
  });

  if (checked === 0) {
    mssg += "Please select a recipient <br />";
    flag = 0;
  }

  if (flag == 0) {
    toastr.error(mssg);
    return false;
  } else {
    return true;
  }
}

function getSavingsSMSParams() {
  const params = new FormData();
  params.append("telephones", getChecks());
  params.append("clientsaccountnumbers", getCheckedAccount());
  params.append("message", document.querySelector("#message").value);
  return params;
}

function getSavingsEmailParams() {
  const params = new FormData();
  params.append("emails", getChecks());
  params.append("clientsaccountnumbers", getCheckedAccount());
  params.append("subject", document.querySelector("#subject").value);
  params.append("message", document.querySelector("#message").value);
  return params;
}

async function sendSavingsEmail() {
  if (!validateSavingsEmailParams()) return;
  const result = await httpRequest("scripts/sendgroupemail.php", getSavingsEmailParams());
  showResponse(result);
}
function getSavingEmailParams() {
  const params = new FormData();
  params.append("emails", getChecks());
  params.append("subject", document.querySelector("#subject").value);
  params.append("message", document.querySelector("#message").value);
  return params;
}


// Send sms to saving account
async function sendSavingsSMS() {
  if (!validateSavingsSMSParams()) return;
  const result = await httpRequest("scripts/sendgroupsms.php", getSavingsSMSParams());
  showResponse(result);
}

async function openSavingsSMS() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("savingssms.php");
  const selectall = document.getElementById("selectall");
  const resetall = document.getElementById("reset");
  const sendbtn = document.getElementById("send");
  const individualreset = document.getElementById("individualreset");
  const individualselect = document.getElementById("individualselect");

  $("#myTab a").on("click", function (e) {
    e.preventDefault();
    $(this).tab("show");
  });

  function reset() {
    document.querySelectorAll(".form-check-input").forEach((checkbox) => (checkbox.checked = false));
    document.querySelector("#message").value = "";
  }

  selectall.addEventListener("change", (e) => {
    e.preventDefault();
    if (e.target.checked) {
      selectAll();
    }
  });
  resetall.addEventListener("click", (e) => {
    e.preventDefault();
    reset();
  });

  individualselect.addEventListener("click", (e) => {
    e.preventDefault();
    checkTab("#individual .form-check-input");
  });
  
  individualreset.addEventListener("click", (e) => {
    e.preventDefault();
    resetTab("#individual .form-check-input");
  });

  sendbtn.addEventListener("click", (e) => {
    e.preventDefault();
    sendSavingsSMS();
  });
}

async function openMySavingsAccount() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("scripts/viewmysavingsaccounts.php");

  // var printdoc = document.getElementById("printbutton");
  // if (printdoc) printdoc.addEventListener("click", printResult, false);

  // const exportbtn = document.getElementById("exportbutton");
  // if (exportbtn)
  //   exportbtn.addEventListener("click", (e) => {
  //     e.preventDefault();
  //     exportExcel("#resulttable", `mysavings`);
  //   });
}

async function loadSavingsDetail(accountnumber) {
  await openSavings();
  document.getElementById("accountnumber").value = accountnumber;
  await retrieveSavings();
}


var addsavingsaccount = document.getElementById("addsavingsaccount");
if (addsavingsaccount) addsavingsaccount.addEventListener("click", openSavings, false);

var applysavingsinterests = document.getElementById("applysavingsinterests");
if (applysavingsinterests) applysavingsinterests.addEventListener("click", openSavingsInterest, false);

var viewsavingsinterests = document.getElementById("viewsavingsinterests");
if (viewsavingsinterests) viewsavingsinterests.addEventListener("click", openViewSavingsInterest, false);

var viewsavingsaccounts = document.getElementById("viewsavingsaccounts");
if (viewsavingsaccounts) viewsavingsaccounts.addEventListener("click", openListSavings, false);

var applycommissions = document.getElementById("applycommissions");
if (applycommissions) applycommissions.addEventListener("click", openCommissions, false);

var viewsavingscommissions = document.getElementById("viewsavingscommissions");
if (viewsavingscommissions) viewsavingscommissions.addEventListener("click", openViewCommissions, false);

var viewsavingsemail = document.getElementById('viewsavingsemail');
if (viewsavingsemail) viewsavingsemail.addEventListener('click', openSavingsEmail, false);

var viewsavingssms = document.getElementById('viewsavingssms');
if (viewsavingssms) viewsavingssms.addEventListener('click', openSavingsSMS, false);

var mysavingsaccounts = document.getElementById("mysavingsaccounts");
if (mysavingsaccounts) mysavingsaccounts.addEventListener("click", openMySavingsAccount, false);
