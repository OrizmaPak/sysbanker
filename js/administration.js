function groupPermissionControls() {
  const columns = ['permissionrows', 'permissionrows2', 'permissionrows3'].map(id => document.getElementById(id));
  const controls = columns.flatMap(column => [...column.querySelectorAll('.custom-control')]);
  const groups = [
    ['Marketer Deposits', /^(MARKETER POST DEPOSIT|MARKETER VIEW DEPOSITS)$/],
    ['Borrowers & collateral', /BORROWER|GUARANTOR|DIRECTOR|COLLATERAL/],
    ['Loans & repayments', /LOAN|REPAYMENT|PRINCIPAL|ARREARS|MATURITY|LATE/],
    ['Collections', /COLLECTION/],
    ['Savings & current accounts', /SAVINGS?|CURRENT ACCOUNT/],
    ['Transactions & cash', /TRANSACTION|CASHIER|CASH |TILL|CUSTOMER BALANCE|CUSTOMER STATEMENT/],
    ['Fixed & memorandum accounts', /FIXED ACCOUNT|MEMORANDUM/],
    ['Inventory & sales', /INVENTORY|SALES|STOCK|SUPPLIER|RECIPIENT/],
    ['Payroll & personnel', /PAYROLL|PERSONNEL/],
    ['Accounting & reports', /GL ACCOUNT|GL |BALANCE SHEET|TRIAL BALANCE|INCOME STATEMENT|CREDIT BUREAU|CBN REPORT|BUDGET/],
    ['Assets & interbank', /ASSET|INTERBANK/]
  ];
  columns.forEach(column => { column.textContent = ''; });
  const sections = new Map();
  controls.forEach(control => {
    const permission = control.querySelector('input.permission');
    if (!permission) return;
    const name = (groups.find(([, pattern]) => pattern.test(permission.value)) || ['Other permissions'])[0];
    if (!sections.has(name)) {
      const section = document.createElement('section');
      section.className = 'permission-group';
      const heading = document.createElement('h5');
      heading.textContent = name;
      section.appendChild(heading);
      columns[sections.size % columns.length].appendChild(section);
      sections.set(name, section);
    }
    sections.get(name).appendChild(control);
  });
}

const patterns = {
  number: /^[0-9]+$/,
  string: /[a-zA-Z0-9]{2,}/,
  email: /^([a-z\d\.-]+)@([a-z\d-]+)\.([a-z]{2,8})(\.[a-z]{2,8})?$/,
  phone: /[+]?\d[ ]?[(]?\d{3}[)]?[ ]?\d{2,3}[- ]?\d{2}[- ]?\d{2}/,
};

function getOrganisationParams() {
  const params = new FormData(document.getElementById("organisationform"));
  return params;
}

function getLogoParams() {
  const params = new FormData(document.getElementById("logoform"));
  return params;
}

function validateChangeOrganisationInfo() {
  const companyname = document.getElementById("companyname");
  const email = document.getElementById("email");
  const telephone = document.getElementById("telephone");
  const mobile = document.getElementById("mobile");
  const address = document.getElementById("address");
  const customertransactionprefix = document.getElementById("customertransactionprefix");
  const loantransactionprefix = document.getElementById("loantransactionprefix");
  const odtransactionprefix = document.getElementById("odtransactionprefix");
  const savingsprefix = document.getElementById("savingsprefix");
  const isusuprefix = document.getElementById("isusuprefix");
  const personalcurrentprefix = document.getElementById("personalcurrentprefix");
  const groupcurrentprefix = document.getElementById("groupcurrentprefix");
  const glprefix = document.getElementById("glprefix");
  const glaccountprefix = document.getElementById("glaccountprefix");
  const loanprefix = document.getElementById("loanprefix");
  const smssenderid = document.getElementById("smssenderid");
  const smscharge = document.getElementById("smscharge");
  const fixedaccount = document.getElementById("fixedaccount");
  const glassetprefix = document.getElementById("glassetprefix");
  const glcashprefix = document.getElementById("glcashprefix");
  const glexpenseprefix = document.getElementById("glexpenseprefix");
  const glequityprefix = document.getElementById("glequityprefix");
  const glpayableprefix = document.getElementById("glpayableprefix");
  const glrecievableprefix = document.getElementById("glrecievableprefix");
  const glliabilitiesprefix = document.getElementById("glliabilitiesprefix");
  const glincomeprefix = document.getElementById("glincomeprefix");
  const gldepreciationprefix = document.getElementById("gldepreciationprefix");

  let errors = 0;
  let mssg = "";

  !patterns.string.test(glassetprefix.value)
  ? (errors++, glassetprefix.classList.add("border-danger"), (mssg += "Please enter a valid asset account prefix<br/>"))
  : glassetprefix.classList.remove("border-danger");

  !patterns.string.test(glcashprefix.value)
  ? (errors++, glcashprefix.classList.add("border-danger"), (mssg += "Please enter a valid cash account prefix<br/>"))
  : glcashprefix.classList.remove("border-danger");

  !patterns.string.test(glexpenseprefix.value)
  ? (errors++, glexpenseprefix.classList.add("border-danger"), (mssg += "Please enter a valid expense account prefix<br/>"))
  : glexpenseprefix.classList.remove("border-danger");

  !patterns.string.test(glequityprefix.value)
  ? (errors++, glequityprefix.classList.add("border-danger"), (mssg += "Please enter a valid equity account prefix<br/>"))
  : glequityprefix.classList.remove("border-danger");

  !patterns.string.test(glpayableprefix.value)
  ? (errors++, glpayableprefix.classList.add("border-danger"), (mssg += "Please enter a valid payable account prefix<br/>"))
  : glpayableprefix.classList.remove("border-danger");

  !patterns.string.test(glrecievableprefix.value)
  ? (errors++, glrecievableprefix.classList.add("border-danger"), (mssg += "Please enter a valid recievable account prefix<br/>"))
  : glrecievableprefix.classList.remove("border-danger");

  !patterns.string.test(glliabilitiesprefix.value)
  ? (errors++, glliabilitiesprefix.classList.add("border-danger"), (mssg += "Please enter a valid liability account prefix<br/>"))
  : glliabilitiesprefix.classList.remove("border-danger");

  !patterns.string.test(glincomeprefix.value)
  ? (errors++, glincomeprefix.classList.add("border-danger"), (mssg += "Please enter a valid income account prefix<br/>"))
  : glincomeprefix.classList.remove("border-danger");

  !patterns.string.test(gldepreciationprefix.value)
  ? (errors++, gldepreciationprefix.classList.add("border-danger"), (mssg += "Please enter a valid depreciation account prefix<br/>"))
  : gldepreciationprefix.classList.remove("border-danger");

  !/[0-9]$/g.test(smscharge.value)
    ? (errors++, smscharge.classList.add("border-danger"), (mssg += "Please enter a valid amount<br/>"))
    : smscharge.classList.remove("border-danger");

  !patterns.email.test(email.value)
    ? (errors++, email.classList.add("border-danger"), (mssg += "Please enter a valid email<br/>"))
    : email.classList.remove("border-danger");

  !patterns.string.test(companyname.value)
    ? (errors++, companyname.classList.add("border-danger"), (mssg += "Please enter a valid companyname<br/>"))
    : companyname.classList.remove("border-danger");

  !patterns.string.test(address.value)
    ? (errors++, address.classList.add("border-danger"), (mssg += "Please enter a valid address<br/>"))
    : address.classList.remove("border-danger");

  !patterns.string.test(savingsprefix.value)
    ? (errors++, savingsprefix.classList.add("border-danger"), (mssg += "Please enter a valid savings prefix<br/>"))
    : savingsprefix.classList.remove("border-danger");

  !patterns.string.test(personalcurrentprefix.value)
    ? (errors++, personalcurrentprefix.classList.add("border-danger"), (mssg += "Please enter a valid personal current prefix<br/>"))
    : personalcurrentprefix.classList.remove("border-danger");

  !patterns.string.test(fixedaccount.value)
    ? (errors++, fixedaccount.classList.add("border-danger"), (mssg += "Please enter a valid fixed account prefix<br/>"))
    : fixedaccount.classList.remove("border-danger");

  !patterns.string.test(groupcurrentprefix.value)
    ? (errors++, groupcurrentprefix.classList.add("border-danger"), (mssg += "Please enter a valid group current prefix<br/>"))
    : groupcurrentprefix.classList.remove("border-danger");

  !patterns.string.test(glprefix.value)
    ? (errors++, glprefix.classList.add("border-danger"), (mssg += "Please enter a valid GL transaction prefix<br/>"))
    : glprefix.classList.remove("border-danger");

  !patterns.string.test(glaccountprefix.value)
    ? (errors++, glaccountprefix.classList.add("border-danger"), (mssg += "Please enter a valid GL Account prefix<br/>"))
    : glaccountprefix.classList.remove("border-danger");

  !patterns.string.test(loanprefix.value)
    ? (errors++, loanprefix.classList.add("border-danger"), (mssg += "Please enter a valid loan account prefix<br/>"))
    : loanprefix.classList.remove("border-danger");

  !patterns.string.test(isusuprefix.value)
    ? (errors++, isusuprefix.classList.add("border-danger"), (mssg += "Please enter a valid osusu prefix<br/>"))
    : isusuprefix.classList.remove("border-danger");

  !patterns.string.test(customertransactionprefix.value)
    ? (errors++, customertransactionprefix.classList.add("border-danger"), (mssg += "Please enter a valid customer transaction prefix<br/>"))
    : customertransactionprefix.classList.remove("border-danger");

  !patterns.string.test(loantransactionprefix.value)
    ? (errors++, loantransactionprefix.classList.add("border-danger"), (mssg += "Please enter a valid loan transaction prefix<br/>"))
    : loantransactionprefix.classList.remove("border-danger");

  !patterns.string.test(odtransactionprefix.value)
    ? (errors++, odtransactionprefix.classList.add("border-danger"), (mssg += "Please enter a valid od transaction prefix<br/>"))
    : odtransactionprefix.classList.remove("border-danger");

  !patterns.string.test(smssenderid.value)
    ? (errors++, smssenderid.classList.add("border-danger"), (mssg += "Please enter a valid sms sender id<br/>"))
    : smssenderid.classList.remove("border-danger");

  smssenderid.value.trim().length > 10
    ? (errors++, smssenderid.classList.add("border-danger"), (mssg += "Sms sender id should not be greater than 10 characters<br/>"))
    : smssenderid.classList.remove("border-danger");

  !patterns.phone.test(telephone.value)
    ? (errors++, telephone.classList.add("border-danger"), (mssg += "Please enter a valid Telephone number<br/>"))
    : telephone.classList.remove("border-danger");

  if (mobile.value.trim() !== "") {
    !patterns.phone.test(mobile.value)
      ? (errors++, mobile.classList.add("border-danger"), (mssg += "Please enter a valid mobile phone number<br/>"))
      : mobile.classList.remove("border-danger");
  }

  if (errors > 0) {
    toastr.error(mssg);
    return false;
  } else {
    return true;
  }
}

