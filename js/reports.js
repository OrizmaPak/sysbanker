function validateCBNReport() {
  let error = 0;
  const reporttype = document.getElementById("reporttype");

  if (reporttype.value.trim() === "") {
    reporttype.classList.add("border-danger");
    error++;
  } else {
    reporttype.classList.remove("border-danger");
  }

  return error > 0 ? false : true;
}

async function cbnRequest(url, params) {
  const res = await fetch(url, { method: "POST", header: new Headers(), body: params });
  const result = await res.text();
  return result;
}

async function openCBNReport() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("cbnreport.php");
  const generatebtn = document.getElementById("generatebtn");
  // const exportbtn = document.getElementById("exportbtn");
  // const printbtn = document.getElementById("printbtn");
  const reporttype = document.getElementById("reporttype");

  // printbtn.addEventListener("click", (e) => {
  //   e.preventDefault();
  //   printResult();
  // });

  // exportbtn.addEventListener("click", (e) => {
  //   e.preventDefault();
  //   exportCBNReport();
  // });

  generatebtn.addEventListener("click", (e) => {
    e.preventDefault();
    viewCBNReport(reporttype.options[reporttype.selectedIndex].value);
  });
}

async function exportCBNReport(type) {
  if (!validateCBNReport()) return;

  // const exportbtn = document.getElementById("exportbtn");
  const month = document.getElementById("month");
  const year = document.getElementById("year");
  const reporttype = document.getElementById("reporttype");
  const location = document.getElementById("location");
  const resultdiv = document.getElementById("resultdiv");
  let url = "";

  if (resultdiv.innerHTML.trim() == "") {
    toastr.error("Please generate the data before attempting to export");
    return;
  }

  if (resultdiv.childNodes[0].innerHTML == "No Records Found") {
    toastr.error("No available data to export");
    return;
  }

  // exportbtn.innerHTML = `<span class="spinner-border spinner-border-sm" role="status"></span>&nbsp;&nbsp;Exporting...`;
  // exportbtn.disabled = true;

  exportExcel("#resulttable", `${reporttype.value}_${location.value}_${month.value}_${year.value}`);

  // exportbtn.innerHTML = `Export&nbsp;<i class='fa fa-share' ></i>`;
  // exportbtn.disabled = false;
}

async function viewCBNReport() {
  if (!validateCBNReport()) return;
  const month = document.getElementById("month");
  const year = document.getElementById("year");
  const reporttype = document.getElementById("reporttype");
  const location = document.getElementById("location");
  let url = "";

  if (reporttype.options[reporttype.selectedIndex].value === "GUARANTORS") url = "guarantorsreport.php";
  if (reporttype.options[reporttype.selectedIndex].value === "CREDIT INFORMATION") url = "creditinformationreport.php";
  if (reporttype.options[reporttype.selectedIndex].value === "PRINCIPAL OFFICERS") url = "principalofficersreport.php";
  if (reporttype.options[reporttype.selectedIndex].value === "CORPORATE BORROWERS") url = "corporateborrowersreport.php";
  if (reporttype.options[reporttype.selectedIndex].value === "INDIVIDUAL BORROWERS") url = "individualborrowersreport.php";

  const params = new FormData();
  params.append("month", month.options[month.selectedIndex].value);
  params.append("year", year.options[year.selectedIndex].value);
  params.append("reporttype", reporttype.options[reporttype.selectedIndex].value);
  params.append("location", location.options[location.selectedIndex].value);

  document.querySelector("#generatebtn").innerHTML = "Generating ...&nbsp;<i class='fa fa-cog fa-spin'></i>";
  document.querySelector("#generatebtn").disabled = true;

  document.getElementById("resultdiv").innerHTML = await cbnRequest(`scripts/cbn/${url}`, params);

  document.querySelector("#generatebtn").innerHTML = "Generate&nbsp;<i class='fa fa-cog'></i>";
  document.querySelector("#generatebtn").disabled = false;
}

var cbnreport = document.getElementById("cbnreport");
if (cbnreport) cbnreport.addEventListener("click", openCBNReport, false);
