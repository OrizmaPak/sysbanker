function validatePCurrent() {
  var flag = 1;
  var mssg = "";
  const dateofbirth = document.getElementById("dateofbirth");
  const lga = document.getElementById("lga");
  const stateoforigin = document.getElementById("stateoforigin");
  const maritalstatus = document.getElementById("maritalstatus");

  if (dateofbirth.value.length < 1) {
    mssg += "Date of birth is empty <br />";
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

  if (document.getElementById("cotrate").value.length < 1 || isNaN(parseFloat(document.getElementById("cotrate").value))) {
    mssg += "cot rate is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("accountofficer").value.length < 1) {
    mssg += "Please select account officer <br />";
    flag = 0;
  }
  if (document.getElementById("openingdate").value.length < 1) {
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
  // if (document.getElementById("othernames").value.length < 1) {
  //   mssg += "Other Names is Invalid <br />";
  //   flag = 0;
  // }
  if (document.getElementById("contactaddress").value.length < 1) {
    mssg += "Contact Address is Invalid <br />";
    flag = 0;
  }
  var semail = /^[\w]+(\.[\w]+)*@([\w]+\.)+[a-z]{2,7}$/i;
  if (document.getElementById("email").value.length < 1 || !semail.test(document.getElementById("email").value)) {
    mssg += "Email is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("telephone").value.length < 1) {
    mssg += "Phone is Invalid <br />";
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

  if (document.getElementById("refereename").value.length < 1) {
    mssg += "referee name is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("refereeaddress").value.length < 1) {
    mssg += "referee address is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("refereebank").value.length < 1) {
    mssg += "referee bank is Invalid <br />";
    flag = 0;
  }

  if (document.getElementById("refereeaccount").value.length < 1) {
    mssg += "referee account is Invalid <br />";
    flag = 0;
  }

  if (document.getElementById("refereename2").value.length < 1) {
    mssg += "second referee name is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("refereeaddress2").value.length < 1) {
    mssg += "second referee address is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("refereebank2").value.length < 1) {
    mssg += "second referee bank is Invalid <br />";
    flag = 0;
  }

  if (document.getElementById("refereeaccount2").value.length < 1) {
    mssg += "second referee account is Invalid <br />";
    flag = 0;
  }

  if (flag == 0) {
    toastr.error(mssg);
    return false;
  } else {
    return true;
  }
}

function validateGCurrent() {
  var flag = 1;
  var mssg = "";
  //   if (document.getElementById("accountnumber").value.length < 1) {
  //     mssg += "account number is Invalid <br />";
  //     flag = 0;
  //   }
  if (document.getElementById("cotrate").value.length < 1 || isNaN(parseFloat(document.getElementById("cotrate").value))) {
    mssg += "cot rate is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("accountofficer").value.length < 1) {
    mssg += "Please select account officer <br />";
    flag = 0;
  }
  if (document.getElementById("openingdate").value.length < 1) {
    mssg += "Please select date <br />";
    flag = 0;
  }

  if (document.getElementById("contactaddress").value.length < 1) {
    mssg += "Contact Address is Invalid <br />";
    flag = 0;
  }
  // var semail = /^[\w]+(\.[\w]+)*@([\w]+\.)+[a-z]{2,7}$/i;
  // if (document.getElementById("email").value.length < 1 || !semail.test(document.getElementById("email").value)) {
  //   mssg += "Email is Invalid <br />";
  //   flag = 0;
  // }
  if (document.getElementById("telephone").value.length < 1) {
    mssg += "Phone is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("registeredname").value.length < 1) {
    mssg += "registered name is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("registerednumber").value.length < 1) {
    mssg += "registered number is invalid <br />";
    flag = 0;
  }
  if (document.getElementById("businessnature").value.length < 1) {
    mssg += "nature of business is invalid <br />";
    flag = 0;
  }
  if (document.getElementById("numbpersons").value.length < 1 || isNaN(parseInt(document.getElementById("numbpersons").value))) {
    mssg += "number of partners is Invalid <br />";
    flag = 0;
  }

  if (document.getElementById("refereename").value.length < 1) {
    mssg += "referee name is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("refereeaddress").value.length < 1) {
    mssg += "referee address is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("refereebank").value.length < 1) {
    mssg += "referee bank is Invalid <br />";
    flag = 0;
  }

  if (document.getElementById("refereeaccount").value.length < 1) {
    mssg += "referee account is Invalid <br />";
    flag = 0;
  }

  if (document.getElementById("refereename2").value.length < 1) {
    mssg += "second referee name is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("refereeaddress2").value.length < 1) {
    mssg += "second referee address is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("refereebank2").value.length < 1) {
    mssg += "second referee bank is Invalid <br />";
    flag = 0;
  }

  if (document.getElementById("refereeaccount2").value.length < 1) {
    mssg += "second referee account is Invalid <br />";
    flag = 0;
  }
  var lnames = document.getElementsByName("lastname[]");
  var fnames = document.getElementsByName("firstname[]");
  var onames = document.getElementsByName("othernames[]");
  if (lnames) {
    var rs = lnames.length;
    try {
      if (document.getElementById("numbpersons").value != rs) {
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

function getPCurrentParams() {
  var paramstr = new FormData();
  const dateofbirth = document.getElementById("dateofbirth");
  const lga = document.getElementById("lga");
  const mothermaidenname = document.getElementById("mothermaidenname");
  const stateoforigin = document.getElementById("stateoforigin");
  const maritalstatus = document.getElementById("maritalstatus");
  const smsalert = document.getElementById("smsalert");

  paramstr.append("maritalstatus", maritalstatus.options[maritalstatus.selectedIndex].value);
  paramstr.append("stateoforigin", stateoforigin.options[stateoforigin.selectedIndex].value);
  paramstr.append("mothermaidenname", mothermaidenname.value);
  paramstr.append("dateofbirth", dateofbirth.value);
  paramstr.append("lga", lga.value);
  paramstr.append("sms", smsalert.options[smsalert.selectedIndex].value);
  paramstr.append("accountnumber", document.getElementById("accountnumber").value);
  paramstr.append("bvn", document.getElementById("bvn").value);
  paramstr.append("cotrate", document.getElementById("cotrate").value);
  paramstr.append("accountofficer", document.getElementById("accountofficer").value);
  paramstr.append("openingdate", document.getElementById("openingdate").value);

  paramstr.append("lastname", document.getElementById("lastname").value);
  paramstr.append("firstname", document.getElementById("firstname").value);
  paramstr.append("othernames", document.getElementById("othernames").value);

  paramstr.append("contactaddress", document.getElementById("contactaddress").value);
  paramstr.append("email", document.getElementById("email").value);
  paramstr.append("telephone", document.getElementById("telephone").value);
  paramstr.append("occupation", document.getElementById("occupation").value);
  paramstr.append("gender", document.getElementById("gender").options[document.getElementById("gender").selectedIndex].value);

  paramstr.append("refereename", document.getElementById("refereename").value);
  paramstr.append("refereeaddress", document.getElementById("refereeaddress").value);
  paramstr.append("refereebank", document.getElementById("refereebank").value);
  paramstr.append("refereeaccount", document.getElementById("refereeaccount").value);

  paramstr.append("refereename2", document.getElementById("refereename2").value);
  paramstr.append("refereeaddress2", document.getElementById("refereeaddress2").value);
  paramstr.append("refereebank2", document.getElementById("refereebank2").value);
  paramstr.append("refereeaccount2", document.getElementById("refereeaccount2").value);

  try {
    paramstr.append("photofilename", document.getElementById("userphotoname").files[0].name);
    paramstr.append("userphotoname", document.getElementById("userphotoname").files[0]);

    paramstr.append("photofilename2", document.getElementById("userphotoname2").files[0].name);
    paramstr.append("userphotoname2", document.getElementById("userphotoname2").files[0]);

    paramstr.append("status", document.getElementById("userphotoname").files[0].size);
  } catch (exc) {
    paramstr.append("photofilename", "-");
    paramstr.append("userphotoname", "-");

    paramstr.append("photofilename2", "-");
    paramstr.append("userphotoname2", "-");

    paramstr.append("status", "-");
  }
  return paramstr;
}

function getGCurrentParams() {
  var paramstr = new FormData();

  const smsalert = document.getElementById("smsalert");
  paramstr.append("sms", smsalert.options[smsalert.selectedIndex].value);
  paramstr.append("accountnumber", document.getElementById("accountnumber").value);
  paramstr.append("bvn", document.getElementById("bvn").value);
  paramstr.append("cotrate", document.getElementById("cotrate").value);
  paramstr.append("accountofficer", document.getElementById("accountofficer").value);
  paramstr.append("openingdate", document.getElementById("openingdate").value);

  var alnames = "";
  var afnames = "";
  var aonames = "";
  if (document.getElementById("numbpersons").value > 1) {
    var lnames = document.getElementsByName("lastname[]");
    for (var i = 0; i < document.getElementById("numbpersons").value; i++) {
      alnames += alnames == "" ? lnames[i].value : "|" + lnames[i].value;
    }
    var fnames = document.getElementsByName("firstname[]");
    for (var i = 0; i < document.getElementById("numbpersons").value; i++) {
      afnames += afnames == "" ? fnames[i].value : "|" + fnames[i].value;
    }
    var onames = document.getElementsByName("othernames[]");
    for (var i = 0; i < document.getElementById("numbpersons").value; i++) {
      aonames += aonames == "" ? onames[i].value : "|" + onames[i].value;
    }
  }
  paramstr.append("lastname", alnames);
  paramstr.append("firstname", afnames);
  paramstr.append("othernames", aonames);

  paramstr.append("contactaddress", document.getElementById("contactaddress").value);
  paramstr.append("email", document.getElementById("email").value);
  paramstr.append("telephone", document.getElementById("telephone").value);
  paramstr.append("registeredname", document.getElementById("registeredname").value);
  paramstr.append("registerednumber", document.getElementById("registerednumber").value);
  paramstr.append("businessnature", document.getElementById("businessnature").value);
  paramstr.append("numbpersons", document.getElementById("numbpersons").value);

  paramstr.append("refereename", document.getElementById("refereename").value);
  paramstr.append("refereeaddress", document.getElementById("refereeaddress").value);
  paramstr.append("refereebank", document.getElementById("refereebank").value);
  paramstr.append("refereeaccount", document.getElementById("refereeaccount").value);

  paramstr.append("refereename2", document.getElementById("refereename2").value);
  paramstr.append("refereeaddress2", document.getElementById("refereeaddress2").value);
  paramstr.append("refereebank2", document.getElementById("refereebank2").value);
  paramstr.append("refereeaccount2", document.getElementById("refereeaccount2").value);

  try {
    paramstr.append("photofilename", document.getElementById("userphotoname").files[0].name);
    paramstr.append("userphotoname", document.getElementById("userphotoname").files[0]);

    paramstr.append("photofilename2", document.getElementById("userphotoname2").files[0].name);
    paramstr.append("userphotoname2", document.getElementById("userphotoname2").files[0]);

    paramstr.append("status", document.getElementById("userphotoname").files[0].size);
  } catch (exc) {
    paramstr.append("photofilename", "-");
    paramstr.append("userphotoname", "-");

    paramstr.append("photofilename2", "-");
    paramstr.append("userphotoname2", "-");

    paramstr.append("status", "-");
  }
  return paramstr;
}

async function openPersonalCurrent() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("personalcurrent.php");
  document.getElementById("userphotoname").onchange = function (event) {
    var selectedfile = event.target.files[0];
    var reader = new FileReader();

    var imgtag = document.getElementById("userphoto");
    imgtag.title = selectedfile.name;

    reader.onload = function (event) {
      imgtag.src = event.target.result;
    };
    reader.readAsDataURL(selectedfile);
  };

  document.getElementById("userphotoname2").onchange = function (event) {
    selectedfile2 = event.target.files[0];
    var reader = new FileReader();
    var imgtag2 = document.getElementById("userphoto2");
    imgtag2.title = selectedfile2.name;

    reader.onload = function (event) {
      imgtag2.src = event.target.result;
    };
    reader.readAsDataURL(selectedfile2);
  };

  var saveaccount = document.getElementById("savebutton");
  saveaccount.addEventListener("click", savePCurrent, false);

  var retrpcurrent = document.getElementById("retrievebutton");
  retrpcurrent.addEventListener("click", retrievePCurrent, false);

  var delpcacct = document.getElementById("deletepcbutton");
  delpcacct.addEventListener("click", e => {
    document.getElementById("pcurrentconfirmmodal").classList.remove("hide");
  });

  document.getElementById("pcurrentconfirm-btn").addEventListener("click", e => {
    deletePCurrentAccount();
  })

  const bvn = document.getElementById("bvn");
  const confirmbvn = document.getElementById("confirmbvn");

  document.getElementById("resetbutton").addEventListener("click", (e) => {
    e.preventDefault();
    resetForm();
    document.getElementById("userphoto").src = "";
    document.getElementById("userphoto2").src = "";
  });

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

  document.getElementById("stateoforigin").addEventListener("change", async (e) => {
    const loadingdata = document.getElementById("loadinglgas");
    const lgas = document.getElementById("lgas");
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
};

async function openGroupCurrent() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("groupcurrent.php");
  document.getElementById("userphotoname").onchange = function (event) {
    var selectedfile = event.target.files[0];
    document.getElementById("sysfootpanel").innerHTML = selectedfile.name;
    var reader = new FileReader();

    var imgtag = document.getElementById("userphoto");
    imgtag.title = selectedfile.name;

    reader.onload = function (event) {
      imgtag.src = event.target.result;
    };
    reader.readAsDataURL(selectedfile);
  };

  document.getElementById("userphotoname2").onchange = function (event) {
    selectedfile2 = event.target.files[0];
    document.getElementById("sysfootpanel").innerHTML = selectedfile2.name;
    var reader = new FileReader();
    var imgtag2 = document.getElementById("userphoto2");
    imgtag2.title = selectedfile2.name;

    reader.onload = function (event) {
      imgtag2.src = event.target.result;
    };
    reader.readAsDataURL(selectedfile2);
  };

  const bvn = document.getElementById("bvn");
  const confirmbvn = document.getElementById("confirmbvn");

  document.getElementById("verifybvnbtn").addEventListener("click", async (e) => {
    e.preventDefault();
    if (bvn.value.trim() === "") {
      toastr.warning("please enter bvn to verify");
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

  var saveaccount = document.getElementById("savebutton");
  saveaccount.addEventListener("click", saveGCurrent, false);

  var retrgcurrent = document.getElementById("retrievebutton");
  retrgcurrent.addEventListener("click", retrieveGCurrent, false);

  var delgcacct = document.getElementById("deletegcbutton");
  delgcacct.addEventListener("click", deleteGCurrentAccount, false);

  document.getElementById("partnerbutton").onclick = function (e) {
    addBioDataInfo();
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

async function openListPersonalCurrent() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("viewpersonalcurrent.php");
  var saveaccount = document.getElementById("savebutton");
  saveaccount.addEventListener("click", (e) => {
    e.preventDefault();
    saveListPersonalCurrent();
  });

  // var printbutton = document.getElementById("printbutton");
  // printbutton.addEventListener("click", (e) => {
  //   printResult();
  // });

  // var exportdoc = document.getElementById("exportbutton");
  // exportdoc.addEventListener("click", (e) => {
  //   e.preventDefault();
  //   exportExcel("#resulttable", `PERSONAL_CURRENT_${new Date().toLocaleString().split(",")[0].replace(/["/"]/g, "_")}`);
  // });
}

async function openListGroupCurrent() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("viewgroupcurrent.php");
  var saveaccount = document.getElementById("savebutton");
  saveaccount.addEventListener("click", e => {
    e.preventDefault();
    saveListGroupCurrent();
  });

  // var printbutton = document.getElementById("printbutton");
  // printbutton.addEventListener("click", (e) => {
  //   printResult();
  // });

  // var exportdoc = document.getElementById("exportbutton");
  // exportdoc.addEventListener("click", (e) => {
  //   e.preventDefault();
  //   exportExcel("#resulttable", `GROUP_CURRENT_${new Date().toLocaleString().split(",")[0].replace(/["/"]/g, "_")}`);
  // });
}

async function savePCurrent() {
  if (!validatePCurrent()) return;
  const result = await httpRequest("scripts/personalcurrentscript.php", getPCurrentParams());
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
                    <button onclick='openPersonalCurrent()' class='btn btn-sm btn-success text-white m-1'>Add&nbsp;New</button>
                </div>
                ${result}
            </div>
        </div>`;
  }
}

async function saveGCurrent() {
  if (!validateGCurrent()) return;
  const result = await httpRequest("scripts/groupcurrentscript.php", getGCurrentParams());
  document.getElementById("sysmainpanel").innerHTML = `
  <div class='d-flex justify-content-center mt-5'>
    <div class='bg-light shadow p-2' id="printcontainer">
        <div class='d-flex justify-content-center p-2'>
            <button onclick='openGroupCurrent()' class='btn btn-sm btn-success text-white m-1'>Add&nbsp;New</button>
        </div>
        ${result}
    </div`;
};

async function saveListPersonalCurrent(pageno = 1) {
  var paramstr = new FormData();
  let listlimit = document.getElementById("listlimit");
  paramstr.append("limit", listlimit ? listlimit.value : 20);
  paramstr.append("startdate", document.getElementById("startdate").value);
  paramstr.append("enddate", document.getElementById("enddate").value);
  paramstr.append("pageno", pageno);

  document.getElementById("resultdiv").innerHTML = await httpRequest("scripts/viewpersonalscript.php",  paramstr);
};

async function saveListGroupCurrent(pageno = 1) {
  var paramstr = new FormData();
  let listlimit = document.getElementById("listlimit");
  paramstr.append("limit", listlimit ? listlimit.value : 20);
  paramstr.append("startdate", document.getElementById("startdate").value);
  paramstr.append("enddate", document.getElementById("enddate").value);
  paramstr.append("pageno", pageno);

  document.getElementById("resultdiv").innerHTML = await httpRequest("scripts/viewgroupscript.php",  paramstr);
};

async function retrievePCurrent() {
  if (document.getElementById("accountnumber").value.length < 1) {
    toastr.error("Enter account number to retrieve account details");
    return;
  }

  const params = new FormData();
  params.append("accountnumber", document.getElementById("accountnumber").value);
  const loadingdata = document.getElementById("loadingdata");
  try {
    loadingdata.classList.remove("hide");
    const result = await httpJsonRequest("scripts/getpersonalcurrent.php", params);

    if (result.status) {
      document.getElementById("accountnumber").value = result.data.accountnumber;     
      document.getElementById("bvn").value = result.data.bvn;
      document.getElementById("cotrate").value = result.data.cotrate;
      document.getElementById("accountofficer").value = result.data.accountofficer;
      document.getElementById("dateofbirth").value = result.data.dateofbirth;
      // document.getElementById("lga").value = result.data.lga;
      document.getElementById("mothermaidenname").value = result.data.mothermaidenname;
      $(`#smsalert option[value='${result.data.sms}']`).prop("selected", true);
      $(`#stateoforigin option[value='${result.data.stateoforigin}']`).prop("selected", true);
      $(`#maritalstatus option[value='${result.data.maritalstatus}']`).prop("selected", true);
      document.getElementById("openingdate").value = result.data.openingdate;
      document.getElementById("lastname").value = result.data.lastname;
      document.getElementById("firstname").value = result.data.firstname;
      document.getElementById("othernames").value = result.data.othernames;
      document.getElementById("contactaddress").value = result.data.contactaddress;
      document.getElementById("email").value = result.data.email;
      document.getElementById("telephone").value = result.data.telephone;
      document.getElementById("occupation").value = result.data.occupation;
      document.getElementById("gender").value = result.data.gender;
      document.getElementById("refereename").value = result.data.refereename;
      document.getElementById("refereeaddress").value = result.data.refereeaddress;
      document.getElementById("refereebank").value = result.data.refereebank;
      document.getElementById("refereeaccount").value = result.data.refereeaccount;
      document.getElementById("refereename2").value = result.data.refereename2;
      document.getElementById("refereeaddress2").value = result.data.refereeaddress2;
      document.getElementById("refereebank2").value = result.data.refereebank2;
      document.getElementById("refereeaccount2").value = result.data.refereeaccount2;

      document.getElementById("userphoto").src = "images/" + result.data.userphotoname;
      document.getElementById("userphoto2").src = "images/" + result.data.userphotoname2;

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
    } else {
      resetForm();
      document.getElementById("userphoto").src = "";
      document.getElementById("userphoto2").src = "";
      $(`#smsalert option[value='']`).prop("selected", true);
      $(`#stateoforigin option[value='']`).prop("selected", true);
      $(`#maritalstatus option[value='']`).prop("selected", true);
      showResponse("no record found");
    }
  } catch ({ message: error }) {
    showResponse(error);
  } finally {
    loadingdata.classList.add("hide");
  }
}

async function retrieveGCurrent() {
  if (document.getElementById("accountnumber").value.length < 1) {
    toastr.error("Enter account number to retrieve account details");
    return;
  }

  const params = new FormData();
  params.append("accountnumber", document.getElementById("accountnumber").value);
  const loadingdata = document.getElementById("loadingdata");
  try {
    loadingdata.classList.remove("hide");
    const result = await httpJsonRequest("scripts/getgroupcurrent.php", params);

    if (result.status) {
      document.getElementById("accountnumber").value = result.data.accountnumber;
      document.getElementById("bvn").value = result.data.bvn;
      document.getElementById("cotrate").value = result.data.cotrate;
      $(`#smsalert option[value='${result.data.sms}']`).prop("selected", true);
      $(`#accountofficer option[value='${result.data.accountofficer}']`).prop("selected", true);
      document.getElementById("openingdate").value = result.data.openingdate;
      document.getElementById("registeredname").value = result.data.registeredname;
      document.getElementById("registerednumber").value = result.data.registerednumber;
      document.getElementById("businessnature").value = result.data.businessnature;
      document.getElementById("contactaddress").value = result.data.contactaddress;
      document.getElementById("email").value = result.data.email;
      document.getElementById("telephone").value = result.data.telephone;
      document.getElementById("numbpersons").value = result.data.numbpersons;
      document.getElementById("refereename").value = result.data.refereename;
      document.getElementById("refereeaddress").value = result.data.refereeaddress;
      document.getElementById("refereebank").value = result.data.refereebank;
      document.getElementById("refereeaccount").value = result.data.refereeaccount;
      document.getElementById("refereename2").value = result.data.refereename2;
      document.getElementById("refereeaddress2").value = result.data.refereeaddress2;
      document.getElementById("refereebank2").value = result.data.refereebank2;
      document.getElementById("refereeaccount2").value = result.data.refereeaccount2;

      document.getElementById("userphoto").src = "images/" + result.data.userphotoname;
      document.getElementById("userphoto2").src = "images/" + result.data.userphotoname2;

      let partners = result.data.numbpersons;
      if (partners > 0) {
        for (var i = 0; i < partners; i++) {
          addBioDataInfo();
        }
        var ilnames = document.getElementsByName("lastname[]");
        var ifnames = document.getElementsByName("firstname[]");
        var ionames = document.getElementsByName("othernames[]");
        let lnames = result.data.lastname.split("|");
        let fnames = result.data.firstname.split("|");
        let onames = result.data.othernames.split("|");
        for (var i = 0; i < partners; i++) {
          ilnames[i].value = lnames[i];
          ifnames[i].value = fnames[i];
          ionames[i].value = onames[i];
        }
      }
    } else {
      resetForm();
      document.getElementById("userphoto").src = "";
      document.getElementById("userphoto2").src = "";
      $(`#smsalert option[value='']`).prop("selected", true);
      showResponse("no record found");
      var lname = document.getElementsByName("lastname[]");
      var fname = document.getElementsByName("firstname[]");
      var oname = document.getElementsByName("othernames[]");
      if (lname) {
        var rwsize = fname.length - 1;
        var thetr0 = lname[rwsize].parentNode.parentNode;
        var thetbl0 = lname[rwsize].parentNode.parentNode.parentNode;
        var thetr1 = fname[rwsize].parentNode.parentNode;
        var thetbl1 = fname[rwsize].parentNode.parentNode.parentNode;
        var thetr2 = oname[rwsize].parentNode.parentNode;
        var thetbl2 = oname[rwsize].parentNode.parentNode.parentNode;
        thetbl0.removeChild(thetr0);
        thetbl1.removeChild(thetr1);
        thetbl2.removeChild(thetr2);
        thetr0 = null;
        thetr1 = null;
        thetr2 = null;
      }
    }
  } catch ({ message: error }) {
    console.error(error);
  } finally {
    loadingdata.classList.add("hide");
  }
}

async function deletePCurrentAccount() {
  if (document.getElementById("accountnumber").value.length < 1) {
    showResponse("please provide account number");
    return;
  }

  const params = new FormData();
  params.append("accountnumber", document.getElementById("accountnumber").value);
  params.append("location", document.getElementById("location").options[document.getElementById("location").selectedIndex].value);

  try {
      const result = await httpRequest("scripts/deletecurrentaccount.php", params);
      showResponse(result);
  } catch  ({  message: error  }) {
    showResponse(error);
  }
};

deleteGCurrentAccount = function (e) {
  if (document.getElementById("accountnumber").value.length < 1 || document.getElementById("location").options[document.getElementById("location").selectedIndex].value.length < 1) return;

  var params = "accountnumber=" + document.getElementById("accountnumber").value + "&location=" + document.getElementById("location").options[document.getElementById("location").selectedIndex].value;
  var request = getAjaxObject();

  showLoader();
  request.open("POST", "scripts/deletegcurrentaccount.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4) {
      if (request.status == 200) {
        hideLoader();
        if (request.responseXML != null) {
          showResponse(request.responseXML);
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

function validateCurrentMaintenanceCharge() {
  var flag = 1;
  var mssg = "";
  if (document.getElementById("credit").value.length < 1 || document.getElementById("credit").value == "No Existing Gl Accounts") {
    mssg += "GL Account is Invalid <br />";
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

function getMaintenanceChargeParams() {
  var paramstr = new FormData();
  paramstr.append("credit", document.getElementById("credit").options[document.getElementById("credit").selectedIndex].value);
  paramstr.append("date", document.getElementById("date").value);
  return paramstr;
}

function getViewCurrentMaintenanceChargeParams() {
  const params = new FormData();
  params.append("start", document.getElementById("startdate").value);
  params.append("end", document.getElementById("enddate").value);
  return params;
}

async function openApplyCurrentMaintenanceCharge() {
  var maindiv = document.getElementById("sysmainpanel");
  showLoader();
  maindiv.innerHTML = await httpRequest("maintenancecharge.php");
  hideLoader();
  const savebutton = document.getElementById("savebutton");
  const resetbutton = document.getElementById("resetbutton");

  savebutton.addEventListener("click", (e) => {
    e.preventDefault();
    saveApplyCurrentMaintenanceCharge();
  });
  resetbutton.addEventListener("click", (e) => {
    e.preventDefault();
    resetForm();
  });
}

async function openViewCurrentMaintenanceCharge() {
  var maindiv = document.getElementById("sysmainpanel");
  showLoader();
  maindiv.innerHTML = await httpRequest("viewcurrentmaintenancecharge.php");
  hideLoader();
  const savebutton = document.getElementById("savebutton");
  const resetbutton = document.getElementById("resetbutton");

  savebutton.addEventListener("click", (e) => {
    e.preventDefault();
    ViewCurrentMaintenanceCharge();
  });
}

async function saveApplyCurrentMaintenanceCharge() {
  if (!validateCurrentMaintenanceCharge()) return;
  var sf = document.getElementById("sysfootpanel");
  showLoader();
  const result = await httpRequest("scripts/cotscript.php", getMaintenanceChargeParams());
  hideLoader();
  if (result.length > 0) {
    document.getElementById("totalcot").value = result;
    showResponse(result);
  } else {
    showResponse(result);
  }
}

async function ViewCurrentMaintenanceCharge() {
  document.getElementById("resultdiv").innerHTML = await httpRequest("scripts/viewcurrentmaintenancechargescript.php", getViewCurrentMaintenanceChargeParams());
  document.getElementById("resultdiv").style.visibility = "visible";
  // document.getElementById("printbutton").style.visibility = "visible";
  //   document.getElementById("exportbutton").style.visibility = "visible";
}

function validateCurrentEmailParams() {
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

function validateCurrentSMSParams() {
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

function getCurrentEmailParams() {
  const params = new FormData();
  params.append("emails", getChecks());
  params.append("subject", document.querySelector("#subject").value);
  params.append("message", document.querySelector("#message").value);
  return params;
}

function getCurrentSMSParams() {
  const params = new FormData();
  params.append("telephones", getChecks());
  params.append("message", document.querySelector("#message").value);
  return params;
}

function selectAllCurrent() {
  document.querySelectorAll(".form-check-input").forEach((checkbox) => (checkbox.checked = true));
}

function checkTab(target) {
  document.querySelectorAll(target).forEach((checkbox) => (checkbox.checked = true));
}

function resetTab(target) {
  document.querySelectorAll(target).forEach((checkbox) => (checkbox.checked = false));
}

async function openCurrentEmail() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("currentemail.php");
  const selectall = document.getElementById("selectall");
  const resetall = document.getElementById("reset");
  const sendbtn = document.getElementById("send");
  const individualreset = document.getElementById("individualreset");
  const individualselect = document.getElementById("individualselect");
  const groupselect = document.getElementById("groupselect");
  const groupreset = document.getElementById("groupreset");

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
      selectAllCurrent();
    }
  });
  resetall.addEventListener("click", (e) => {
    e.preventDefault();
    reset();
  });

  individualselect.addEventListener("click", (e) => {
    e.preventDefault();
    checkTab("#personal .form-check-input");
  });
  individualreset.addEventListener("click", (e) => {
    e.preventDefault();
    resetTab("#personal .form-check-input");
  });

  groupselect.addEventListener("click", (e) => {
    e.preventDefault();
    checkTab("#group .form-check-input");
  });
  groupreset.addEventListener("click", (e) => {
    e.preventDefault();
    resetTab("#group .form-check-input");
  });

  sendbtn.addEventListener("click", (e) => {
    e.preventDefault();
    sendCurrentEmail();
  });
}

async function sendCurrentEmail() {
  if (!validateCurrentEmailParams()) return;
  const result = await httpRequest("scripts/sendgroupemail.php", getCurrentEmailParams());
  showResponse(result);
}

async function sendCurrentSMS() {
  if (!validateCurrentSMSParams()) return;
  const result = await httpRequest("scripts/sendgroupsms.php", getCurrentSMSParams());
  showResponse(result);
}

async function openCurrentSMS() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("currentsms.php");
  const selectall = document.getElementById("selectall");
  const resetall = document.getElementById("reset");
  const sendbtn = document.getElementById("send");
  const individualreset = document.getElementById("individualreset");
  const individualselect = document.getElementById("individualselect");
  const groupselect = document.getElementById("groupselect");
  const groupreset = document.getElementById("groupreset");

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
      selectAllCurrent();
    }
  });
  resetall.addEventListener("click", (e) => {
    e.preventDefault();
    reset();
  });

  individualselect.addEventListener("click", (e) => {
    e.preventDefault();
    checkTab("#personal .form-check-input");
  });
  individualreset.addEventListener("click", (e) => {
    e.preventDefault();
    resetTab("#personal .form-check-input");
  });

  groupselect.addEventListener("click", (e) => {
    e.preventDefault();
    checkTab("#group .form-check-input");
  });
  groupreset.addEventListener("click", (e) => {
    e.preventDefault();
    resetTab("#group .form-check-input");
  });

  sendbtn.addEventListener("click", (e) => {
    e.preventDefault();
    sendCurrentSMS();
  });
}

async function openMyPersonalCurrentAccount() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("scripts/viewmypcurrentaccounts.php");

  // var printdoc = document.getElementById("printbutton");
  // if (printdoc) printdoc.addEventListener("click", printResult, false);

  // const exportbtn = document.getElementById("exportbutton");
  // if (exportbtn)
  //   exportbtn.addEventListener("click", (e) => {
  //     e.preventDefault();
  //     exportExcel("#resulttable", `mycurrentcurrent`);
  //   });
}

async function loadPersonalCurrentDetail(accountnumber) {
  await openPersonalCurrent();
  document.getElementById("accountnumber").value = accountnumber;
  await retrievePCurrent();
}

async function openMyGroupCurrentAccount() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("scripts/viewmygcurrentaccounts.php");

  // var printdoc = document.getElementById("printbutton");
  // if (printdoc) printdoc.addEventListener("click", printResult, false);

  // const exportbtn = document.getElementById("exportbutton");
  // if (exportbtn)
  //   exportbtn.addEventListener("click", (e) => {
  //     e.preventDefault();
  //     exportExcel("#resulttable", `mygroupcurrent`);
  //   });
}

async function loadGroupCurrentDetail(accountnumber) {
  await openGroupCurrent();
  document.getElementById("accountnumber").value = accountnumber;
  await retrieveGCurrent();
}


var addpersonalcurrentaccount = document.getElementById("addpersonalcurrentaccount");
if (addpersonalcurrentaccount) addpersonalcurrentaccount.addEventListener("click", openPersonalCurrent, false);

var addgroupcurrentaccount = document.getElementById("addgroupcurrentaccount");
if (addgroupcurrentaccount) addgroupcurrentaccount.addEventListener("click", openGroupCurrent, false);

var viewpersonalcurrentaccounts = document.getElementById("viewpersonalcurrentaccounts");
if (viewpersonalcurrentaccounts) viewpersonalcurrentaccounts.addEventListener("click", openListPersonalCurrent, false);

var viewgroupcurrentaccounts = document.getElementById("viewgroupcurrentaccounts");
if (viewgroupcurrentaccounts) viewgroupcurrentaccounts.addEventListener("click", openListGroupCurrent, false);

var applycurrentaccountcharges = document.getElementById("applycurrentaccountcharges");
if (applycurrentaccountcharges) applycurrentaccountcharges.addEventListener("click", openApplyCurrentMaintenanceCharge, false);

var viewcurrentaccountcharges = document.getElementById("viewcurrentaccountcharges");
if (viewcurrentaccountcharges) viewcurrentaccountcharges.addEventListener("click", openViewCurrentMaintenanceCharge, false);

var emailtoallcurrentaccounts = document.getElementById("emailtoallcurrentaccounts");
if (emailtoallcurrentaccounts) emailtoallcurrentaccounts.addEventListener("click", openCurrentEmail, false);

var smstoallcurrentaccounts = document.getElementById("smstoallcurrentaccounts");
if (smstoallcurrentaccounts) smstoallcurrentaccounts.addEventListener("click", openCurrentSMS, false);

var mypersonalcurrentaccounts = document.getElementById("mypersonalcurrentaccounts");
if (mypersonalcurrentaccounts) mypersonalcurrentaccounts.addEventListener("click", openMyPersonalCurrentAccount, false);

var mygroupcurrentaccounts = document.getElementById("mygroupcurrentaccounts");
if (mygroupcurrentaccounts) mygroupcurrentaccounts.addEventListener("click", openMyGroupCurrentAccount, false);