function validateCompanyLogo() {
  const logo = document.getElementById("logo");
  let errors = 0;
  let mssg = "";
  let imageType = ["gif", "png", "jpg", "jpeg", "bmp"];

  if (logo.value.trim().length < 1) {
    errors++;
    mssg += `Please select a logo image<br/>`;
  }

  if (logo.files[0].size > 500000) {
    errors++;
    mssg += `Logo should not exceed 500kb<br/>`;
  }
  if (logo.value.trim().length > 1) {
    let filetype = logo.value.substring(logo.value.lastIndexOf(".") + 1).toLowerCase();
    imageType.includes(filetype) ? null : (errors++, (mssg += `Logo format must be jpg,png,gif,gif or bmp<br/>`));
  }

  if (errors > 0) {
    toastr.error(mssg);
    return false;
  } else {
    return true;
  }
}

async function saveOrganisationInfo() {
  if (!validateChangeOrganisationInfo()) return;
  document.getElementById("savebtn").innerHTML = `processing...`;
  document.getElementById("savebtn").disabled = true;
  const res = await fetch("scripts/updateorganisationinfo.php", { method: "POST", headers: new Headers(), body: getOrganisationParams() });
  document.getElementById("savebtn").innerHTML = `Save Changes&nbsp;<i class="fa fa-floppy-o"></i>`;
  document.getElementById("savebtn").disabled = false;
  if ((await res.text()) === "successful") {
    toastr.success("Updated successful");
    // $("#organisationmodal").modal("hide");
    // openOrganisationInfo();
  } else {
    toastr.error("update unsuccessful");
  }
}

async function saveCompanyLogo() {
  if (!validateCompanyLogo()) return;
  document.getElementById("savelogo").innerHTML = `uploading...`;
  document.getElementById("savelogo").disabled = true;
  const res = await fetch("scripts/updateorganisationlogo.php", { method: "POST", headers: new Headers(), body: getLogoParams() });
  document.getElementById("savelogo").innerHTML = `Save&nbsp;<i class="fa fa-floppy-o"></i>`;
  document.getElementById("savelogo").disabled = false;
  if ((await res.text()) === "successful") {
    toastr.success("Company Logo updated successfully");
    $("#logomodal").modal("hide");
    editOrganisationInfo();
  } else {
    toastr.error("update unsuccessful");
  }
}

async function openOrganisationInfo() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("organisationinfo.php");
  const logo = document.getElementById("logo");

  logo.addEventListener("change", e => {
    e.preventDefault();
    const reader = new FileReader();
    const imgtag = document.getElementById("imgpreview");
    const selectedFile = document.getElementById("logo").files[0];
    reader.addEventListener("load", e => {
      imgtag.src = e.target.result;
    });
    reader.readAsDataURL(selectedFile);
  });

  const savelogo = document.getElementById("savelogo");
  const editbtn = document.getElementById("editbtn");
  const copykey = document.getElementById("copykey");
  const apikey = document.getElementById("apikey");
  const keyrevealer = document.getElementById("keyrevealer");
  const generatekey = document.getElementById("generatekey");
  const copiedalert = document.getElementById("copied-alert");

  savelogo.addEventListener("click", saveCompanyLogo);
  editbtn.addEventListener("click", editOrganisationInfo);

  if (keyrevealer)
    keyrevealer.addEventListener("click", e => {
      if (e.target.classList.contains("fa-eye")) {
        e.target.classList.remove("fa-eye");
        e.target.classList.add("fa-eye-slash");
        apikey.type = "text";
      } else {
        e.target.classList.add("fa-eye");
        e.target.classList.remove("fa-eye-slash");
        apikey.type = "password";
      }
    });

  if (copykey)
    copykey.addEventListener("click", e => {
      apikey.select();
      apikey.setSelectionRange(0, 9999);
      document.execCommand("copy");
      copiedalert.classList.remove("hide");

      setTimeout(() => {
        copiedalert.classList.add("hide");
      }, 2000);
    });

  if (generatekey)
    generatekey.addEventListener("click", () => {
      generateApiKey();
    });

  async function generateApiKey() {
    try {
      generatekey.innerHTML = `Generating... <i class="fa fa-cog fa-spin"></i>`;
      generatekey.disabled = true;

      const companyid = document.getElementById("companyid");
      const param = new FormData();
      param.append("companyid", companyid.value);

      const result = await httpJsonRequest("scripts/generateapikey.php", param);

      generatekey.innerHTML = `Generate&nbsp;New&nbsp;Key&nbsp;<i class="fa fa-cog"></i>`;
      generatekey.disabled = false;

      if (result.status) {
        apikey.value = result.key;
        toastr.success("Genrated successfully");
      } else {
        toastr.error("Failed to generate new API Key, Try Again");
      }
    } catch ({ message: error }) {
      toastr.error(error);
      generatekey.innerHTML = `Generate&nbsp;New&nbsp;Key&nbsp;<i class="fa fa-cog"></i>`;
      generatekey.disabled = false;
    } finally {
      generatekey.innerHTML = `Generate&nbsp;New&nbsp;Key&nbsp;<i class="fa fa-cog"></i>`;
      generatekey.disabled = false;
    }
  }
}

