const registerasset = document.getElementById("registerasset");
const viewassets = document.getElementById("viewassets");
const assetsreport = document.getElementById("assetsreport");

function validateRegisterAsset() {
  let errors = 0;
  const name = document.getElementById("name");
  const description = document.getElementById("description");
  const rate = document.getElementById("rate");
  const cost = document.getElementById("cost");
  const date = document.getElementById("date");
  const cashaccount = document.getElementById("cashaccount");
  const expenseaccount = document.getElementById("expenseaccount");
  const assetaccount = document.getElementById("assetaccount");

  name.value.trim() === ""
    ? (name.nextElementSibling.classList.remove("hide"), errors++, name.classList.add("border-danger"))
    : (name.nextElementSibling.classList.add("hide"), name.classList.remove("border-danger"));

  date.value.trim() === ""
    ? (date.nextElementSibling.classList.remove("hide"), errors++, date.classList.add("border-danger"))
    : (date.nextElementSibling.classList.add("hide"), date.classList.remove("border-danger"));

  description.value.trim() === ""
    ? (description.nextElementSibling.classList.remove("hide"), errors++, description.classList.add("border-danger"))
    : (description.nextElementSibling.classList.add("hide"), description.classList.remove("border-danger"));

  !/^[0-9.]+$/g.test(rate.value) || Number(rate.value) == 0
    ? (rate.nextElementSibling.classList.remove("hide"), errors++, rate.classList.add("border-danger"))
    : (rate.nextElementSibling.classList.add("hide"), rate.classList.remove("border-danger"));

  !/^[0-9.,]+$/g.test(cost.value) || Number(cost.value) == 0
    ? (cost.nextElementSibling.classList.remove("hide"), errors++, cost.classList.add("border-danger"))
    : (cost.nextElementSibling.classList.add("hide"), cost.classList.remove("border-danger"));

  cashaccount.value.trim() === ""
    ? (cashaccount.nextElementSibling.classList.remove("hide"), errors++, cashaccount.classList.add("border-danger"))
    : (cashaccount.nextElementSibling.classList.add("hide"), cashaccount.classList.remove("border-danger"));

  expenseaccount.value.trim() === ""
    ? (expenseaccount.nextElementSibling.classList.remove("hide"), errors++, expenseaccount.classList.add("border-danger"))
    : (expenseaccount.nextElementSibling.classList.add("hide"), expenseaccount.classList.remove("border-danger"));

  assetaccount.value.trim() === ""
    ? (assetaccount.nextElementSibling.classList.remove("hide"), errors++, assetaccount.classList.add("border-danger"))
    : (assetaccount.nextElementSibling.classList.add("hide"), assetaccount.classList.remove("border-danger"));

  if (errors > 0) {
    return false;
  } else {
    return true;
  }
}

async function openRegisterAssets() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("registerassets.php");

  formatCurrencyInput(["#cost"]);

  document.getElementById("amotize").addEventListener("change", (e) => {
    if (e.target.value == "NO") {
      document.getElementById("amotizationperiod").disabled = true;
    } else {
      document.getElementById("amotizationperiod").disabled = false;
    }
  });

  document.getElementById("savebutton").addEventListener("click", (e) => {
    e.preventDefault();
    registerAsset();
  });

  document.getElementById("resetbutton").addEventListener("click", (e) => {
    e.preventDefault();
    document.getElementById("assetregisterform").reset();
  });
}

async function registerAsset() {
  if (!validateRegisterAsset()) return;
  const savebutton = document.getElementById("savebutton");
  const amotizationperiod = document.getElementById("amotizationperiod");
  const cost = document.getElementById("cost");
  const params = new FormData(document.getElementById("assetregisterform"));
  params.append("amotizationperiod", amotizationperiod.value);
  params.append("cost", reverseCurrencyFormat(cost.value));

  savebutton.innerHTML = "Submitting ...";
  savebutton.disabled = true;
  try {
    const result = await httpJsonRequest("scripts/assets/registerasset.php", params);
    if (result.status) {
      toastr.success(result.message);
      document.getElementById("assetregisterform").reset();
    } else {
      toastr.error(result.message);
    }
  } catch ({ message: error }) {
    showResponse(error);
  } finally {
    savebutton.innerHTML = "Submit";
    savebutton.disabled = false;
  }
}

async function openViewAssets() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("scripts/assets/viewassets.php");
  $("#resulttable").DataTable();

  const addnew = document.getElementById("addnew");
  if  (addnew) addnew.addEventListener("click", openRegisterAssets);
  // document.getElementById("printbutton").addEventListener("click", printResult);

  // document.getElementById("exportbutton").addEventListener("click", (e) => {
  //   e.preventDefault();
  //   exportExcel("#resulttable", `assetlist`);
  // });
}

async function openAssetStat(id) {
  const param = new FormData();
  param.append("assetid", id);
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("scripts/assets/assetdepreciationreport.php", param);

  document.getElementById("backbtn").addEventListener("click", (e) => {
    e.preventDefault();
    openViewAssets();
  });

  // document.getElementById("printbutton").addEventListener("click", printResult);

  // document.getElementById("exportbutton").addEventListener("click", (e) => {
  //   e.preventDefault();
  //   exportExcel("#resulttable", `assetdepreciationreport`);
  // });

}

async function openEditAsset(id) {
  const param = new FormData();
  param.append("assetid", id);
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("scripts/assets/editasset.php", param);

  document.getElementById("backbtn").addEventListener("click", (e) => {
    e.preventDefault();
    openViewAssets();
  });

  document.getElementById("savebutton").addEventListener("click", (e) => {
    e.preventDefault();
    updateAssets();
  });
}

async function updateAssets() {
  const savebutton = document.getElementById("savebutton");
  const param = new FormData(document.getElementById("assetupdateform"));

  savebutton.innerHTML = "Updating ...";
  savebutton.disabled = true;
  try {
    const result = await httpJsonRequest("scripts/assets/updateasset.php", param);
    if (result.status) {
      toastr.success(result.message);
    } else {
      toastr.error(result.message);
    }
  } catch ({ message: error }) {
    showResponse(error);
  } finally {
    savebutton.innerHTML = "Update&nbsp;<i class='fa fa-cloud-upload'></i>";
    savebutton.disabled = false;
  }
}

async function openAssetsReport() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("viewassetreport.php");

  document.getElementById("savebutton").addEventListener("click", (e) => {
    e.preventDefault();
    getAssetReport();
  });

  // document.getElementById("printbutton").addEventListener("click", printResult);

  // document.getElementById("exportbutton").addEventListener("click", (e) => {
  //   e.preventDefault();
  //   exportExcel("#resulttable", `assetreport`);
  // });
}

async function getAssetReport() {
  const param = new FormData();
  param.append("date", document.getElementById("date").value);
  param.append("location", document.getElementById("location").value);

  document.getElementById("resultdiv").innerHTML = await httpRequest("scripts/assets/assetreportscript.php", param);
}

if (registerasset) registerasset.addEventListener("click", openRegisterAssets);
if (viewassets) viewassets.addEventListener("click", openViewAssets);
if (assetsreport) assetsreport.addEventListener("click", openAssetsReport);
