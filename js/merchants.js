function validateCreateMerchant() {
  const inputs = document.querySelectorAll("input");
  const selects = document.querySelectorAll("select");
  const accountname = document.getElementById("accountname");
  const documenttype = document.querySelectorAll(".documenttype");
  const merchantdocs = document.querySelectorAll(".merchantdoc");
  let errors = 0;
  let mssg = "";
  let docType = ["gif", "png", "jpg", "jpeg", "bmp", "pdf", "doc", "docx"];

  inputs.forEach((input) => {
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

  selects.forEach((select) => {
    if (select.options[select.selectedIndex].value.trim() === "") {
      errors++;
      select.classList.add("border-danger");
      mssg += `${select.id} is required <br/>`;
    } else {
      select.classList.remove("border-danger");
    }
  });

  accountname.value.includes("Does Not Exist") ? (errors++, (mssg += "Account Number does not match any record<br/>")) : null;

  merchantdocs[0].value.trim().length < 1
    ? (errors++, merchantdocs[0].classList.add("border-danger"), (mssg += "You need to add atleast one(1) scanned document<br/>"))
    : merchantdocs[0].classList.remove("border-danger");

  if (merchantdocs[0].value.trim().length > 1) {
    docType.includes(merchantdocs[0].value.substring(merchantdocs[0].value.lastIndexOf(".") + 1).toLowerCase())
      ? merchantdocs[0].classList.remove("border-danger")
      : (errors++,
        merchantdocs[0].classList.add("border-danger"),
        (mssg += `Document format must be jpg,png,gif,gif,pdf,doc,docx or bmp check document no. 1<br/>`));

    !/[a-zA-Z]{1,}/.test(documenttype[0].options[documenttype[0].selectedIndex].value)
      ? (documenttype[0].classList.add("border-danger"), errors++, (mssg += "The no. 1 document title is not valid<br/>"))
      : documenttype[0].classList.remove("border-danger");
  }

  for (let i = 1; i < merchantdocs.length; i++) {
    if (merchantdocs[i].value.trim().length > 1) {
      let filetype = merchantdocs[i].value.substring(merchantdocs[i].value.lastIndexOf(".") + 1).toLowerCase();
      docType.includes(filetype)
        ? merchantdocs[i].classList.remove("border-danger")
        : (errors++,
          merchantdocs[i].classList.add("border-danger"),
          (mssg += `Document format must be jpg,png,gif,gif,pdf,doc,docx or bmp check document no. ${i + 1}<br/>`));

      !/[a-zA-Z]{1,}/.test(documenttype[i].options[documenttype[i].selectedIndex].value)
        ? (errors++, documenttype[i].classList.add("border-danger"), (mssg += `The no. ${i + 1} document title is not valid<br/>`))
        : documenttype[i].classList.remove("border-danger");
    }
  }

  if (errors > 0) {
    toastr.error(mssg);
    return false;
  } else {
    return true;
  }
}

async function openAddMerchants() {
  document.getElementById("sysmainpanel").innerHTML = await loadContent("merchant/merchants.php");

  document.addEventListener("click", (e) => {
    if (e.target.classList.contains("close-btn")) {
      e.preventDefault();
      removeMerchantDocument(e.target.id);
    }
    if (e.target.classList.contains("merchantdoc")) {
      e.target.addEventListener("change", (e) => {
        const reader = new FileReader();
        const selectedfile = e.target.files[0];
        const preview = e.target.previousElementSibling;

        reader.addEventListener("load", (e) => {
          preview.src = e.target.result;
        });
        reader.readAsDataURL(selectedfile);
      });
    }
  });

  const adddocument = document.getElementById("adddocument");
  const resetbtn = document.getElementById("resetbtn");
  const submitbtn = document.getElementById("submitbtn");
  const accountnumber = document.getElementById("accountnumber");
  const accountname = document.getElementById("accountname");
  const merchantimagethumnail = document.getElementById("merchantimagethumnail");
  const merchantimage = document.getElementById("merchantimage");
  const depositlimit = document.getElementById("depositlimit");
  const withdrawallimit = document.getElementById("withdrawallimit");

  merchantimage.addEventListener("change", (e) => {
    const reader = new FileReader();
    const selectedfile = e.target.files[0];

    reader.addEventListener("load", (e) => {
      merchantimagethumnail.src = e.target.result;
    });
    reader.readAsDataURL(selectedfile);
  });

  accountnumber.addEventListener("change", async (e) => {
    const param = new FormData();
    param.append("accountno", e.target.value);
    accountname.value = await httpRequest("scripts/verifyaccount.php", param);
  });

  depositlimit.addEventListener("change", (e) => {
    if (e.target.value.trim() !== "") e.target.value = parseFloat(e.target.value);
  });

  withdrawallimit.addEventListener("change", (e) => {
    if (e.target.value.trim() !== "") e.target.value = parseFloat(e.target.value);
  });

  adddocument.addEventListener("click", (e) => {
    e.preventDefault();
    addMerchantDocument();
  });

  resetbtn.addEventListener("click", (e) => {
    e.preventDefault();
    resetMerchantForm();
  });

  submitbtn.addEventListener("click", (e) => {
    e.preventDefault();
    registerMerchant();
  });
}

function addMerchantDocument() {
  const merchantdoc = document.querySelectorAll(".merchantdoc");
  let id = `file${Math.ceil(Math.random() * 20000000000000)}`;

  if (merchantdoc.length > 5) {
    toastr.warning("Maximum file limit reached !!!<br/> You are allowed to add a maximum of ten (10) documents");
    return;
  }
  const template = `<div class="merchant-doc-container col-md-4 mb-2" id='${id}'>
      <div class="d-flex flex-column">
        <embed width="100%" height="350px" class="docpreview border border-muted" alt="" />
        <input type="file" class="merchantdoc" name="merchantdoc[]" data-id='${id}'/>
        <select id="documenttype" name="documenttype[]" class="custom-select documenttype">
          <option value="" selected>--SELECT DOCUMENT TYPE</option>
          <option value="DRIVERS LICENSE">DRIVERS LICENSE</option>
          <option value="VOTERS CARD">VOTERS CARD</option>
          <option value="INTERNATIONAL PASSPORT">INTERNATIONAL PASSPORT</option>
          <option value="PENCOM ID">PENCOM ID</option>
          <option value="NATIONAL IDENTITY CARD">NATIONAL IDENTITY CARD</option>
          <option value="UTILITY BILL">UTILITY BILL</option>
          <option value="OTHERS">OTHERS</option>
        </select>
        <button id='${id}' class='close-btn btn btn-sm btn-secondary' style='top:-5px;'>X</button>
      </div>
    </div>`;
  document.getElementById("documents-container").insertAdjacentHTML("beforeend", template);
}

function resetMerchantForm() {
  document.getElementById("addmerchantform").reset();
  const images = document.querySelectorAll(".docpreview");
  for (let i = 0; i < images.length; i++) {
    images[i].src = "";
    if (images.length > 1) {
      document.getElementById("documents-container").removeChild(document.querySelector(".merchant-doc-container"));
    }
  }
}

function removeMerchantDocument(id) {
  const merchantdoc = document.querySelectorAll(".merchantdoc");
  for (let i = 0; i < merchantdoc.length; i++) {
    if (merchantdoc[i].getAttribute("data-id") === id) {
      document.getElementById("documents-container").removeChild(document.getElementById(id));
    }
  }
}

async function registerMerchant() {
  if (!validateCreateMerchant()) return;
  const submitbtn = document.getElementById("submitbtn");
  const params = new FormData(document.getElementById("addmerchantform"));

  submitbtn.innerHTML = `<span class="spinner-border spinner-border-sm" role="status"></span>&nbsp;&nbsp;Processing...`;
  submitbtn.disabled = true;
  const result = await httpJsonRequest("merchant/scripts/registermerchant.php", params);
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
            <p class="text-center">A mail has been sent to the merchant to verify his account</p>
          </div>
       <div class='d-flex justify-content-center'>
          <button class='btn btn-sm btn-success' onclick="openAddMerchants()">Create Another</button>
      </div>
      </div>
  </div>`;
  } else {
    toastr.error(result.message);
  }
}

async function openViewMerchant(id) {
  const param = new FormData();
  param.append("merchantid", id);
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("merchant/scripts/viewmerchant.php", param);

  document.addEventListener("click", (e) => {
    if (e.target.classList.contains("close-btn")) {
      e.preventDefault();
      removeMerchantDocument(e.target.id);
    }
    if (e.target.classList.contains("merchantdoc")) {
      e.target.addEventListener("change", (e) => {
        const reader = new FileReader();
        const selectedfile = e.target.files[0];
        const preview = e.target.previousElementSibling;

        reader.addEventListener("load", (e) => {
          preview.src = e.target.result;
        });
        reader.readAsDataURL(selectedfile);
      });
    }
  });

  const adddocument = document.getElementById("adddocument");
  const resetbtn = document.getElementById("resetbtn");
  const submitbtn = document.getElementById("submitbtn");
  const accountnumber = document.getElementById("accountnumber");
  const accountname = document.getElementById("accountname");
  const merchantimagethumnail = document.getElementById("merchantimagethumnail");
  const merchantimage = document.getElementById("merchantimage");
  const depositlimit = document.getElementById("depositlimit");
  const withdrawallimit = document.getElementById("withdrawallimit");

  merchantimage.addEventListener("change", (e) => {
    const reader = new FileReader();
    const selectedfile = e.target.files[0];

    reader.addEventListener("load", (e) => {
      merchantimagethumnail.src = e.target.result;
    });
    reader.readAsDataURL(selectedfile);
  });

  accountnumber.addEventListener("change", async (e) => {
    const param = new FormData();
    param.append("accountno", e.target.value);
    accountname.value = await httpRequest("scripts/verifyaccount.php", param);
  });

  depositlimit.addEventListener("change", (e) => {
    if (e.target.value.trim() !== "") e.target.value = parseFloat(e.target.value);
  });

  withdrawallimit.addEventListener("change", (e) => {
    if (e.target.value.trim() !== "") e.target.value = parseFloat(e.target.value);
  });

  adddocument.addEventListener("click", (e) => {
    e.preventDefault();
    addMerchantDocument();
  });
}

async function viewMerchantsTransactions() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("viewmerchanttransaction.php");
  const viewbtn = document.getElementById("viewbtn");
  const merchant = document.getElementById("accountnumber");
  const resultdiv = document.getElementById("resultdiv");

  viewbtn.addEventListener("click", async (e) => {
    e.preventDefault();
    if (merchant.options[merchant.selectedIndex].value == 0) {
      merchant.classList.add("border-danger");
      return;
    } else {
      merchant.classList.remove("border-danger");
    }
    document.getElementById("merchantloader").classList.remove("hide");
    resultdiv.innerHTML = await getMerchantTransactions();
    document.getElementById("merchantloader").classList.add("hide");
  });
}

async function getMerchantTransactions() {
  const merchant = document.getElementById("accountnumber");
  const start = document.getElementById("startdate");
  const end = document.getElementById("enddate");

  const param = new FormData();
  param.append("accountnumber", merchant.options[merchant.selectedIndex].value);
  param.append("accountname", merchant.options[merchant.selectedIndex].innerHTML);
  param.append("startdate", start.value);
  param.append("enddate", end.value);

  const result = await httpPost("merchant/scripts/merchanttransactionhistoryscript.php", param);
  return result;
}

async function viewMerchantsList(pageno) {
  const param = new FormData();
  param.append("pageno", pageno);
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("merchant/scripts/viewmerchants.php", param);
}

async function viewMerchantActivites() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("viewmerchantactivity.php");
  const listcontainer = document.querySelector(".activity-list");
  const viewbtn = document.getElementById("viewbtn");
  const merchant = document.getElementById("merchantid");

  viewbtn.addEventListener("click", async (e) => {
    e.preventDefault();
    if (merchant.options[merchant.selectedIndex].value == 0) {
      merchant.classList.add("border-danger");
      return;
    } else {
      merchant.classList.remove("border-danger");
    }
    document.getElementById("merchantloader").classList.remove("hide");
    listcontainer.innerHTML = await getActivityList();
    document.getElementById("merchantloader").classList.add("hide");
  });
}

async function getActivityList(limit = 5) {
  const merchant = document.getElementById("merchantid");
  const start = document.getElementById("startdate");
  const end = document.getElementById("enddate");

  const param = new FormData();
  param.append("limit", limit);
  param.append("merchantid", merchant.options[merchant.selectedIndex].value);
  param.append("startdate", start.value);
  param.append("enddate", end.value);

  const result = await httpJsonRequest("merchant/scripts/getmerchantactivities.php", param);

  let activities = "<div class='text-center'>Recent Activities</div>";

  if (result.status) {
    result.data.data.map((activity, i) => {
      activities += `<li class="activity mb-2" id='${i}'>
                  <div>
                    ${activity.description}
                  </div>
                  <div>Merchant: ${activity.merchantname}</div>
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
  listcontainer.innerHTML = await getActivityList(limit);
  window.scrollBy(0, listcontainer.offsetHeight / 1.5);
}

const addmerchant = document.getElementById("addmerchant");
if (addmerchant) addmerchant.addEventListener("click", openAddMerchants);

const viewmerchants = document.getElementById("viewmerchants");
if (viewmerchants) viewmerchants.addEventListener("click", () => viewMerchantsList(1));

const merchantstransactions = document.getElementById("merchantstransactions");
if (merchantstransactions) merchantstransactions.addEventListener("click", viewMerchantsTransactions);

const merchantactivity = document.getElementById("merchantactivity");
if (merchantactivity) merchantactivity.addEventListener("click", viewMerchantActivites);