async function editOrganisationInfo() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("updateorganisationinfo.php");

  const logo = document.getElementById("logo");

  logo.addEventListener("change", (e) => {
    e.preventDefault();
    const reader = new FileReader();
    const imgtag = document.getElementById("imgpreview");
    const selectedFile = document.getElementById("logo").files[0];
    reader.addEventListener("load", (e) => {
      imgtag.src = e.target.result;
    });
    reader.readAsDataURL(selectedFile);
  });

  const savelogo = document.getElementById("savelogo");
  // const editbtn = document.getElementById("editbtn");
  const copykey = document.getElementById("copykey");
  const apikey = document.getElementById("apikey");
  const keyrevealer = document.getElementById("keyrevealer");
  const generatekey = document.getElementById("generatekey");
  const copiedalert = document.getElementById("copied-alert");

  savelogo.addEventListener("click", saveCompanyLogo);
  // editbtn.addEventListener("click", editOrganisationInfo);

  if (keyrevealer)
    keyrevealer.addEventListener("click", (e) => {
      if (e.target.classList.contains("fa-eye")) {
        e.target.classList.remove("fa-eye");
        e.target.classList.add("fa-eye-slash");
        apikey.type = "text";
      } else {
        e.target.classList.add("fa-eye");
        e.target.classList.remove("fa-eye-slash");
        apikey.type = "password";
      }
    });

  if (copykey)
    copykey.addEventListener("click", (e) => {
      apikey.select();
      apikey.setSelectionRange(0, 9999);
      document.execCommand("copy");
      copiedalert.classList.remove("hide");

      setTimeout(() => {
        copiedalert.classList.add("hide");
      }, 2000);
    });

  if (generatekey)
    generatekey.addEventListener("click", () => {
      generateApiKey();
    });

  async function generateApiKey() {
    try {
      generatekey.innerHTML = `Generating... <i class="fa fa-cog fa-spin"></i>`;
      generatekey.disabled = true;

      const companyid = document.getElementById("companyid");
      const param = new FormData();
      param.append("companyid", companyid.value);

      const result = await httpJsonRequest("scripts/generateapikey.php", param);

      generatekey.innerHTML = `Generate&nbsp;New&nbsp;Key&nbsp;<i class="fa fa-cog"></i>`;
      generatekey.disabled = false;

      if (result.status) {
        apikey.value = result.key;
        toastr.success("Genrated successfully");
      } else {
        toastr.error("Failed to generate new API Key, Try Again");
      }
    } catch ({ message: error }) {
      toastr.error(error);
      generatekey.innerHTML = `Generate&nbsp;New&nbsp;Key&nbsp;<i class="fa fa-cog"></i>`;
      generatekey.disabled = false;
    } finally {
      generatekey.innerHTML = `Generate&nbsp;New&nbsp;Key&nbsp;<i class="fa fa-cog"></i>`;
      generatekey.disabled = false;
    }
  }

  const savebtn = document.getElementById("savebtn");
  // const backbtn = document.getElementById("backbtn");

  savebtn.addEventListener("click", (e) => {
    e.preventDefault();
    saveOrganisationInfo();
  });

  // backbtn.addEventListener("click", e => {
  //   e.preventDefault();
  //   openOrganisationInfo();
  // });
}

function getInterestChargesParams() {
  const params = new FormData();
  const savingsdate = document.getElementById("savingsdate");
  const savingstime = document.getElementById("savingstime");
  const maintenancedate = document.getElementById("maintenancedate");
  const maintenancetime = document.getElementById("maintenancetime");
  const odinterestdate = document.getElementById("odinterestdate");
  const odinteresttime = document.getElementById("odinteresttime");
  const loaninterestdate = document.getElementById("loaninterestdate");
  const loaninteresttime = document.getElementById("loaninteresttime");
  const automateloaninterest = document.getElementById("automateloaninterest");
  const automateodinterest = document.getElementById("automateodinterest");
  const automatemaintenance = document.getElementById("automatemaintenance");
  const automatesavingsinterest = document.getElementById("automatesavingsinterest");

  params.append("loanparam", `LOAN|${loaninterestdate.value}|${loaninteresttime.value}|${automateloaninterest.checked ? "YES" : "NO"}`);
  params.append("maintenanceparam", `MAINTENANCE|${maintenancedate.value}|${maintenancetime.value}|${automatemaintenance.checked ? "YES" : "NO"}`);
  params.append("savingsparam", `SAVINGS|${savingsdate.value}|${savingstime.value}|${automatesavingsinterest.checked ? "YES" : "NO"}`);
  params.append("odparam", `OD|${odinterestdate.value}|${odinteresttime.value}|${automateodinterest.checked ? "YES" : "NO"}`);
  return params;
}

async function openLoanCommissions() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("loancommissions.php");

  const savebtn = document.getElementById("savebutton");

  savebtn.addEventListener("click", e => {
    e.preventDefault();
    saveCommissionSettings();
  });
}

async function removeCommissionOption(id) {
  alert(id)
  let body = new FormData();
  body.append('commissionId', id);

  let resp = await httpJsonRequest("scripts/removecommissionsettings.php", body);
  if (resp.status == true) {
    showResponse(resp.message);
    await openLoanCommissions();
  } else {
    showResponse(resp.message);
  }
}

async function saveCommissionSettings() {
  let minprincipal = document.getElementById('minprincipal');
  let maxprincipal = document.getElementById('maxprincipal');
  let percentage = document.getElementById('percentage');

  if (minprincipal.value == "" || maxprincipal == "" || percentage == "") {
    toastr.error("Please fill all fields");
    minprincipal.classList.add('border-danger');
    maxprincipal.classList.add('border-danger');
    percentage.classList.add('border-danger');
    return
  }

  body = new FormData();
  body.append('minprincipal', minprincipal.value);
  body.append('maxprincipal', maxprincipal.value);
  body.append('percentage', percentage.value);
  let resp = await httpJsonRequest("scripts/addcommissionsettings.php", body);
  if (resp.status == true) {
    showResponse(resp.message);
    await openLoanCommissions();
  } else {
    showResponse(resp.message);
  }
}

async function openInterestChargesSettings() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("interestchargessettings.php");
  const editall = document.querySelector("#editall");
  const savebtn = document.querySelector("#savebtn");
  const datepicker = document.querySelectorAll(".datepicker");

  editall.addEventListener("click", e => {
    if (editall.classList.contains("btn-secondary")) {
      editall.classList.toggle("btn-secondary");
      editall.classList.toggle("btn-danger");
      editall.innerHTML = `Cancel&nbsp;Edit&nbsp;<i class="fa fa-ban"></i>`;
      datepicker.forEach(input => (input.disabled = false));
    } else {
      editall.classList.toggle("btn-secondary");
      editall.classList.toggle("btn-danger");
      editall.innerHTML = `Edit&nbsp;<i class="fa fa-pencil"></i>`;
      datepicker.forEach(input => (input.disabled = true));
    }
  });

  savebtn.addEventListener("click", e => {
    e.preventDefault();
    saveChargesSettings();
  });
}

async function saveChargesSettings() {
  const editall = document.querySelector("#editall");
  const savebtn = document.querySelector("#savebtn");

  savebtn.innerHTML = `<span class="spinner-border spinner-border-sm" role="status"></span>&nbsp;&nbsp;Saving&nbsp;Changes...`;
  editall.disabled = true;
  savebtn.disabled = true;

  const result = await httpJsonRequest("scripts/interestchargessettingsscript.php", getInterestChargesParams());
  savebtn.innerHTML = `Save&nbsp;Changes&nbsp;<i class="fa fa-floppy-o"></i>`;
  editall.disabled = false;
  savebtn.disabled = false;

  if (result.status) {
    toastr.success(result.message);
    openInterestChargesSettings();
  } else {
    toastr.error(result.message);
  }
}

async function openPermissionsTab() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("permissiontab.php");
  const rolepermissions = document.getElementById("rolepermissions");
  const userpermissions = document.getElementById("userpermissions");

  rolepermissions.addEventListener("click", openRolePermissionSettings);
  userpermissions.addEventListener("click", openUserPermissionSettings);
}

