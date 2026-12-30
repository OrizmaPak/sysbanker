async function openBudget() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("budget.php");
  const budgetlist = document.getElementById("budget-list");
  budgetlist.innerHTML = await getBudgets();

  const submitbtn = document.getElementById("submitbtn");
  const resetbtn = document.getElementById("resetbtn");
  const budgetconfirmbtn = document.getElementById("budgetconfirmbtn");

  resetbtn.addEventListener("click", (e) => {
    e.preventDefault();
    document.getElementById("budgetform").reset();
  });

  submitbtn.addEventListener("click", (e) => {
    e.preventDefault();
    saveBudget();
  });

  budgetconfirmbtn.addEventListener("click", (e) => {
    deleteBudget();
  });
}

async function getBudgets() {
  const result = await httpJsonRequest("scripts/getbudgets.php");

  let template = "";
  if (result.status) {
    for (let i = 0; i < result.data.length; i++) {
      template += `
          <div class="col-lg-4 col-md-6">
            <div class="shadow-sm card p-2 my-2 budget-card">
              <div class="d-flex justify-content-end">
                <i class="fa fa-pencil m-1 editbtn" style="cursor: pointer;" onclick="openEditBudget('${result.data[i].id}')"></i>
                <i class="fa fa-trash-o text-danger m-1 deletebtn" style="cursor: pointer;" onclick="setDeleteParam('${result.data[i].id}')"></i>
              </div>
              <h6 class="text-center font-weight-bold">${result.data[i].title}</h6>
              <h6 class="text-left"><i class="fa fa-money"></i>&nbsp;Amount : ${
                result.data[i].budgettotal == null ? numberFormat(0) : numberFormat(result.data[i].budgettotal)
              }</h6>
              <span id="budget-period"><i class="fa fa-calendar"></i>&nbsp;Period: ${moment(result.data[i].startdate).format("ll")} to ${moment(
        result.data[i].enddate
      ).format("ll")}</span>
        <div class="d-flex justify-content-between">
        <small>Added ${moment(result.data[i].created_at, "YYYYMMDD hms").fromNow()}</small>
                <button class="float-right btn btn-sm btn-primary detailbtn" onclick="openBudgetDetails('${result.data[i].id}')">Details</button>
              </div>
            </div>
        </div>`;
    }
  } else {
    template += `<div class='col-12 mt-5 text-center'>Budget List is Empty. Click on New Budget to get started</div>`;
  }

  return template;
}

function validateBudgetForm() {
  let errors = 0;
  const title = document.getElementById("title");
  const startdate = document.getElementById("startdate");
  const enddate = document.getElementById("enddate");

  title.value.trim() === ""
    ? (title.nextElementSibling.classList.remove("hide"), errors++, title.classList.add("border-danger"))
    : (title.nextElementSibling.classList.add("hide"), title.classList.remove("border-danger"));

  startdate.value.trim() === ""
    ? (startdate.nextElementSibling.classList.remove("hide"), errors++, startdate.classList.add("border-danger"))
    : (startdate.nextElementSibling.classList.add("hide"), startdate.classList.remove("border-danger"));

  enddate.value.trim() === ""
    ? (enddate.nextElementSibling.classList.remove("hide"), errors++, enddate.classList.add("border-danger"))
    : (enddate.nextElementSibling.classList.add("hide"), enddate.classList.remove("border-danger"));

  if (errors > 0) {
    return false;
  } else {
    return true;
  }
}

async function saveBudget() {
  if (!validateBudgetForm()) return;
  const submitbtn = document.getElementById("submitbtn");
  const budgetlist = document.getElementById("budget-list");
  const param = new FormData(document.getElementById("budgetform"));

  submitbtn.innerHTML = `Submitting...`;
  submitbtn.disabled = true;
  const result = await httpJsonRequest("scripts/createbudget.php", param);
  submitbtn.innerHTML = `Submit`;
  submitbtn.disabled = false;

  if (result.status) {
    toastr.success(result.message);
    document.getElementById("budgetform").reset();
    budgetlist.innerHTML = await getBudgets();
  } else {
    toastr.error(result.message);
  }
}

function setDeleteParam(id) {
  document.getElementById("budgetid").value = id;
  document.getElementById("budgetconfirm").classList.remove("hide");
}

async function deleteBudget() {
  const budgetlist = document.getElementById("budget-list");
  const param = new FormData();
  param.append("budgetid", document.getElementById("budgetid").value);
  const result = await httpJsonRequest("scripts/deletebudget.php", param);
  if (result.status) {
    toastr.success(result.message);
    budgetlist.innerHTML = await getBudgets();
  } else {
    toastr.error(result.message);
  }
}

