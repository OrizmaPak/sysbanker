let scrollpos = 480;
const regex = {
  number: /^[0-9]+$/,
  string: /[a-zA-Z0-9]{2,}/,
};

async function loadContent(url, data = null) {
  showLoader();
  const res = await fetch(url, { method: "POST", headers: new Headers(), body: data });
  const result = await res.text();
  hideLoader();
  return result;
}

function validateGetCollateral() {
  const accountno = document.getElementById("accountno");
  const errordiv = document.getElementById("errordiv");
  if (!regex.number.test(accountno.value)) {
    accountno.classList.add("border-danger");
    accountno.focus();
    toastr.error("Please enter a valid account number");
    return false;
  } else {
    accountno.classList.remove("border-danger");
    return true;
  }
}

function validateAddCollateral() {
  const accountno = document.getElementById("accountno");
  const accountname = document.getElementById("accountname");
  const documenttitle = document.querySelectorAll(".documenttitle");
  const haccountname = document.getElementById("haccountname");
  const collateraldocs = document.querySelectorAll(".collateraldoc");
  let errors = 0;
  let mssg = "";
  let docType = ["gif", "png", "jpg", "jpeg", "bmp", "pdf", "doc", "docx"];

  !regex.number.test(accountno.value) ? (accountno.classList.add("border-danger"), errors++, (mssg += "Please enter a valid account number<br/>")) : accountno.classList.remove("border-danger");

  !regex.string.test(accountname.value) ? (accountname.classList.add("border-danger"), errors++, (mssg += "Account Name is empty<br/>")) : accountname.classList.remove("border-danger");

  //accountname.value.includes("Does Not Exist") ? (accountname.classList.add("border-danger"), errors++, (mssg += "Account Number does not exist<br/>")) : accountname.classList.remove("border-danger");

  haccountname.value.includes("Does Not Exist") ? (errors++, (mssg += "Account Number does not exist<br/>")) : null;

  collateraldocs[0].value.trim().length < 1
    ? (errors++, collateraldocs[0].classList.add("border-danger"), (mssg += "You need to add atleast one(1) scanned document<br/>"))
    : collateraldocs[0].classList.remove("border-danger");

  if (collateraldocs[0].value.trim().length > 1) {
    docType.includes(collateraldocs[0].value.substring(collateraldocs[0].value.lastIndexOf(".") + 1).toLowerCase())
      ? collateraldocs[0].classList.remove("border-danger")
      : (errors++, collateraldocs[0].classList.add("border-danger"), (mssg += `Document format must be jpg,png,gif,gif,pdf,doc,docx or bmp check document no. 1<br/>`));

    !regex.string.test(documenttitle[0].value)
      ? (documenttitle[0].classList.add("border-danger"), errors++, (mssg += "The no. 1 document title is not valid<br/>"))
      : documenttitle[0].classList.remove("border-danger");
  }

  for (let i = 1; i < collateraldocs.length; i++) {
    if (collateraldocs[i].value.trim().length > 1) {
      let filetype = collateraldocs[i].value.substring(collateraldocs[i].value.lastIndexOf(".") + 1).toLowerCase();
      docType.includes(filetype)
        ? collateraldocs[i].classList.remove("border-danger")
        : (errors++, collateraldocs[i].classList.add("border-danger"), (mssg += `Document format must be jpg,png,gif,gif or bmp check document no. ${i + 1}<br/>`));

      !regex.string.test(documenttitle[i].value)
        ? (errors++, documenttitle[i].classList.add("border-danger"), (mssg += `The no. ${i + 1} document title is not valid<br/>`))
        : documenttitle[i].classList.remove("border-danger");
    }
  }

  if (errors > 0) {
    toastr.error(mssg);
    return false;
  } else {
    return true;
  }
}

function getCollateralAccountParam() {
  const params = new FormData();
  params.append("accountno", document.getElementById("accountno").value);
  return params;
}

function getAddCollateralParams() {
  const params = new FormData(document.getElementById("collateralform"));
  return params;
}