async function openRolePermissionSettings() {
  let existingPermissions = [];
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("permissionsettings.php");

  const array1 = [
    "BUDGETING",
    "ADD BORROWERS",
    "VIEW INDIVIDUAL BORROWERS",
    "VIEW CORPORATE BORROWERS",
    "ADD BORROWER GROUP",
    "VIEW BORROWER GROUPS",
    "SEND EMAIL TO ALL BORROWERS",
    "SEND SMS TO ALL BORROWERS",
    "ADD LOANS",
    "VIEW ALL LOANS",
    "LOAN TRANSACTION REPORT",
    "LOAN CLASSIFICATION REPORT",
    "LOAN FEE",
    "DUE LOANS",
    "MISSED REPAYMENTS",
    "LOANS IN ARREARS",
    "PAST MATURITY DATE",
    "NO REPAYMENTS",
    "PRINCIPAL OUTSTANDING",
    "1 MONTH LATE LOANS",
    "3 MONTHS LATE LOANS",
    "INTERESTS",
    "GUARANTORS",
    "DIRECTORS",
    "APPROVE LOANS",
    "ADD REPAYMENT",
    "VIEW REPAYMENT (REPAYMENT SCHEDULE)",
    "ADD COLLATERAL",
    "VIEW COLLATERAL",
    "ADD COLLECTIONS",
    "APPROVE COLLECTIONS",
    "COLLECTIONS REPORT",
    "VIEW COLLECTIONS",
    "ADD SAVINGS ACCOUNT",
    "VIEW SAVINGS ACCOUNTS",
    "ACCESS VAULT"
  ];

  const array2 = [
    "APPLY SAVINGS COMMISSIONS",
    "VIEW SAVINGS COMMISIONS",
    "APPLY SAVINGS INTERESTS",
    "VIEW SAVING INTERESTS",
    "SEND EMAIL TO SAVINGS ACCOUNT",
    "SEND SMS TO SAVINGS ACCOUNT",
    "ADD PERSONAL CURRENT ACCOUNT",
    "VIEW PERSONAL CURRENT ACCOUNTS",
    "ADD GROUP CURRENT ACCOUNT",
    "VIEW GROUP CURRENT ACCOUNTS",
    "VIEW CURRENT ACCOUNT MAINTENANCE CHARGES",
    "APPLY CURRENT ACCOUNT MAINTENANCE CHARGES",
    "SEND EMAIL TO ALL CURRENT ACCOUNTS",
    "SEND SMS TO ALL CURRENT ACCOUNTS",
    "ADD TRANSACTIONS",
    "APPROVE TRANSACTIONS",
    "DEPOSIT TRANSACTIONS",
    "WITHDRAWAL TRANSACTIONS",
    "VIEW TRANSACTIONS",
    "UPLOAD TRANSACTIONS",
    "UPLOAD TRANSACTIONS LOGS",
    "CASH ALLOCATIONS AND TILLS",
    "VIEW TILLS",
    "VIEW CASHIER TRANSACTIONS",
    "VIEW CUSTOMER BALANCES",
    "VIEW CUSTOMER STATEMENTS",
    "ADD FIXED ACCOUNT",
    "FIXED ACCOUNT INTEREST",
    "VIEW FIXED ACCOUNTS",
    "ADD INVENTORY",
    "VIEW INVENTORY",
    "ADD SUPPLIERS",
    "VIEW SUPPLIERS",
    "ADD SALES / OD",
    "VIEW SALES / OD",
  ];

  const array3 = [
    "MARKETER POST DEPOSIT",
    "MARKETER VIEW DEPOSITS",
    "SALES REPAYMENT",
    "PAYMENT SCHEDULE",
    "OD INTEREST",
    "PURCHASE INVENTORY",
    "VIEW STOCK HISTORY",
    "ADD RECIPIENT",
    "VIEW RECIPIENTS",
    "ADD INTERBANK TRANSACTIONS",
    "VIEW INTERBANK TRANSACTIONS",
    "ADD MEMORANDUM ACCOUNT",
    "VIEW MEMORANDUM ACCOUNTS",
    "ADD MEMORANDUM TRANSACTIONS",
    "VIEW MEMORANDUM TRANSACTIONS",
    "REGISTER ASSET",
    "VIEW ASSETS",
    "EDIT ASSET",
    "VIEW ASSETS REPORTS",
    "ADD PAYROLL",
    "PAYROLL REPORT",
    "ADD PERSONNEL",
    "VIEW PERSONNEL",
    "ADD GL ACCOUNT",
    "VIEW GL ACCOUNTS",
    "ADD GL TRANSACTION",
    "VIEW GL ACCOUNT HISTORY",
    "VIEW TRIAL BALANCE",
    "VIEW INCOME STATEMENT",
    "VIEW BALANCE SHEET",
    "CBN REPORT",
    "CREDIT BUREAU REPORT",
    "CASHIER LIMIT",
    "OD LIMIT",
    "TOGGLE ACCOUNT STATUS",
    "APPLY SMS CHARGES",
    "CONTACT SUPPORT",
	"VIEW CASHIER TRANSACTIONS SUMMARY"
  ];

  (function displayData() {
    let template = "";
    let template2 = "";
    let template3 = "";

    array1.map((permission, index) => {
      template += `<div class="custom-control custom-switch">
        <input type="checkbox" class="custom-control-input permission" id="template1${index}" value="${permission}"/>
        <label class="custom-control-label mt-1 p-1" style="cursor: pointer; font-size: 13px" for="template1${index}">${permission}</label>
      </div>`;
    });

    array2.map((permission, index) => {
      template2 += `<div class="custom-control custom-switch">
        <input type="checkbox" class="custom-control-input permission" id="template2${index}" value="${permission}"/>
        <label class="custom-control-label mt-1 p-1" style="cursor: pointer; font-size: 13px" for="template2${index}">${permission}</label>
      </div>`;
    });

    array3.map((permission, index) => {
      template3 += `<div class="custom-control custom-switch">
        <input type="checkbox" class="custom-control-input permission" id="template3${index}" value="${permission}"/>
        <label class="custom-control-label mt-1 p-1" style="cursor: pointer; font-size: 13px" for="template3${index}">${permission}</label>
      </div>`;
    });

    document.getElementById("permissionrows").innerHTML = template;
    document.getElementById("permissionrows2").innerHTML = template2;
    document.getElementById("permissionrows3").innerHTML = template3;
    groupPermissionControls();
  })();

  async function loadPermissions(role) {
    const params = new FormData();
    params.append("role", role);

    document.getElementById("confirmpermissions").classList.remove("hide");
    const result = await httpJsonRequest("scripts/loadpermissionsscript.php", params);
    const rolepermissions = (result.access || "").split(",").map(value => value.trim()).filter(Boolean);
    existingPermissions = rolepermissions;
    document.getElementById("confirmpermissions").classList.add("hide");

    let template = "";
    let template2 = "";
    let template3 = "";

    array1.map((permission, index) => {
      if (rolepermissions.includes(permission)) {
        template += `<div class="custom-control custom-switch">
        <input type="checkbox" class="custom-control-input permission" id="template1${index}" value="${permission}" checked/>
        <label class="custom-control-label mt-1 p-1" style="cursor: pointer; font-size: 13px" for="template1${index}">${permission}</label>
      </div>`;
      } else {
        template += `<div class="custom-control custom-switch">
        <input type="checkbox" class="custom-control-input permission" id="template1${index}" value="${permission}"/>
        <label class="custom-control-label mt-1 p-1" style="cursor: pointer; font-size: 13px" for="template1${index}">${permission}</label>
      </div>`;
      }
    });

    array2.map((permission, index) => {
      if (rolepermissions.includes(permission)) {
        template2 += `<div class="custom-control custom-switch">
        <input type="checkbox" class="custom-control-input permission" id="template2${index}" value="${permission}" checked/>
        <label class="custom-control-label mt-1 p-1" style="cursor: pointer; font-size: 13px" for="template2${index}">${permission}</label>
      </div>`;
      } else {
        template2 += `<div class="custom-control custom-switch">
        <input type="checkbox" class="custom-control-input permission" id="template2${index}" value="${permission}"/>
        <label class="custom-control-label mt-1 p-1" style="cursor: pointer; font-size: 13px" for="template2${index}">${permission}</label>
      </div>`;
      }
    });

    array3.map((permission, index) => {
      if (rolepermissions.includes(permission)) {
        template3 += `<div class="custom-control custom-switch">
        <input type="checkbox" class="custom-control-input permission" id="template3${index}" value="${permission}" checked/>
        <label class="custom-control-label mt-1 p-1" style="cursor: pointer; font-size: 13px" for="template3${index}">${permission}</label>
      </div>`;
      } else {
        template3 += `<div class="custom-control custom-switch">
        <input type="checkbox" class="custom-control-input permission" id="template3${index}" value="${permission}"/>
        <label class="custom-control-label mt-1 p-1" style="cursor: pointer; font-size: 13px" for="template3${index}">${permission}</label>
      </div>`;
      }
    });

    document.getElementById("permissionrows").innerHTML = template;
    document.getElementById("permissionrows2").innerHTML = template2;
    document.getElementById("permissionrows3").innerHTML = template3;
    groupPermissionControls();
  }

  function getPermissionsParam() {
    const params = new FormData();
    let checkedpermissions = "";
    const permissions = document.querySelectorAll(".permission");
    const role = document.querySelector("#userroleslist");

    permissions.forEach(permission => {
      if (permission.checked) {
        checkedpermissions += checkedpermissions === "" ? permission.value : `,${permission.value}`;
      }
    });

    const knownPermissions = new Set([...permissions].map(permission => permission.value));
    const unknownPermissions = existingPermissions.filter(permission => !knownPermissions.has(permission));
    checkedpermissions = [checkedpermissions, ...unknownPermissions].filter(Boolean).join(",");

    params.append("role", role[role.selectedIndex].value);
    params.append("access", checkedpermissions);

    return params;
  }

  async function savePermissionChanges() {
    await httpRequest("scripts/updaterolepermissions.php", getPermissionsParam());
    toastr.success("Permissions set successfully");
  }

  const backbtn = document.getElementById("backbtn");
  backbtn.addEventListener("click", openPermissionsTab);

  document.getElementById("addrole").addEventListener("click", async e => {
    const newrolename = document.getElementById("newrolename");
    if (!/[a-zA-Z0-9]{2,}/.test(newrolename.value)) {
      toastr.error("please enter a role name before submitting");
      return;
    }

    const param = new FormData();
    param.append("role", newrolename.value);
    try {
      showLoader();
      const result = await httpJsonRequest("scripts/addrolescript.php", param);
      hideLoader();

      if (result.status) {
        toastr.success(result.message);
        openRolePermissionSettings();
      } else {
        toastr.error(result.message);
      }
    } catch ({ message: error }) {
      hideLoader();
      showResponse(error);
    }
  });

  document.getElementById("userroleslist").addEventListener("change", e => {
    loadPermissions(e.target.value);
  });

  document.getElementById("savebtn").addEventListener("click", e => {
    const role = document.querySelector("#userroleslist");
    if (role[role.selectedIndex].value == "") {
      toastr.warning("Please select a role to update permissions");
      return;
    }
    document.querySelector(".permissionsmodal").classList.remove("hide");
  });

  document.getElementById("permissionsconfirm").addEventListener("click", savePermissionChanges);

  document.getElementById("selectall").addEventListener("click", e => {
    e.preventDefault();
    document.querySelectorAll(".permission").forEach(check => {
      if (check.disabled == false) check.checked = true;
    });
  });

  document.getElementById("reset").addEventListener("click", e => {
    e.preventDefault();
    document.querySelectorAll(".permission").forEach(check => {
      if (check.disabled == false) check.checked = false;
    });
  });
}