async function openEditBudget(id) {
  const param = new FormData();
  param.append("budgetid", id);

  document.getElementById("sysmainpanel").innerHTML = await httpRequest("budgetedit.php", param);
  const backbtn = document.getElementById("backbtn");
  const submitbtn = document.getElementById("submitbtn");
  const updatebudgetconfirmbtn = document.getElementById("updatebudgetconfirmbtn");

  backbtn.addEventListener("click", (e) => {
    e.preventDefault();
    openBudget();
  });

  submitbtn.addEventListener("click", (e) => {
    e.preventDefault();
    document.getElementById("updatebudgetconfirm").classList.remove("hide");
  });

  updatebudgetconfirmbtn.addEventListener("click", (e) => {
    e.preventDefault();
    editBudget();
  });
}

async function editBudget() {
  const submitbtn = document.getElementById("submitbtn");
  const param = new FormData(document.getElementById("updatebudgetform"));

  submitbtn.innerHTML = `Processing...`;
  submitbtn.disabled = true;
  const result = await httpJsonRequest("scripts/updatebudget.php", param);
  submitbtn.innerHTML = `Update`;
  submitbtn.disabled = false;

  if (result.status) {
    toastr.success(result.message);
  } else {
    toastr.error(result.message);
  }
}

async function openBudgetDetails(budgetid) {
  const param = new FormData();
  param.append("budgetid", budgetid);

  document.getElementById("sysmainpanel").innerHTML = await httpRequest("budgetdetails.php", param);
  await getBudgetDetails();
  const backbtn = document.getElementById("backbtn");
  const submitbtn = document.getElementById("submitbtn");
  const budgetdetailconfirmbtn = document.getElementById("budgetdetailconfirmbtn");
  const amount = document.getElementById("amount");

  amount.addEventListener("change", (e) => {
    if (e.target.value.trim() !== "") {
      e.target.value = parseFloat(e.target.value);
    }
  });

  backbtn.addEventListener("click", openBudget);

  submitbtn.addEventListener("click", (e) => {
    e.preventDefault();
    saveBudgetDetails();
  });

  budgetdetailconfirmbtn.addEventListener("click", deleteBudgetDetail);
}

function validateBudgetDetailForm() {
  let errors = 0;
  const title = document.getElementById("title");
  const amount = document.getElementById("amount");
  const description = document.getElementById("description");

  title.value.trim() === ""
    ? (title.nextElementSibling.classList.remove("hide"), errors++, title.classList.add("border-danger"))
    : (title.nextElementSibling.classList.add("hide"), title.classList.remove("border-danger"));

  amount.value.trim() === "" || !/[0-9.+.]/.test(amount.value)
    ? (amount.nextElementSibling.classList.remove("hide"), errors++, amount.classList.add("border-danger"))
    : (amount.nextElementSibling.classList.add("hide"), amount.classList.remove("border-danger"));

  description.value.trim() === ""
    ? (description.nextElementSibling.classList.remove("hide"), errors++, description.classList.add("border-danger"))
    : (description.nextElementSibling.classList.add("hide"), description.classList.remove("border-danger"));

  if (errors > 0) {
    return false;
  } else {
    return true;
  }
}

async function saveBudgetDetails() {
  if (!validateBudgetDetailForm()) return;
  const submitbtn = document.getElementById("submitbtn");
  const param = new FormData(document.getElementById("budgetdetailform"));

  submitbtn.innerHTML = `Submitting...`;
  submitbtn.disabled = true;
  const result = await httpJsonRequest("scripts/createbudgetdetails.php", param);
  submitbtn.innerHTML = `Submit`;
  submitbtn.disabled = false;

  if (result.status) {
    toastr.success(result.message);
    document.getElementById("budgetdetailform").reset();
    getBudgetDetails();
  } else {
    toastr.error(result.message);
  }
}

async function getBudgetDetails() {
  const param = new FormData();
  param.append("budgetid", document.getElementById("budgetid").value);
  document.getElementById("budgetdetails").innerHTML = await httpRequest("scripts/budgetdetailscript.php", param);
}

function setDeleteDetailParam(id) {
  document.getElementById("itemid").value = id;
  document.getElementById("budgetdetailconfirm").classList.remove("hide");
}

async function deleteBudgetDetail() {
  const param = new FormData();
  param.append("budgetid", document.getElementById("itemid").value);

  const result = await httpJsonRequest("scripts/deletebudgetdetail.php", param);

  if (result.status) {
    toastr.success(result.message);
    getBudgetDetails();
  } else {
    toastr.error(result.message);
  }
}

const budget = document.getElementById("budget");
if (budget) budget.addEventListener("click", openBudget);