async function getCollateral() {
  if (!validateGetCollateral()) return;
  document.getElementById("resultdiv").innerHTML = await loadContent("scripts/viewcollateralscript.php", getCollateralAccountParam());
}

function addDocument() {
  const collateraldoc = document.querySelectorAll(".collateraldoc");
  let id = `file${Math.ceil(Math.random() * 20000000000000)}`;

  if (collateraldoc.length > 4) {
    toastr.warning("Maximum file limit reached !!!<br/> You are allowed to add a maximum of five (5) documents");
    return;
  }
  $template = `<div class="d-flex flex-column collateral-doc-container" id='${id}'>
                <embed width="100%" height="350px" class="docpreview" alt=""/>
                <input type="file" class="collateraldoc" name="collateraldoc[]" id='upload' data-id='${id}'>
                <div class="input-group">
                  <span class="input-group-text">Document title</span>
                  <input type="text" class="documenttitle form-control" name="documenttitle[]" placeholder="Enter Document title">
                </div>
                <button id='${id}' class='close-btn btn btn-sm btn-secondary'>Remove</button>
              </div>`;
  document.getElementById("files-container").insertAdjacentHTML("beforeend", $template);
  document.getElementById("files-container").scrollTo(0, scrollpos);
  scrollpos += scrollpos;
}

function resetCollateral() {
  document.getElementById("collateralform").reset();
  const images = document.querySelectorAll(".docpreview");
  for (let i = 0; i < images.length; i++) {
    images[i].src = "";
    if (images.length > 1) {
      document.getElementById("files-container").removeChild(document.querySelector(".collateral-doc-container"));
    }
  }
}

function removeFile(id) {
  const collateraldoc = document.querySelectorAll(".collateraldoc");
  for (let i = 0; i < collateraldoc.length; i++) {
    if (collateraldoc[i].getAttribute("data-id") === id) {
      document.getElementById("files-container").removeChild(document.getElementById(id));
    }
  }
}

async function verifyAccount() {
  if (!validateGetCollateral()) return;
  const accountname = await loadContent("scripts/verifyaccount.php", getCollateralAccountParam());
  document.getElementById("accountname").value = accountname;
  document.getElementById("haccountname").value = accountname;
}

async function saveCollateral() {
  if (!validateAddCollateral()) return;
  const result = await loadContent("scripts/collateralscript.php", getAddCollateralParams());
  if (result === "Successful") {
    toastr.success("Collateral saved successfully");
    resetCollateral();
  } else {
    toastr.error(result);
  }
}

async function openAddCollateral() {
  document.getElementById("sysmainpanel").innerHTML = await loadContent("collateral.php");
  const adddocuments = document.querySelector(".adddocuments");
  const resetbtn = document.querySelector("#resetbtn");
  const retrievebtn = document.querySelector("#retrievebtn");
  const savebtn = document.querySelector("#savebtn");
  const accountno = document.getElementById("accountno");

  savebtn.addEventListener("click", (e) => {
    e.preventDefault();
    saveCollateral();
  });

  accountno.addEventListener("change", (e) => {
    e.preventDefault();
    verifyAccount();
  });

  resetbtn.addEventListener("click", (e) => {
    e.preventDefault();
    resetCollateral();
  });

  adddocuments.addEventListener("click", (e) => {
    e.preventDefault();
    addDocument();
  });

  document.addEventListener("click", (e) => {
    if (e.target.classList.contains("close-btn")) {
      e.preventDefault();
      removeFile(e.target.id);
    }
    if (e.target.classList.contains("collateraldoc")) {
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
}

async function openViewCollateral() {
  document.getElementById("sysmainpanel").innerHTML = await loadContent("viewcollateral.php");
  document.getElementById("retrievebtn").addEventListener("click", getCollateral);
}

const addcollateral = document.getElementById("addcollateral");
if (addcollateral) addcollateral.addEventListener("click", openAddCollateral);

const viewcollateral = document.getElementById("viewcollateral");
if (viewcollateral) viewcollateral.addEventListener("click", openViewCollateral);