async function openUserPermissionSettings() {
  let existingPermissions = [];
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("userpermissionsettings.php");
  const backbtn = document.getElementById("backbtn");

  backbtn.addEventListener("click", openPermissionsTab);

  const array1 = [
    "BUDGETING",
    "ADD BORROWERS",
    "VIEW INDIVIDUAL BORROWERS",
    "VIEW CORPORATE BORROWERS",
    "ADD BORROWER GROUP",
    "VIEW BORROWER GROUPS",
    "SEND EMAIL TO ALL BORROWERS",
    "SEND SMS TO ALL BORROWERS",
    "ADD LOANS",
    "VIEW ALL LOANS",
    "LOAN TRANSACTION REPORT",
    "LOAN CLASSIFICATION REPORT",
    "LOAN FEE",
    "DUE LOANS",
    "MISSED REPAYMENTS",
    "LOANS IN ARREARS",
    "PAST MATURITY DATE",
    "NO REPAYMENTS",
    "PRINCIPAL OUTSTANDING",
    "1 MONTH LATE LOANS",
    "3 MONTHS LATE LOANS",
    "INTERESTS",
    "GUARANTORS",
    "DIRECTORS",
    "APPROVE LOANS",
    "ADD REPAYMENT",
    "VIEW REPAYMENT (REPAYMENT SCHEDULE)",
    "ADD COLLATERAL",
    "VIEW COLLATERAL",
    "ADD COLLECTIONS",
    "APPROVE COLLECTIONS",
    "COLLECTIONS REPORT",
    "VIEW COLLECTIONS",
    "ADD SAVINGS ACCOUNT",
    "VIEW SAVINGS ACCOUNTS",
    "ACCESS VAULT"
  ];
  
  const array2 = [
    "APPLY SAVINGS COMMISSIONS",
    "VIEW SAVINGS COMMISIONS",
    "APPLY SAVINGS INTERESTS",
    "VIEW SAVING INTERESTS",
    "SEND EMAIL TO SAVINGS ACCOUNT",
    "SEND SMS TO SAVINGS ACCOUNT",
    "ADD PERSONAL CURRENT ACCOUNT",
    "VIEW PERSONAL CURRENT ACCOUNTS",
    "ADD GROUP CURRENT ACCOUNT",
    "VIEW GROUP CURRENT ACCOUNTS",
    "VIEW CURRENT ACCOUNT MAINTENANCE CHARGES",
    "APPLY CURRENT ACCOUNT MAINTENANCE CHARGES",
    "SEND EMAIL TO ALL CURRENT ACCOUNTS",
    "SEND SMS TO ALL CURRENT ACCOUNTS",
    "ADD TRANSACTIONS",
    "APPROVE TRANSACTIONS",
    "DEPOSIT TRANSACTIONS",
    "WITHDRAWAL TRANSACTIONS",
    "VIEW TRANSACTIONS",
    "UPLOAD TRANSACTIONS",
    "UPLOAD TRANSACTIONS LOGS",
    "CASH ALLOCATIONS AND TILLS",
    "VIEW TILLS",
    "VIEW CASHIER TRANSACTIONS",
    "VIEW CUSTOMER BALANCES",
    "VIEW CUSTOMER STATEMENTS",
    "ADD FIXED ACCOUNT",
    "FIXED ACCOUNT INTEREST",
    "VIEW FIXED ACCOUNTS",
    "ADD INVENTORY",
    "VIEW INVENTORY",
    "ADD SUPPLIERS",
    "VIEW SUPPLIERS",
    "ADD SALES / OD",
    "VIEW SALES / OD",
  ];

  const array3 = [
    "MARKETER POST DEPOSIT",
    "MARKETER VIEW DEPOSITS",
    "SALES REPAYMENT",
    "PAYMENT SCHEDULE",
    "OD INTEREST",
    "PURCHASE INVENTORY",
    "VIEW STOCK HISTORY",
    "ADD RECIPIENT",
    "VIEW RECIPIENTS",
    "ADD INTERBANK TRANSACTIONS",
    "VIEW INTERBANK TRANSACTIONS",
    "ADD MEMORANDUM ACCOUNT",
    "VIEW MEMORANDUM ACCOUNTS",
    "ADD MEMORANDUM TRANSACTIONS",
    "VIEW MEMORANDUM TRANSACTIONS",
    "REGISTER ASSET",
    "VIEW ASSETS",
    "EDIT ASSET",
    "VIEW ASSETS REPORTS",
    "ADD PAYROLL",
    "PAYROLL REPORT",
    "ADD PERSONNEL",
    "VIEW PERSONNEL",
    "ADD GL ACCOUNT",
    "VIEW GL ACCOUNTS",
    "ADD GL TRANSACTION",
    "VIEW GL ACCOUNT HISTORY",
    "VIEW TRIAL BALANCE",
    "VIEW INCOME STATEMENT",
    "VIEW BALANCE SHEET",
    "CBN REPORT",
    "CREDIT BUREAU REPORT",
    "CASHIER LIMIT",
    "OD LIMIT",
    "TOGGLE ACCOUNT STATUS",
    "APPLY SMS CHARGES",
    "CONTACT SUPPORT",
	"VIEW CASHIER TRANSACTIONS SUMMARY"
  ];

  (function displayData() {
    let template = "";
    let template2 = "";
    let template3 = "";

    array1.map((permission, index) => {
      template += `<div class="custom-control custom-switch">
        <input type="checkbox" class="custom-control-input permission" id="template1${index}" value="${permission}"/>
        <label class="custom-control-label mt-1 p-1" style="cursor: pointer; font-size: 13px" for="template1${index}">${permission}</label>
      </div>`;
    });

    array2.map((permission, index) => {
      template2 += `<div class="custom-control custom-switch">
        <input type="checkbox" class="custom-control-input permission" id="template2${index}" value="${permission}"/>
        <label class="custom-control-label mt-1 p-1" style="cursor: pointer; font-size: 13px" for="template2${index}">${permission}</label>
      </div>`;
    });

    array3.map((permission, index) => {
      template3 += `<div class="custom-control custom-switch">
        <input type="checkbox" class="custom-control-input permission" id="template3${index}" value="${permission}"/>
        <label class="custom-control-label mt-1 p-1" style="cursor: pointer; font-size: 13px" for="template3${index}">${permission}</label>
      </div>`;
    });

    document.getElementById("permissionrows").innerHTML = template;
    document.getElementById("permissionrows2").innerHTML = template2;
    document.getElementById("permissionrows3").innerHTML = template3;
    groupPermissionControls();
  })();

  async function loadPermissions(role) {
    const params = new FormData();
    params.append("username", role);

    document.getElementById("confirmpermissions").classList.remove("hide");
    const result = await httpJsonRequest("scripts/loaduserpermissionsscript.php", params);
    const rolepermissions = result.userpermissions == null ? [] : result.userpermissions.split(",");
    document.getElementById("confirmpermissions").classList.add("hide");

    let template = "";
    let template2 = "";
    let template3 = "";

    array1.map((permission, index) => {
      if (rolepermissions.includes(permission)) {
        template += `<div class="custom-control custom-switch">
        <input type="checkbox" class="custom-control-input permission" id="template1${index}" value="${permission}" checked/>
        <label class="custom-control-label mt-1 p-1" style="cursor: pointer; font-size: 13px" for="template1${index}">${permission}</label>
      </div>`;
      } else {
        template += `<div class="custom-control custom-switch">
        <input type="checkbox" class="custom-control-input permission" id="template1${index}" value="${permission}"/>
        <label class="custom-control-label mt-1 p-1" style="cursor: pointer; font-size: 13px" for="template1${index}">${permission}</label>
      </div>`;
      }
    });

    array2.map((permission, index) => {
      if (rolepermissions.includes(permission)) {
        template2 += `<div class="custom-control custom-switch">
        <input type="checkbox" class="custom-control-input permission" id="template2${index}" value="${permission}" checked/>
        <label class="custom-control-label mt-1 p-1" style="cursor: pointer; font-size: 13px" for="template2${index}">${permission}</label>
      </div>`;
      } else {
        template2 += `<div class="custom-control custom-switch">
        <input type="checkbox" class="custom-control-input permission" id="template2${index}" value="${permission}"/>
        <label class="custom-control-label mt-1 p-1" style="cursor: pointer; font-size: 13px" for="template2${index}">${permission}</label>
      </div>`;
      }
    });

    array3.map((permission, index) => {
      if (rolepermissions.includes(permission)) {
        template3 += `<div class="custom-control custom-switch">
        <input type="checkbox" class="custom-control-input permission" id="template3${index}" value="${permission}" checked/>
        <label class="custom-control-label mt-1 p-1" style="cursor: pointer; font-size: 13px" for="template3${index}">${permission}</label>
      </div>`;
      } else {
        template3 += `<div class="custom-control custom-switch">
        <input type="checkbox" class="custom-control-input permission" id="template3${index}" value="${permission}"/>
        <label class="custom-control-label mt-1 p-1" style="cursor: pointer; font-size: 13px" for="template3${index}">${permission}</label>
      </div>`;
      }
    });

    document.getElementById("permissionrows").innerHTML = template;
    document.getElementById("permissionrows2").innerHTML = template2;
    document.getElementById("permissionrows3").innerHTML = template3;
    groupPermissionControls();
  }

  function getPermissionsParam() {
    const params = new FormData();
    let checkedpermissions = "";
    const permissions = document.querySelectorAll(".permission");
    const role = document.querySelector("#userroleslist");

    permissions.forEach(permission => {
      if (permission.checked) {
        checkedpermissions += checkedpermissions === "" ? permission.value : `,${permission.value}`;
      }
    });

    const knownPermissions = new Set([...permissions].map(permission => permission.value));
    const unknownPermissions = existingPermissions.filter(permission => !knownPermissions.has(permission));
    checkedpermissions = [checkedpermissions, ...unknownPermissions].filter(Boolean).join(",");

    params.append("username", role[role.selectedIndex].value);
    params.append("permissions", checkedpermissions);

    return params;
  }

  async function savePermissionChanges() {
    await httpRequest("scripts/updateuserpermissions.php", getPermissionsParam());
    toastr.success("Permissions set successfully");
  }

  document.getElementById("userroleslist").addEventListener("change", e => {
    loadPermissions(e.target.value);
  });

  document.getElementById("savebtn").addEventListener("click", e => {
    const role = document.querySelector("#userroleslist");
    if (role[role.selectedIndex].value == "") {
      toastr.warning("Please select a user to update permissions");
      return;
    }
    document.querySelector(".permissionsmodal").classList.remove("hide");
  });

  document.getElementById("permissionsconfirm").addEventListener("click", savePermissionChanges);

  document.getElementById("selectall").addEventListener("click", e => {
    e.preventDefault();
    document.querySelectorAll(".permission").forEach(check => {
      if (check.disabled == false) check.checked = true;
    });
  });

  document.getElementById("reset").addEventListener("click", e => {
    e.preventDefault();
    document.querySelectorAll(".permission").forEach(check => {
      if (check.disabled == false) check.checked = false;
    });
  });
}

