function validateTransactGL() {
  var errors = 0;
  var mssg = "";
  const caccountnumber = document.querySelectorAll(".caccountnumber");
  const caccountname = document.querySelectorAll(".caccountname");
  const daccountnumber = document.querySelectorAll(".daccountnumber");
  const daccountname = document.querySelectorAll(".daccountname");
  const credit = document.querySelectorAll(".credit");
  const debit = document.querySelectorAll(".debit");
  const approvelater = document.querySelector("#approvelater");
  const approvetransaction = document.getElementById("approvetransaction");
  const totaldebit = document.getElementById("totaldebit");
  const totalcredit = document.getElementById("totalcredit");
  const customerstotal = document.getElementById("customerstotal");
  const date = document.getElementById("date");
  const description = document.getElementById("description");
  const customertogl = document.getElementById("customertogl");
  const customeramount = document.querySelectorAll(".customeramount");
  const customeraccountnumber = document.querySelectorAll(".customeraccountnumber");
  const customeraccountname = document.querySelectorAll(".customeraccountname");

  if (!approvelater.checked && approvetransaction.value.trim().length < 1) {
    mssg += "This Transaction requires approval <br />";
    errors++;
  }

  if (customertogl.checked) {
    customeraccountnumber.forEach((an, i) => {
      if (an.value.trim() == "" || customeraccountname[i].innerText == "Does Not Exist") {
        mssg += `Customer Account Number ${i + 1} is Invalid <br />`;
        an.classList.add("border-danger");
        errors++;
      } else {
        an.classList.remove("border-danger");
      }
    });

    customeramount.forEach((amount, i) => {
      if (isNaN(parseFloat(reverseCurrencyFormat(amount.value)))) {
        mssg += `Customer amount ${i + 1} is Invalid <br />`;
        amount.classList.add("border-danger");
        errors++;
      } else {
        amount.classList.remove("border-danger");
      }
    });

    if (totaldebit.value !== customerstotal.value || totalcredit.value !== customerstotal.value) {
      mssg += "All totals must be equal<br />";
      errors++;
    }
  }
  
  caccountnumber.forEach((an, i) => {
    if(an.value.trim() == "" || caccountname[i].innerText == "Does Not Exist") {
      mssg += `Credit Account Number ${i + 1} is Invalid <br />`;
      an.classList.add("border-danger");
      errors++;
    } else {
      an.classList.remove("border-danger");
    }
  })

  daccountnumber.forEach((dn, i) => {
    if(dn.value.trim() == "" || daccountname[i].innerText == "Does Not Exist") {
      mssg += `Debit Account Number ${i + 1} is Invalid <br />`;
      dn.classList.add("border-danger");
      errors++;
    } else {
      dn.classList.remove("border-danger");
    }
  })

  credit.forEach((amount, i) => {
    if(isNaN(parseFloat(reverseCurrencyFormat(amount.value)))) {
      mssg += `Credit amount ${i + 1} is Invalid <br />`;
      amount.classList.add("border-danger");
      errors++;
    } else {
      amount.classList.remove("border-danger");
    }
  })

  debit.forEach((amount, i) => {
    if(isNaN(parseFloat(reverseCurrencyFormat(amount.value))) ) {
      mssg += `Debit amount ${i + 1} is Invalid <br />`;
      amount.classList.add("border-danger");
      errors++;
    } else {
      amount.classList.remove("border-danger");
    }
  })

  if(totalcredit.value !== totaldebit.value) {
    mssg += "Total credit amount must equal total debit amount<br />";
    errors++;
  }

  if (date.value.trim() == "") {
    mssg += "Please select date <br />";
    date.classList.add("border-danger");
    errors++;
  } else {
    date.classList.remove("border-danger");
  }

  if (description.value.trim() == "") {
    mssg += "Description is required<br />";
    description.classList.add("border-danger");
    errors++;
  } else {
    description.classList.remove("border-danger");
  }

  if (errors > 0) {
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

// function getTransactGLParams() {
//   var paramstr = new FormData();

//   const caccountnumber = document.querySelectorAll(".caccountnumber");
//   const caccountname = document.querySelectorAll(".caccountname");
//   const daccountnumber = document.querySelectorAll(".daccountnumber");
//   const daccountname = document.querySelectorAll(".daccountname");
//   const credit = document.querySelectorAll(".credit");
//   const debit = document.querySelectorAll(".debit");
//   const approvelater = document.querySelector("#approvelater");
//   const approvaltype = approvelater.checked ? "LATER" : "NOW"; 
//   const customertogl = document.getElementById("customertogl");
//   const customeramount = document.querySelectorAll(".customeramount");
//   const customeraccountnumber = document.querySelectorAll(".customeraccountnumber");
//   const customeraccountname = document.querySelectorAll(".customeraccountname");

//   let daccountnumbers = "";
//   let daccountnames = "";
//   let caccountnumbers = "";
//   let caccountnames = "";
//   let credits = "";
//   let debits = "";
//   let customersaccountnames = "";
//   let customersaccountnumbers = "";
//   let customersamounts = "";

//   if (customertogl.checked) {
//     customeraccountname.forEach((cac) => {
//       customersaccountnames += customersaccountnames == "" ? cac.innerText : `,${cac.innerText}`;
//     });

//     customeraccountnumber.forEach((can) => {
//       customersaccountnumbers += customersaccountnumbers == "" ? can.value : `,${can.value}`;
//     });

//     customeramount.forEach((dm) => {
//       customersamounts += customersamounts == "" ? reverseCurrencyFormat(dm.value) : `,${reverseCurrencyFormat(dm.value)}`;
//     });
//   }

//   caccountname.forEach(cac => {
//     caccountnames += caccountnames == "" ? cac.innerText : `,${cac.innerText}`;
//   })

//   caccountnumber.forEach(can => {
//     caccountnumbers += caccountnumbers == "" ? can.value : `,${can.value}`;
//   })

//   daccountname.forEach(dan => {
//     daccountnames += daccountnames == "" ? dan.innerText : `,${dan.innerText}`;
//   })

//   daccountnumber.forEach(dac => {
//     daccountnumbers += daccountnumbers == "" ? dac.value : `,${dac.value}`;
//   })

//   debit.forEach(dm => {
//     debits += debits == "" ? reverseCurrencyFormat(dm.value) : `,${reverseCurrencyFormat(dm.value)}`;
//   })

//   credit.forEach(cm => {
//     credits += credits == "" ? reverseCurrencyFormat(cm.value) : `,${reverseCurrencyFormat(cm.value)}`;
//   })

//   paramstr.append("authorized", approvaltype);
//   paramstr.append("date", document.getElementById("date").value);
//   paramstr.append("description", document.getElementById("description").value);
//   paramstr.append("approvetransaction", document.getElementById("approvetransaction").value);
//   paramstr.append("customertransactiontype", document.getElementById("transactiontype").value);
//   paramstr.append("daccountnumber", daccountnumbers);
//   paramstr.append("daccountname", daccountnames);
//   paramstr.append("caccountnumber", caccountnumbers);
//   paramstr.append("caccountname", caccountnames);
//   paramstr.append("customertogl", customertogl.checked ? "YES" : "NO");
//   paramstr.append("customersaccountnames", customersaccountnames);
//   paramstr.append("customersaccountnumbers", customersaccountnumbers);
//   paramstr.append("customersamounts", customersamounts);
//   paramstr.append("credit", credits);
//   paramstr.append("debit", debits);
//   paramstr.append("totaldebit", document.getElementById("totaldebit").value);
//   paramstr.append("totalcredit", document.getElementById("totalcredit").value);
//   return paramstr;
// }

function getTransactGLParams() {
  var paramstr = new FormData();

  const caccountnumber = document.querySelectorAll(".caccountnumber");
  const caccountname = document.querySelectorAll(".caccountname");
  const daccountnumber = document.querySelectorAll(".daccountnumber");
  const daccountname = document.querySelectorAll(".daccountname");
  const credit = document.querySelectorAll(".credit");
  const debit = document.querySelectorAll(".debit");
  const approvelater = document.querySelector("#approvelater");
  const approvaltype = approvelater.checked ? "LATER" : "NOW"; 
  const customertogl = document.getElementById("customertogl");
  const customeramount = document.querySelectorAll(".customeramount");
  const customeraccountnumber = document.querySelectorAll(".customeraccountnumber");
  const customeraccountname = document.querySelectorAll(".customeraccountname");

  let daccountnumbers = "";
  let daccountnames = "";
  let caccountnumbers = "";
  let caccountnames = "";
  let credits = "";
  let debits = "";
  let customersaccountnames = "";
  let customersaccountnumbers = "";
  let customersamounts = "";

  if (customertogl.checked) {
    customeraccountname.forEach((cac) => {
      customersaccountnames += customersaccountnames == "" ? cac.innerText.split("|")[0].trim() : `,${cac.innerText.split("|")[0].trim()}`;
    });

    customeraccountnumber.forEach((can) => {
      customersaccountnumbers += customersaccountnumbers == "" ? can.value : `,${can.value}`;
    });

    customeramount.forEach((dm) => {
      customersamounts += customersamounts == "" ? reverseCurrencyFormat(dm.value) : `,${reverseCurrencyFormat(dm.value)}`;
    });
  }

  caccountname.forEach(cac => {
    caccountnames += caccountnames == "" ? cac.innerText.split("|")[0].trim() : `,${cac.innerText.split("|")[0].trim()}`;
  })

  caccountnumber.forEach(can => {
    caccountnumbers += caccountnumbers == "" ? can.value : `,${can.value}`;
  })

  daccountname.forEach(cac => {
    daccountnames += daccountnames == "" ? cac.innerText.split("|")[0].trim() : `,${cac.innerText.split("|")[0].trim()}`;
  })

  daccountnumber.forEach(dac => {
    daccountnumbers += daccountnumbers == "" ? dac.value : `,${dac.value}`;
  })

  debit.forEach(dm => {
    debits += debits == "" ? reverseCurrencyFormat(dm.value) : `,${reverseCurrencyFormat(dm.value)}`;
  })

  credit.forEach(cm => {
    credits += credits == "" ? reverseCurrencyFormat(cm.value) : `,${reverseCurrencyFormat(cm.value)}`;
  })

  paramstr.append("authorized", approvaltype);
  paramstr.append("date", document.getElementById("date").value);
  paramstr.append("description", document.getElementById("description").value);
  paramstr.append("approvetransaction", document.getElementById("approvetransaction").value);
  paramstr.append("customertransactiontype", document.getElementById("transactiontype").value);
  paramstr.append("daccountnumber", daccountnumbers);
  paramstr.append("daccountname", daccountnames);
  paramstr.append("caccountnumber", caccountnumbers);
  paramstr.append("caccountname", caccountnames);
  paramstr.append("customertogl", customertogl.checked ? "YES" : "NO");
  paramstr.append("customersaccountnames", customersaccountnames);
  paramstr.append("customersaccountnumbers", customersaccountnumbers);
  paramstr.append("customersamounts", customersamounts);
  paramstr.append("credit", credits);
  paramstr.append("debit", debits);
  paramstr.append("totaldebit", document.getElementById("totaldebit").value);
  paramstr.append("totalcredit", document.getElementById("totalcredit").value);
  return paramstr;
}


function getGLTransactionsReportParams() {
  var paramstr = new FormData();

  paramstr.append("accountnumber", document.getElementById("accountname").options[document.getElementById("accountname").selectedIndex].value);
  paramstr.append("startdate", document.getElementById("startdate").value);
  paramstr.append("enddate", document.getElementById("enddate").value);
  return paramstr;
}

async function openGLAccount () {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("glaccounts.php");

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
  
};

async function openViewGL() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("scripts/viewglscript.php");
  addTableUtils("glaccounts", 10);
}

// async function openTransactGL() {
//   document.getElementById("sysmainpanel").innerHTML = await httpRequest("reconcile.php");
//   const approvebulkgltransaction = document.getElementById("approvebulkgltransaction");
//   const uploadbtn = document.getElementById("uploadbtn");
//   const bulkapprovalpassword = document.getElementById("bulkapprovalpassword");
//   const customertogl = document.getElementById("customertogl");
//   const customersection = document.getElementById("customersection");

//   customertogl.addEventListener("change", (e) => {
//     if (e.target.checked) {
//       customersection.classList.remove("hide");
//       document.querySelector(".customerstotal").classList.remove("hide");
//       document.querySelector(".totaldebit").classList.add("col-md-4");
//       document.querySelector(".totalcredit").classList.add("col-md-4");
//       document.querySelector(".totaldebit").classList.remove("col-md-6");
//       document.querySelector(".totalcredit").classList.remove("col-md-6");
//     } else {
//       customersection.classList.add("hide");
//       document.querySelector(".customerstotal").classList.add("hide");
//       document.querySelector(".totaldebit").classList.remove("col-md-4");
//       document.querySelector(".totalcredit").classList.remove("col-md-4");
//       document.querySelector(".totaldebit").classList.add("col-md-6");
//       document.querySelector(".totalcredit").classList.add("col-md-6");
//       const customersectioninput = document.querySelectorAll("#customer-input-container .xbtn");
//       customersectioninput.length > 0 && customersectioninput.forEach((btn) => btn.click());
//     }
//   });

//   formatCurrencyInput([".credit", ".debit", ".customeramount"]);

//   approvebulkgltransaction.addEventListener("change", (e) => {
//     if (e.target.checked && bulkapprovalpassword.value.trim().length < 3) {
//       uploadbtn.disabled = false;
//     } else {
//       uploadbtn.disabled = true;
//     }
//   });

//   bulkapprovalpassword.addEventListener("input", (e) => {
//     if (e.target.value.trim().length > 3) {
//       uploadbtn.disabled = false;
//       if (approvebulkgltransaction.checked) {
//         approvebulkgltransaction.checked = false;
//       }
//     } else {
//       uploadbtn.disabled = true;
//     }
//   });

//   window.addEventListener("click", (e) => {
//     if (e.target.classList.contains("daccountnumber") || e.target.classList.contains("caccountnumber") || e.target.classList.contains("customeraccountnumber")) {
//       e.target.addEventListener("change", async (e) => {
//         const param = new FormData();
//         param.append("accountnumber", e.target.value);

//         try {
//           e.target.nextElementSibling.classList.remove("hide");
//           const result = await httpJsonRequest("scripts/verifycustomeraccount.php", param);
//           if (result.status) {
//             e.target.nextElementSibling.innerHTML = result.data.accountname;
//           } else {
//             e.target.nextElementSibling.innerHTML = "Does Not Exist";
//           }
//         } catch ({ message: error }) {
//           console.error(error);
//         }
//       });
//     }

//     if(e.target.classList.contains("xbtn")) {
//       document.getElementById(e.target.getAttribute("data-target")).removeChild(document.getElementById(e.target.getAttribute("data-id")));
//       calculateCreditTotal();
//       calculateDebitTotal();
//     }

//     if(e.target.classList.contains("debit")) {
//       e.target.addEventListener("input", calculateDebitTotal);
//     }
//     if(e.target.classList.contains("credit")) {
//       e.target.addEventListener("input", calculateCreditTotal);
//     }

//     if (e.target.classList.contains("customeramount")) {
//       e.target.addEventListener("input", calculateCustomerTotal);
//     }
//   })
  
//   const credittemplate = (id) => `<div class='col-12 row mx-auto' id='${id}'><div class='col-md-6'><div class='form-group'>
//   <input type='text' class='form-control caccountnumber' name='caccountnumber[]' value='' title='Enter credit account number' placeholder='Account Number' /><small class='hide caccountname'>verifying...</small>
//   </div></div>
//   <div class='form-group col-md-6'>
//   <div class='d-flex'>
//   <input type='text' class='form-control credit ${id}' name='credit[]' title='Enter credit amount.' placeholder='Amount' />
//   <button class='btn btn-sm btn-danger xbtn' data-target='creditsection' data-id='${id}'>remove</button>
//   </div></div></div>`;

//   const debittemplate = (id) =>`<div class='col-12 row mx-auto' id='${id}'><div class='col-md-6'><div class='form-group'>
//   <input type='text' class='form-control daccountnumber' name='daccountnumber[]' value='' title='Enter debit account number' placeholder='Account Number' /><small class='hide daccountname'>verifying...</small>
//   </div></div>
//   <div class='form-group col-md-6'>
//   <div class='d-flex'>
//   <input type='text' class='form-control debit ${id}' name='debit[]' title='Enter debit amount.' placeholder='Amount' />
//   <button class='btn btn-sm btn-danger xbtn' data-target='debitsection' data-id='${id}'>remove</button>
//   </div>
//   </div></div>`;

//   const customeraccounttemplate = (id) => `<div class='col-12 row mx-auto' id='${id}'><div class='form-group col-md-6'>
//   <input type='text' class='form-control customeraccountnumber' name='customeraccountnumber[]' value='' title='Enter customer account number' placeholder='Account Number' />
//   <small class='hide customeraccountname'>verifying...</small>
//   </div>
//   <div class='form-group col-md-6'>
//   <div class='d-flex'>
//   <input type='text' class='form-control customeramount ${id}' name='customeramount[]' title='Enter customeramount amount.' placeholder='Amount' />
//   <button class='btn btn-sm btn-danger xbtn' data-target='customer-input-container' data-id='${id}'>remove</button>
//   </div>
//   </div>
//   </div>
//     `;

//   const approvelater = document.querySelector("#approvelater");
//   const approvetransaction = document.getElementById("approvetransaction");
//   const creditsection = document.querySelector("#creditsection");
//   const debitsection = document.querySelector("#debitsection");
//   const totaldebit = document.querySelector("#totaldebit");
//   const totalcredit = document.querySelector("#totalcredit");
//   const adddebit = document.querySelector("#adddebit");
//   const adddcredit = document.querySelector("#adddcredit");
//   const adddcustomeramount = document.getElementById("adddcustomeramount");
//   const customerinputcontainer = document.getElementById("customer-input-container");
//   const customertotal = document.querySelector("#customerstotal");

//   approvelater.addEventListener("change", (e) => {
//     if (e.target.checked) {
//       document.getElementById("savebutton").disabled = false;
//       approvetransaction.disabled = true;
//     } else {
//       document.getElementById("savebutton").disabled = true;
//       approvetransaction.disabled = false;
//     }
//   });

//   approvetransaction.addEventListener("keyup", (e) => {
//     if (e.target.value.toString().length >= 4) {
//       document.getElementById("savebutton").disabled = false;
//       if (approvelater.checked) {
//         approvelater.checked = false;
//       }
//     } else {
//       document.getElementById("savebutton").disabled = true;
//     }
//   });

//   adddcredit.addEventListener("click", (e) => {
//     e.preventDefault();
//     let rand = `input${Math.floor((Math.random() * 10000)) + 100000}`;
//     creditsection.insertAdjacentHTML("beforeend", credittemplate(rand));
//     formatCurrencyInput([`.${rand}`]);
//   });

//   adddebit.addEventListener("click", (e) => {
//     e.preventDefault();
//     let rand = `input${Math.floor((Math.random() * 10000)) + 100000}`;
//     debitsection.insertAdjacentHTML("beforeend", debittemplate(rand));
//     formatCurrencyInput([`.${rand}`]);
//   });
  
//   adddcustomeramount.addEventListener("click", (e) => {
//     e.preventDefault();
//     let rand = `input${Math.floor(Math.random() * 10000) + 100000}`;
//     customerinputcontainer.insertAdjacentHTML("beforeend", customeraccounttemplate(rand));
//     formatCurrencyInput([`.${rand}`]);
//   });

//   function calculateDebitTotal () {
//     let totals = 0;
//     document.querySelectorAll(".debit").forEach(input => {
//       totals += Number(reverseCurrencyFormat(input.value));
//     });
//     totaldebit.value = numberFormat(totals);
//   }

//   function calculateCreditTotal () {
//     let totals = 0;
//     document.querySelectorAll(".credit").forEach(input => {
//       totals += Number(reverseCurrencyFormat(input.value));
//     });
//     totalcredit.value = numberFormat(totals);
//   }

//   function calculateCustomerTotal() {
//     let totals = 0;
//     document.querySelectorAll(".customeramount").forEach((input) => {
//       totals += Number(reverseCurrencyFormat(input.value));
//     });
//     customertotal.value = numberFormat(totals);
//   }

//   var saveaccount = document.getElementById("savebutton");
//   saveaccount.addEventListener("click", saveTransactGL, false);

//   var resetbutton = document.getElementById("resetbutton");
//   resetbutton.addEventListener("click", (e) => {
//     e.preventDefault();
//     document.querySelectorAll("input").forEach((input) => {
//       if (input.type === "text") {
//         input.value = "";
//       }
//     });
    
//   document.querySelectorAll(".caccountname").forEach((n) => {
//     n.classList.add("hide");
//     n.innerText = "verifying...";
//   });

//   document.querySelectorAll(".daccountname").forEach((n) => {
//     n.classList.add("hide");
//     n.innerText = "verifying...";
//   });

//   });

//   uploadbtn.addEventListener("click", (e) => {
//     e.preventDefault();
//     submitBulkGLTransaction();
//   });
// }

async function openTransactGL() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("reconcile.php");
  const approvebulkgltransaction = document.getElementById("approvebulkgltransaction");
  const uploadbtn = document.getElementById("uploadbtn");
  const bulkapprovalpassword = document.getElementById("bulkapprovalpassword");
  const customertogl = document.getElementById("customertogl");
  const customersection = document.getElementById("customersection");

  customertogl.addEventListener("change", (e) => {
    if (e.target.checked) {
      customersection.classList.remove("hide");
      document.querySelector(".customerstotal").classList.remove("hide");
      document.querySelector(".totaldebit").classList.add("col-md-4");
      document.querySelector(".totalcredit").classList.add("col-md-4");
      document.querySelector(".totaldebit").classList.remove("col-md-6");
      document.querySelector(".totalcredit").classList.remove("col-md-6");
    } else {
      customersection.classList.add("hide");
      document.querySelector(".customerstotal").classList.add("hide");
      document.querySelector(".totaldebit").classList.remove("col-md-4");
      document.querySelector(".totalcredit").classList.remove("col-md-4");
      document.querySelector(".totaldebit").classList.add("col-md-6");
      document.querySelector(".totalcredit").classList.add("col-md-6");
      const customersectioninput = document.querySelectorAll("#customer-input-container .xbtn");
      customersectioninput.length > 0 && customersectioninput.forEach((btn) => btn.click());
    }
  });

  formatCurrencyInput([".credit", ".debit", ".customeramount"]);

  approvebulkgltransaction.addEventListener("change", (e) => {
    if (e.target.checked && bulkapprovalpassword.value.trim().length < 3) {
      uploadbtn.disabled = false;
    } else {
      uploadbtn.disabled = true;
    }
  });

  bulkapprovalpassword.addEventListener("input", (e) => {
    if (e.target.value.trim().length > 3) {
      uploadbtn.disabled = false;
      if (approvebulkgltransaction.checked) {
        approvebulkgltransaction.checked = false;
      }
    } else {
      uploadbtn.disabled = true;
    }
  });

  window.addEventListener("click", (e) => {
    if (e.target.classList.contains("daccountnumber") || e.target.classList.contains("caccountnumber")) {
      e.target.addEventListener("change", async (e) => {
        const param = new FormData();
        param.append("accountnumber", e.target.value);

        try {
          e.target.nextElementSibling.classList.remove("hide");
          const result = await httpJsonRequest("scripts/verifycustomeraccount.php", param);
          if (result.status) {
            // e.target.nextElementSibling.innerHTML = result.data.accountname;
            e.target.nextElementSibling.innerHTML = `${result.data.accountname} | Balance: ${numberFormat(result.data.balance)}`
          } else {
            e.target.nextElementSibling.innerHTML = "Does Not Exist";
          }
        } catch ({ message: error }) {
          console.error(error);
        }
      });
    }

    if(e.target.classList.contains("customeraccountnumber")) {
            e.target.addEventListener("change", async (e) => {
        const param = new FormData();
        param.append("accountnumber", e.target.value);

        try {
          e.target.nextElementSibling.classList.remove("hide");
          const result = await httpJsonRequest("scripts/verifycustomeraccount.php", param);
          if (result.status) {
            e.target.nextElementSibling.innerHTML = `${result.data.accountname} | Balance: ${numberFormat(result.data.balance)}`;
          } else {
            e.target.nextElementSibling.innerHTML = "Does Not Exist";
          }
        } catch ({ message: error }) {
          console.error(error);
        }
      });
    }

    if(e.target.classList.contains("xbtn")) {
      document.getElementById(e.target.getAttribute("data-target")).removeChild(document.getElementById(e.target.getAttribute("data-id")));
      calculateCreditTotal();
      calculateDebitTotal();
    }

    if(e.target.classList.contains("debit")) {
      e.target.addEventListener("input", calculateDebitTotal);
    }
    if(e.target.classList.contains("credit")) {
      e.target.addEventListener("input", calculateCreditTotal);
    }

    if (e.target.classList.contains("customeramount")) {
      e.target.addEventListener("input", calculateCustomerTotal);
    }
  })
  
  const credittemplate = (id) => `<div class='col-12 row mx-auto' id='${id}'><div class='col-md-6'><div class='form-group'>
  <input type='text' class='form-control caccountnumber' name='caccountnumber[]' value='' title='Enter credit account number' placeholder='Account Number' /><small class='hide caccountname'>verifying...</small>
  </div></div>
  <div class='form-group col-md-6'>
  <div class='d-flex'>
  <input type='text' class='form-control credit ${id}' name='credit[]' title='Enter credit amount.' placeholder='Amount' />
  <button class='btn btn-sm btn-danger xbtn' data-target='creditsection' data-id='${id}'>remove</button>
  </div></div></div>`;

  const debittemplate = (id) =>`<div class='col-12 row mx-auto' id='${id}'><div class='col-md-6'><div class='form-group'>
  <input type='text' class='form-control daccountnumber' name='daccountnumber[]' value='' title='Enter debit account number' placeholder='Account Number' /><small class='hide daccountname'>verifying...</small>
  </div></div>
  <div class='form-group col-md-6'>
  <div class='d-flex'>
  <input type='text' class='form-control debit ${id}' name='debit[]' title='Enter debit amount.' placeholder='Amount' />
  <button class='btn btn-sm btn-danger xbtn' data-target='debitsection' data-id='${id}'>remove</button>
  </div>
  </div></div>`;

  const customeraccounttemplate = (id) => `<div class='col-12 row mx-auto' id='${id}'><div class='form-group col-md-6'>
  <input type='text' class='form-control customeraccountnumber' name='customeraccountnumber[]' value='' title='Enter customer account number' placeholder='Account Number' />
  <small class='hide customeraccountname'>verifying...</small>
  </div>
  <div class='form-group col-md-6'>
  <div class='d-flex'>
  <input type='text' class='form-control customeramount ${id}' name='customeramount[]' title='Enter customeramount amount.' placeholder='Amount' />
  <button class='btn btn-sm btn-danger xbtn' data-target='customer-input-container' data-id='${id}'>remove</button>
  </div>
  </div>
  </div>
    `;

  const approvelater = document.querySelector("#approvelater");
  const approvetransaction = document.getElementById("approvetransaction");
  const creditsection = document.querySelector("#creditsection");
  const debitsection = document.querySelector("#debitsection");
  const totaldebit = document.querySelector("#totaldebit");
  const totalcredit = document.querySelector("#totalcredit");
  const adddebit = document.querySelector("#adddebit");
  const adddcredit = document.querySelector("#adddcredit");
  const adddcustomeramount = document.getElementById("adddcustomeramount");
  const customerinputcontainer = document.getElementById("customer-input-container");
  const customertotal = document.querySelector("#customerstotal");
  const calculateCustomerTotalBtn = document.querySelector("#calculateCustomerTotalBtn");
  const calculateDebitTotalBtn = document.querySelector("#calculateDebitTotalBtn");
  const calculateCreditTotalBtn = document.querySelector("#calculateCreditTotalBtn");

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

  adddcredit.addEventListener("click", (e) => {
    e.preventDefault();
    let rand = `input${Math.floor((Math.random() * 10000)) + 100000}`;
    creditsection.insertAdjacentHTML("beforeend", credittemplate(rand));
    formatCurrencyInput([`.${rand}`]);
  });

  adddebit.addEventListener("click", (e) => {
    e.preventDefault();
    let rand = `input${Math.floor((Math.random() * 10000)) + 100000}`;
    debitsection.insertAdjacentHTML("beforeend", debittemplate(rand));
    formatCurrencyInput([`.${rand}`]);
  });
  
  adddcustomeramount.addEventListener("click", (e) => {
    e.preventDefault();
    let rand = `input${Math.floor(Math.random() * 10000) + 100000}`;
    customerinputcontainer.insertAdjacentHTML("beforeend", customeraccounttemplate(rand));
    formatCurrencyInput([`.${rand}`]);
  });

  calculateCustomerTotalBtn.addEventListener("click", (e) => {
    calculateCustomerTotal();
  });

  calculateDebitTotalBtn.addEventListener("click", (e) => {
    calculateDebitTotal();
  });

  calculateCreditTotalBtn.addEventListener("click", (e) => {
    calculateCreditTotal();
  });

  function calculateDebitTotal () {
    let totals = 0;
    document.querySelectorAll(".debit").forEach(input => {
      totals += Number(reverseCurrencyFormat(input.value));
    });
    totaldebit.value = numberFormat(totals);
  }

  function calculateCreditTotal () {
    let totals = 0;
    document.querySelectorAll(".credit").forEach(input => {
      totals += Number(reverseCurrencyFormat(input.value));
    });
    totalcredit.value = numberFormat(totals);
  }

  function calculateCustomerTotal() {
    let totals = 0;
    document.querySelectorAll(".customeramount").forEach((input) => {
      totals += Number(reverseCurrencyFormat(input.value));
    });
    customertotal.value = numberFormat(totals);
  }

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
    
  document.querySelectorAll(".caccountname").forEach((n) => {
    n.classList.add("hide");
    n.innerText = "verifying...";
  });

  document.querySelectorAll(".daccountname").forEach((n) => {
    n.classList.add("hide");
    n.innerText = "verifying...";
  });

  });

  uploadbtn.addEventListener("click", (e) => {
    e.preventDefault();
    submitBulkGLTransaction();
  });
}