async function openUsers() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("users.php");
  getUsersList();
  const passwordreset = document.getElementById("passwordreset");
  passwordreset.addEventListener("click", e => {
    e.preventDefault();
    openPasswordReset();
  });

  formatCurrencyInput(["#amount"]);

const paymentForm = document.getElementById('paymentForm');
if(paymentForm) paymentForm.addEventListener("submit", e => {
  e.preventDefault();
  document.getElementById("paymentbtn").innerHTML = "processing ...";
  document.getElementById("paymentbtn").disabled = true;
  fundServiceBalance();
});
}

function fundServiceBalance() {
  let handler = PaystackPop.setup({
    key: 'pk_live_0b8b06cbe1a6bb13e3fff9bb6f14146a0da53b56',
    email: document.getElementById("email-address").value,
    amount: reverseCurrencyFormat(document.getElementById("amount").value) * 100,
    firstname: document.getElementById("first-name").value,
    lastname: document.getElementById("last-name").value,
    ref: ''+Math.floor((Math.random() * 1000000000) + 1),
    onClose: function(){
      document.getElementById("paymentbtn").innerHTML = `Proceed&nbsp;to&nbsp;payment&nbsp;<i class="fa fa-chevron-right"></i>`;
      document.getElementById("paymentbtn").disabled = false;
    },
    callback: function (response){
      const param = new FormData();
      param.append("ref", response.reference);
      param.append("firstname", document.getElementById("first-name").value);
      param.append("lastname", document.getElementById("last-name").value);

      fetch("scripts/paystackverifypayments.php", {method: "POST", headers: new Headers(), body: param})
      .then(res => res.json())
      .then(result => {
        if(result.status) {
          toastr.success(result.message);
          $("#paymentmodal").modal("hide");
          openUsers()
        } else {
          
      document.getElementById("paymentbtn").innerHTML = `Proceed&nbsp;to&nbsp;payment&nbsp;<i class="fa fa-chevron-right"></i>`;
      document.getElementById("paymentbtn").disabled = false;
          toastr.error(result.message);
        }
      })
      .catch(error => console.error(error))
    }
  });
  handler.openIframe();
}

async function getUsersList(pageno = 1) {
  const body = document.getElementById("sysmainpanel");
  const param = new FormData();
  param.append("pageno", pageno);
  document.getElementById("resultdiv").innerHTML = await httpPost("scripts/getusersscripts.php", param);

  document.getElementById("serviceusage").addEventListener("click", openServiceUsageStats);

  const useractionbtn = document.getElementById("userstatusactionmodalbtn");
  if(useractionbtn) useractionbtn.addEventListener("click", e => {
    performUserAction();
  })

  const userphotos = document.querySelectorAll(".userphoto");
  if (userphotos.length > 0) {
    userphotos.forEach(photo => {
      photo.addEventListener("click", e => {
        document.getElementById("selectedimage").src = e.target.src;
        $("#selectedimagemodal").modal("show");
      });
    });
  }
  const balance = await httpJsonRequest("scripts/getservicebalance.php");
  document.getElementById("balance").innerHTML =
    balance.data == "Internet Failure" ? `<i class="fa fa-spinner fa-spin fa-pulse"></i>&nbsp;<small style='font-size: 10px;'>${balance.data}</small>` : numberFormat(balance.data);
  if (balance.data < 100 && balance.data > 10) {
    body.insertAdjacentHTML(
      "afterbegin",
      `<div class="password-alert card bg-info text-white" id="servicealert">
      <small class="text-left"><i class="fa fa-exclamation-triangle"></i> Your service balance is running low. You may not be able to send sms, verify bvn, commercial bank account and inter bank transafers. Please contact service provider</small>
      <div class='d-flex justify-content-end'>
      <button href='#' onclick='removeTarget("servicealert")'>close</button>
      </div>
      </div>`
    );
  }
  if (balance.data <= 10) {
    body.insertAdjacentHTML(
      "afterbegin",
      `<div class="password-alert card bg-danger text-white" id="servicealert">
      <small class="text-left"><i class="fa fa-exclamation-triangle"></i> Your service balance is very low. You may not be able to send sms, verify bvn, commercial bank account and inter bank transafers. Please contact service provider</small>
      <div class='d-flex justify-content-end'>
      <button href='#' onclick='removeTarget("servicealert")'>close</button>
      </div>
  </div>`
    );
  }
}

function setUserActionParams(username, action) {
  document.getElementById("userstatusaction").value = action;
  document.getElementById("userstatususername").value = username;

  document.getElementById("userstatusactionmodal").classList.remove("hide");
}

async function performUserAction() {
 const params = new FormData();
 params.append("username", document.getElementById("userstatususername").value);
 params.append("actiontype", document.getElementById("userstatusaction").value);

 try {
   showLoader();
   const result = await httpJsonRequest("scripts/useractionscript.php", params);
   if(result.status) {
    toastr.success(result.message);
    getUsersList(document.getElementById("currentpagenumber").value);
   } else {
     toastr.error(result.message);
   }
 } catch (error) {
   console.error(error)
 }finally {
   hideLoader()
 }
}

async function openServiceUsageStats () {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("servicestats.php");

  document.getElementById("backbtn").addEventListener("click", openUsers)

  // document.getElementById("printbutton").addEventListener("click", printResult)

  document.getElementById("savebutton").addEventListener("click", getServiceUsageStats)
 
  // document.getElementById("exportbutton").addEventListener("click", (e) => {
  //   e.preventDefault();
  //   exportExcel("#resulttable", `serviceusagereport`);
  // });
}

async function getServiceUsageStats () {  
 const params = new FormData();
 params.append("startdate", document.getElementById("startdate").value);
 params.append("enddate", document.getElementById("enddate").value);

 document.getElementById("resultdiv").innerHTML = await httpRequest("scripts/serviceusagereport.php", params);
}

async function getServiceReportDetail(date, description) {
  const params = new FormData();
  params.append("date", date);
  params.append("description", description);
  
  const result = await httpRequest("scripts/servicereportdetail.php", params);
  document.getElementById("servicedetail").innerHTML = result;
  $("#servicedetailmodal").modal("show");
}

async function openActivitylog() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("activity.php");
  const listcontainer = document.querySelector(".activity-list");
  const searchbtn = document.getElementById("searchbtn");
  // const printbtn = document.getElementById("printbtn");

  listcontainer.innerHTML = await getUserActivityList();

  searchbtn.addEventListener("click", async e => {
    e.preventDefault();
    showLoader();
    listcontainer.innerHTML = await getUserActivityList();
    hideLoader();
  });

  // printbtn.addEventListener("click", e => {
  //   e.preventDefault();
  //   printResult();
  // });
}

async function getUserActivityList(limit = 10) {
  const username = document.getElementById("username");
  const startdate = document.getElementById("startdate");
  const enddate = document.getElementById("enddate");
  const param = new FormData();
  param.append("limit", limit);
  param.append("username", username.options[username.selectedIndex].value);
  param.append("startdate", startdate.value);
  param.append("enddate", enddate.value);
  const result = await httpJsonRequest("scripts/activitylogscript.php", param);

  let activities = "<div class='text-center'>User Activities</div>";

  if (result.status) {
    result.data.data.map((activity, i) => {
      activities += `<li class="activity mb-2" id='${i}'>
                  <div><b>${activity.username}</b></div>
                  <small>
                    ${activity.description}
                  </small><br/>
                  <small class="text-muted">${activity.created_at}</small><br/>
                  <small class="text-muted">${moment(activity.created_at, "YYYYMMDD hms").fromNow()}</small>
                  </li>`;
    });
  } else {
    activities += `<div class='text-center mt-5'>
                    <i class='fa fa-ban fa-3x text-danger'></i>
                    <div>No result found</div>
                  </div>`;
  }

  if (result.status && result.data.count > result.data.data.length) {
    activities += `<div class='d-flex justify-content-start'>
    <a href="#" onclick='loadMoreUserActivities(${result.data.limit + 5})'><small>See&nbsp;more&nbsp;&rarr;</small></a>
    <small id='loadmoreactivity' class='px-2 hide'><span class='spinner-grow text-info' role='status'></span></small>
</div>`;
  }
  return activities;
}

async function loadMoreUserActivities(limit) {
  const listcontainer = document.querySelector(".activity-list");
  document.getElementById("loadmoreactivity").classList.remove("hide");
  listcontainer.innerHTML = await getUserActivityList(limit);
  window.scrollBy(0, listcontainer.offsetHeight);
}

async function openRegisterMembers() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("members/members.php");

  const resetbtn = document.getElementById("resetbtn");
  const submitbtn = document.getElementById("submitbtn");
  const accountnumber = document.getElementById("accountnumber");
  const accountname = document.getElementById("accountname");
  const memberimagethumnail = document.getElementById("memberimagethumnail");
  const memberimage = document.getElementById("memberimage");

  memberimage.addEventListener("change", e => {
    const reader = new FileReader();
    const selectedfile = e.target.files[0];

    reader.addEventListener("load", e => {
      memberimagethumnail.src = e.target.result;
    });
    reader.readAsDataURL(selectedfile);
  });

  accountnumber.addEventListener("change", async e => {
    const param = new FormData();
    param.append("accountno", e.target.value);
    accountname.value = await httpRequest("scripts/verifyaccount.php", param);
  });

  resetbtn.addEventListener("click", e => {
    e.preventDefault();
    document.getElementById("addmerchantform").reset();
    memberimagethumnail.src = "";
  });

  submitbtn.addEventListener("click", e => {
    e.preventDefault();
    registerMember();
  });
}

function validateRegisterMember() {
  const inputs = document.querySelectorAll("input");
  const selects = document.querySelectorAll("select");
  const accountname = document.getElementById("accountname");
  let errors = 0;
  let mssg = "";

  inputs.forEach(input => {
    if (
      input.value.trim() === "" &&
      input.id !== "which" &&
      input.id !== "othernames" &&
      input.id !== "itemreference" &&
      input.id !== "itemstatus" &&
      input.id !== "searchtext"
    ) {
      errors++;
      input.classList.add("border-danger");
      mssg += `${input.id} is required <br/>`;
    } else {
      input.classList.remove("border-danger");
    }
  });

  selects.forEach(select => {
    if (select.options[select.selectedIndex].value.trim() === "") {
      errors++;
      select.classList.add("border-danger");
      mssg += `${select.id} is required <br/>`;
    } else {
      select.classList.remove("border-danger");
    }
  });

  accountname.value.includes("Does Not Exist") ? (errors++, (mssg += "Account Number does not match any record<br/>")) : null;

  if (errors > 0) {
    toastr.error(mssg);
    return false;
  } else {
    return true;
  }
}

async function registerMember() {
  if (!validateRegisterMember()) return;
  const submitbtn = document.getElementById("submitbtn");
  const params = new FormData(document.getElementById("addmemberform"));

  submitbtn.innerHTML = `<span class="spinner-border spinner-border-sm" role="status"></span>&nbsp;&nbsp;Processing...`;
  submitbtn.disabled = true;
  const result = await httpJsonRequest("members/scripts/registermember.php", params);
  console.log(result);
  submitbtn.innerHTML = `Submit`;
  submitbtn.disabled = false;

  if (result.status) {
    document.getElementById("sysmainpanel").innerHTML = `
      <div class='mt-5'>
      <div class='mt-5 shadow p-2'>
          <div class='d-flex justify-content-center mt-5'>
              <img src='images/success.svg' width='200px' height='200px'/>
          </div>
          <div class='text-center my-2'>
            <h6>${result.message}</h6>
            <p class="text-center">A mail has been sent to the member to verify his account</p>
          </div>
       <div class='d-flex justify-content-center'>
          <button class='btn btn-sm btn-success' onclick="openRegisterMembers()">Create Another</button>
      </div>
      </div>
  </div>`;
  } else {
    toastr.error(result.message);
  }
}

async function viewMembersList(pageno) {
  const param = new FormData();
  param.append("pageno", pageno);
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("members/scripts/viewmembers.php", param);
}