async function saveTransactGL() {
  if (!validateTransactGL()) return;
  const result = await httpRequest("scripts/transactglscript.php", getTransactGLParams());
  setTimeout(function(){
    showResponse(result);
  }, 2000);
  if (result == "Successful") {
    openTransactGL();
  }
};

function validateBulkGLTransaction() {
  const excelfile = document.getElementById("excelfile");
  const uploadbtn = document.getElementById("uploadbtn");
  let mssg = "";
  let errors = 0;

  if (excelfile.value.trim().length < 1) {
    errors++;
    excelfile.classList.add("border-danger");
    mssg += `Please select file to upload<br/>`;
  } else {
    excelfile.classList.remove("border-danger");
  }

  if (excelfile.value.trim().length > 1) {
    let filetype = excelfile.value.substring(excelfile.value.lastIndexOf(".") + 1).toLowerCase();
    ["xls"].includes(filetype) ? excelfile.classList.remove("border-danger") : (errors++, excelfile.classList.add("border-danger"), (mssg += `Document format must be xls<br/>`));
  }

  if (errors > 0) {
    toastr.error(mssg);
    return false;
  } else {
    return true;
  }
}

async function submitBulkGLTransaction() {
  if (!validateBulkGLTransaction()) return;
  const uploadbtn = document.getElementById("uploadbtn");
  const excelfile = document.getElementById("excelfile");
  const datetouse = document.getElementById("datetouse");
  const approvebulkgltransaction = document.getElementById("approvebulkgltransaction");
  const bulkapprovalpassword = document.getElementById("bulkapprovalpassword");
  const approvaltype = approvebulkgltransaction.checked ? "LATER" : "NOW";

  try {
    const params = new FormData();
    params.append("excelfile", excelfile.files[0]);
    params.append("authorized", approvaltype);
    params.append("approvetransaction", bulkapprovalpassword.value);
    params.append("allowanydate", datetouse.options[datetouse.selectedIndex].value);

    uploadbtn.innerHTML = `<i class="spinner-border spinner-border-sm" role="status"></i>&nbsp;&nbsp;processing...`;
    uploadbtn.disabled = true;
    const result = await httpJsonRequest("scripts/bulkbatchglupload.php", params);
    uploadbtn.innerHTML = `Upload file&nbsp;<i class='fa fa-upload'></i>`;
    uploadbtn.disabled = false;

    let message = `
    <h6 class='text-center'>Upload Report</h6>
                    <li class='list-group-item px-1 py-0 m-0'>${result.successcount} of ${result.total} submitted successfully</li>
                    <li class='list-group-item px-1 py-0 m-0'>${result.failurecount} of ${result.total} failed</li>
                    ${result.failurecount > 0 ? `<li class='list-group-item px-1 py-0 m-0'><a href='#' onclick='openTransactionLog()'>click to view error log</a></li>` : ""}
                  `;
    $("#excelmodal").modal("hide");
    showResponse(message);
    document.getElementById("excelfileform").reset();
  } catch (error) {
    console.error(error);
    uploadbtn.innerHTML = `Upload file&nbsp;<i class='fa fa-upload'></i>`;
    uploadbtn.dsabled = false;
  }
}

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

        consolidateaccount = document.getElementById("consolidatebutton");
        consolidateaccount.addEventListener("click", saveConsolidatedBalanceSheetReport, false)

        var printdoc = document.getElementById("printbutton");
        printdoc.addEventListener("click", printResult, false);

        const exportbtn = document.getElementById("exportbutton");
        exportbtn.addEventListener("click", (e) => {
          e.preventDefault();
          exportExcel("#resulttable", `balancesheetreport`);
        });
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

        consolidateaccount = document.getElementById("consolidatebutton");
        consolidateaccount.addEventListener("click", saveConsolidatedTrialBalanceReport, false)

        var printdoc = document.getElementById("printbutton");
        printdoc.addEventListener("click", printResult, false);

        const exportbtn = document.getElementById("exportbutton");
        exportbtn.addEventListener("click", (e) => {
          e.preventDefault();
          exportExcel("#resulttable", `trialbalance`);
        });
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

        consolidateaccount = document.getElementById("consolidatebutton");
        consolidateaccount.addEventListener("click", saveConsolidatedIncomeStatementReport, false)

        var printdoc = document.getElementById("printbutton");
        printdoc.addEventListener("click", printResult, false);

        const exportbtn = document.getElementById("exportbutton");
        exportbtn.addEventListener("click", (e) => {
          e.preventDefault();
          exportExcel("#resulttable", `incomestatement`);
        });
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

        consolidateaccount = document.getElementById("consolidatebutton");
        consolidateaccount.addEventListener("click", saveConsolidatedGLAccountsReport, false)

        var printdoc = document.getElementById("printbutton");
        printdoc.addEventListener("click", printResult, false);

        var exportdoc = document.getElementById("exportbutton");
        exportdoc.addEventListener("click", (e) => {
          e.preventDefault();
          exportExcel("#resulttable", `gltransaction${new Date().toLocaleString().split(",")[0].replace(/["/"]/g, "")}`);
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

saveConsolidatedGLAccountsReport = function (e) {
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
  let param = getGLTransactionsReportParams();
  param.append('consolidate','YES')
  request.send(param);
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

saveConsolidatedBalanceSheetReport = function (e) {
  var submaindiv = document.getElementById("resultdiv");
  var params =
    "day=" +
    document.getElementById("day").options[document.getElementById("day").selectedIndex].value +
    "&month=" +
    document.getElementById("month").options[document.getElementById("month").selectedIndex].value +
    "&year=" +
    document.getElementById("year").options[document.getElementById("year").selectedIndex].value +
    "&consolidate=YES"

  var request = getAjaxObject();

  showLoader();
  request.open("POST", "scripts/balancesheetreportscript.php", true);
  request.onreadystatechange = function (e) {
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

saveConsolidatedTrialBalanceReport = function (e) {
  var submaindiv = document.getElementById("resultdiv");

  var params =
    "day=" +
    document.getElementById("day").options[document.getElementById("day").selectedIndex].value +
    "&month=" +
    document.getElementById("month").options[document.getElementById("month").selectedIndex].value +
    "&year=" +
    document.getElementById("year").options[document.getElementById("year").selectedIndex].value +
    "&consolidate=YES"
  showLoader();
  var request = getAjaxObject();

  request.open("POST", "scripts/trialbalancereportscript.php", true);
  request.onreadystatechange = function (e) {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
      var respstr = request.responseText;

      submaindiv.style.visibility = "visible";
      submaindiv.innerHTML = request.responseText;
      printbutton.style.visibility = "visible";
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
      printbutton.style.visibility = "visible";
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
      printbutton.style.visibility = "visible";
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

saveConsolidatedIncomeStatementReport = function (e) {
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
    document.getElementById("year1").options[document.getElementById("year1").selectedIndex].value +
    "&consolidate=YES";

  var request = getAjaxObject();

  showLoader();
  request.open("POST", "scripts/incomestatementreportscript.php", true);
  request.onreadystatechange = function (e) {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
      var respstr = request.responseText;

      submaindiv.style.visibility = "visible";
      submaindiv.innerHTML = request.responseText;
      printbutton.style.visibility = "visible";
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
  if (document.getElementById("reference").value.length < 1 || document.getElementById("location").options[document.getElementById("location").selectedIndex].value.length < 1) return;

  var params = "reference=" + document.getElementById("reference").value + "&location=" + document.getElementById("location").options[document.getElementById("location").selectedIndex].value;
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