async function openMembersActivities() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("viewmembersactivity.php");
  const listcontainer = document.querySelector(".activity-list");
  const viewbtn = document.getElementById("viewbtn");
  const merchant = document.getElementById("memberid");

  viewbtn.addEventListener("click", async e => {
    e.preventDefault();
    if (merchant.options[merchant.selectedIndex].value == 0) {
      merchant.classList.add("border-danger");
      return;
    } else {
      merchant.classList.remove("border-danger");
    }
    document.getElementById("merchantloader").classList.remove("hide");
    listcontainer.innerHTML = await getMemberActivity();
    document.getElementById("merchantloader").classList.add("hide");
  });
}

async function getMemberActivity(limit = 5) {
  const merchant = document.getElementById("memberid");
  const start = document.getElementById("startdate");
  const end = document.getElementById("enddate");

  const param = new FormData();
  param.append("limit", limit);
  param.append("memberid", merchant.options[merchant.selectedIndex].value);
  param.append("startdate", start.value);
  param.append("enddate", end.value);

  const result = await httpJsonRequest("members/scripts/getmerchantactivities.php", param);

  let activities = "<div class='text-center'>Recent Activities</div>";

  if (result.status) {
    result.data.data.map((activity, i) => {
      activities += `<li class="activity mb-2" id='${i}'>
                  <div>
                    ${activity.description}
                  </div>
                  <div>Member: ${activity.membername}</div>
                  <small class="text-muted">${moment(activity.created_at, "YYYYMMDD hms").fromNow()}</small>
                  </li>`;
    });
  } else {
    activities += `No Recent Activity`;
  }

  if (result.data.count > result.data.data.length) {
    activities += `<div class='d-flex justify-content-start'>
    <a href="#" onclick='loadMoreActivities(${result.data.limit + 5})'><small>See&nbsp;more&nbsp;&rarr;</small></a>
    <small id='loadmoreactivity' class='px-2 hide'><span class='spinner-grow text-info' role='status'></span></small>
</div>`;
  }
  return activities;
}

async function loadMoreActivities(limit) {
  const listcontainer = document.querySelector(".activity-list");
  document.getElementById("loadmoreactivity").classList.remove("hide");
  listcontainer.innerHTML = await getMemberActivity(limit);
  window.scrollBy(0, listcontainer.offsetHeight / 1.5);
}

async function openViewMember(id) {
  const param = new FormData();
  param.append("memberid", id);
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("members/scripts/viewmember.php", param);

  const updatebtn = document.getElementById("updatebtn");
  const photoupdatebtn = document.getElementById("photoupdatebtn");
  const accountnumber = document.getElementById("accountnumber");
  const accountname = document.getElementById("accountname");
  const memberimagethumnail = document.getElementById("memberimagethumnail");
  const memberimage = document.getElementById("memberimage");

  memberimage.addEventListener("change", e => {
    const reader = new FileReader();
    const selectedfile = e.target.files[0];

    reader.addEventListener("load", e => {
      memberimagethumnail.src = e.target.result;
    });
    reader.readAsDataURL(selectedfile);
  });

  accountnumber.addEventListener("change", async e => {
    const param = new FormData();
    param.append("accountno", e.target.value);
    accountname.value = await httpRequest("scripts/verifyaccount.php", param);
  });

  updatebtn.addEventListener("click", e => {
    e.preventDefault();
    updateMember();
  });

  photoupdatebtn.addEventListener("click", e => {
    e.preventDefault();
    updateMemberPhoto();
  });
}

async function openPasswordReset() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("manage_passwordreset.php");
  const backbtn = document.getElementById("backbtn");
  const savebtn = document.getElementById("savebtn");
  const username = document.getElementById("username");
  const email = document.getElementById("email");
  const password = document.getElementById("password");
  const cpassword = document.getElementById("cpassword");
  const revealpassword = document.querySelectorAll(".reveal");

  email.addEventListener("input", e => {
    e.target.nextElementSibling.classList.add("hide");
    e.target.classList.remove("border-danger");
  });

  password.addEventListener("input", e => {
    e.target.nextElementSibling.classList.add("hide");
    e.target.classList.remove("border-danger");
  });

  cpassword.addEventListener("input", e => {
    e.target.nextElementSibling.classList.add("hide");
    e.target.classList.remove("border-danger");
  });

  username.addEventListener("change", e => {
    email.value = e.target.value;
    e.target.nextElementSibling.classList.add("hide");
    e.target.classList.remove("border-danger");
  });

  revealpassword.forEach(reveal => {
    reveal.addEventListener("click", e => {
      if (reveal.classList.contains("fa-eye")) {
        reveal.classList.remove("fa-eye");
        reveal.classList.add("fa-eye-slash");
        reveal.parentElement.childNodes[3].type = "text";
      } else {
        reveal.classList.add("fa-eye");
        reveal.classList.remove("fa-eye-slash");
        reveal.parentElement.childNodes[3].type = "password";
      }
    });
  });

  backbtn.addEventListener("click", e => {
    e.preventDefault();
    openUsers();
  });

  savebtn.addEventListener("click", e => {
    e.preventDefault();
    if (!validatePasswordReset()) return;
    document.querySelector(".deleteconfirm").classList.remove("hide");
  });

  document.getElementById("deleteconfirm").addEventListener("click", e => {
    e.preventDefault();
    submitPasswordReset();
    closeConfirm();
  });
}

function validatePasswordReset() {
  let errors = 0;

  const username = document.getElementById("username");
  const email = document.getElementById("email");
  const password = document.getElementById("password");
  const cpassword = document.getElementById("cpassword");

  username.value.trim() === ""
    ? (username.nextElementSibling.classList.remove("hide"), errors++, username.classList.add("border-danger"))
    : (username.nextElementSibling.classList.add("hide"), username.classList.remove("border-danger"));

  email.value.trim() === ""
    ? (email.nextElementSibling.classList.remove("hide"), errors++, email.classList.add("border-danger"))
    : (email.nextElementSibling.classList.add("hide"), email.classList.remove("border-danger"));

  password.value.trim() === "" || !/[a-zA-Z0-9]{6,}/.test(password.value)
    ? (password.nextElementSibling.classList.remove("hide"), errors++, password.classList.add("border-danger"))
    : (password.nextElementSibling.classList.add("hide"), password.classList.remove("border-danger"));

  password.value.trim() !== cpassword.value
    ? (cpassword.nextElementSibling.classList.remove("hide"), errors++, cpassword.classList.add("border-danger"))
    : (cpassword.nextElementSibling.classList.add("hide"), cpassword.classList.remove("border-danger"));

  return errors > 0 ? false : true;
}

async function submitPasswordReset() {
  if (!validatePasswordReset()) return;
  const savebtn = document.getElementById("savebtn");

  const param = new FormData(document.getElementById("passwordresetform"));

  savebtn.innerHTML = `Submitting...`;
  savebtn.disabled = true;

  const result = await httpJsonRequest("scripts/passwordreset.php", param);

  savebtn.innerHTML = `Submit&nbsp;<i class='fa fa-paper-plane'></i>`;
  savebtn.disabled = false;

  if (result.status) {
    toastr.success(result.message);
    document.getElementById("passwordresetform").reset();
  } else {
    toastr.error(result.message);
  }
}
async function updateMember() {}
async function updateMemberPhoto() {}

const interestchargessettings = document.getElementById("interestchargessettings");
if (interestchargessettings) interestchargessettings.addEventListener("click", openInterestChargesSettings, false);

const loancommissions = document.getElementById("loancommissions");
if (loancommissions) loancommissions.addEventListener("click", openLoanCommissions, false);

const permissionsettings = document.getElementById("permissionsettings");
if (permissionsettings) permissionsettings.addEventListener("click", openPermissionsTab, false);

const organisationinfo = document.getElementById("organisationinfo");
if (organisationinfo) organisationinfo.addEventListener("click", editOrganisationInfo);
// if (organisationinfo) organisationinfo.addEventListener("click", openOrganisationInfo);

const users = document.getElementById("users");
if (users) users.addEventListener("click", openUsers);

const activitylog = document.getElementById("activitylog");
if (activitylog) activitylog.addEventListener("click", openActivitylog);

const registermember = document.getElementById("registermember");
if (registermember) registermember.addEventListener("click", openRegisterMembers);

const viewmembers = document.getElementById("viewmembers");
if (viewmembers) viewmembers.addEventListener("click", () => viewMembersList(1));

const membersactivity = document.getElementById("membersactivity");
if (membersactivity) membersactivity.addEventListener("click", openMembersActivities);
