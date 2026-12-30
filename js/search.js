const searchbuttontop = document.querySelector("#searchbuttontop");
const searchresults = document.querySelector("#searchresults");
const sysmainpanel = document.getElementById("sysmainpanel");

function getSearchParams() {
  const params = new FormData(document.getElementById("searchform"));
  return params;
}

function validateSearchParams() {
  let errors = 0;
  const searchtext = document.getElementById("searchtext");
  const searchparam = document.getElementById("searchparam");
  searchtext.value.trim() === "" ? (searchtext.classList.add("border-danger"), errors++) : searchtext.classList.remove("border-danger");
  searchparam.value.trim() === "" ? (searchparam.classList.add("border-danger"), errors++) : searchparam.classList.remove("border-danger");
  return errors === 0 ? true : false;
}

async function makeSearch() {
  if (!validateSearchParams()) return;
  searching();
  const result = await httpJsonRequest("scripts/searchscript.php", getSearchParams());
  searchcomplete();
  handleResponse(result);
}

if (searchbuttontop) {
  searchbuttontop.addEventListener("click", (e) => {
    e.preventDefault();
    makeSearch();
  });
}

function searching() {
  searchbuttontop.disabled = true;
  searchbuttontop.innerHTML = `Searching...`;
}

function searchcomplete() {
  searchbuttontop.disabled = false;
  searchbuttontop.innerHTML = `<i class="fa fa-search"></i>&nbsp;Search`;
}

function handleResponse(result) {
  if (!result.status) {
    searchresults.innerHTML = `<p><i class="fa fa-ban"></i>&nbsp;${result.message}</p>`;
  } else {
    if (result.type === "Loans") {
      document.getElementById("sysmainpanel").innerHTML = loanResponseTemplate(result);
      searchresults.innerHTML = "";
      document.querySelector(".search-navbar").classList.remove("show-search");
    } else if (result.type === "Borrowers") {
      document.getElementById("sysmainpanel").innerHTML = borrowersResponseTemplate(result);
      searchresults.innerHTML = "";
      document.querySelector(".search-navbar").classList.remove("show-search");
    } else if (result.type === "Current") {
      document.getElementById("sysmainpanel").innerHTML = currentResponseTemplate(result);
      searchresults.innerHTML = "";
      document.querySelector(".search-navbar").classList.remove("show-search");
    } else if (result.type === "Savings") {
      document.getElementById("sysmainpanel").innerHTML = savingsResponseTemplate(result);
      searchresults.innerHTML = "";
      document.querySelector(".search-navbar").classList.remove("show-search");
    } else if (result.type === "Memorandum") {
      document.getElementById("sysmainpanel").innerHTML = memorandumResponseTemplate(result);
      searchresults.innerHTML = "";
      document.querySelector(".search-navbar").classList.remove("show-search");
    } else if (result.type === "Fixed") {
      document.getElementById("sysmainpanel").innerHTML = fixedResponseTemplate(result);
      searchresults.innerHTML = "";
      document.querySelector(".search-navbar").classList.remove("show-search");
    }
  }
}

function currentResponseTemplate(result) {
  let datarows = "";
  if (result.data.personal.length > 0) {
    for (let i = 0; i < result.data.personal.length; i++) {
      datarows += `
            <tr>
              <td>${result.data.personal[i].openingdate}</td>
              <td>${result.data.personal[i].accountnumber}</td>
              <td>${result.data.personal[i].lastname} ${result.data.personal[i].firstname}</td>
              <td>${result.data.personal[i].bvn}</td>
              <td>${result.data.personal[i].status}</td>
            </tr>`;
    }
  }

  if (result.data.group.length > 0) {
    for (let i = 0; i < result.data.group.length; i++) {
      datarows += `
            <tr>
              <td>${result.data.group[i].openingdate}</td>
              <td>${result.data.group[i].accountnumber}</td>
              <td>${result.data.group[i].registeredname}</td>
              <td>${result.data.group[i].bvn}</td>
              <td>${result.data.group[i].status}</td>
            </tr>`;
    }
  }
  //   <td>${result.data[i].firstname}</td>
  //   <td>${result.data[i].lastname}</td>
  //   <td><button onclick='loadView("${result.type}", "${result.data[i].accountnumber}")' class='btn btn-dark btn-sm'>Proceed</button></td>
  const template = `
    <div class="container"><h6 class="text-center">SEARCH RESULT</h6>
    <div class="table-responsive">
      <table class="table table-bordered table-sm">
        <thead class="">
          <tr>
            <th>Opening&nbsp;Date</th>
            <th>Account&nbsp;Number</th>
            <th>Account&nbsp;Name</th>
            <th>BVN</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
        ${datarows}
        </tbody>
      </table>
    </div></div>`;

  // <th>First&nbsp;Name</th>
  // <th>Last&nbsp;Name</th>
  // <th></th>
  return template;
}

function memorandumResponseTemplate(result) {
  let datarows = "";
  for (let i = 0; i < result.data.length; i++) {
    datarows += `
        <tr>
          <td>${result.data[i].loanaccountnumber}</td>
          <td>${result.data[i].loanaccountname}</td>
          <td>${result.data[i].transferdate}</td>
          <td>${numberFormat(result.data[i].balance)}</td>
          <td>${numberFormat(result.data[i].waiveramount)}</td>
          <td>${result.data[i].location}</td>
          <td>${result.data[i].status}</td>
          <td><button onclick='loadView("${result.type}", "${result.data[i].loanaccountnumber}")' class='btn btn-dark btn-sm'>Proceed</button></td>
        </tr>`;
  }
  const template = `
    <div class="container"><h6 class="text-center">SEARCH RESULT</h6>
    <div class="table-responsive">
      <table class="table table-bordered table-sm">
        <thead class="">
          <tr>
            <th>Account&nbsp;Number</th>
            <th>Account&nbsp;Name</th>
            <th>Transfer&nbsp;Date</th>
            <th>Balance</th>
            <th>Waiver&nbsp;Amount</th>
            <th>Location</th>
            <th>Status</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
        ${datarows}
        </tbody>
      </table>
    </div></div>`;

  return template;
}

function savingsResponseTemplate(result) {
  let datarows = "";
  for (let i = 0; i < result.data.length; i++) {
    datarows += `
        <tr>
          <td>${result.data[i].openingdate}</td>
          <td>${result.data[i].accountnumber}</td>
          <td>${result.data[i].accountname}</td>
          <td>${result.data[i].category}</td>
          <td>${result.data[i].mandate}</td>
          <td>${result.data[i].location}</td>
          <td>${result.data[i].status}</td>
          <td><button onclick='loadView("${result.type}", "${result.data[i].accountnumber}")' class='btn btn-dark btn-sm'>Proceed</button></td>
        </tr>`;
  }
  const template = `
    <div class="container"><h6 class="text-center">SEARCH RESULT</h6>
    <div class="table-responsive">
      <table class="table table-bordered table-sm">
        <thead class="">
          <tr>
            <th>Opening&nbsp;Date</th>
            <th>Account&nbsp;Number</th>
            <th>Account&nbsp;Name</th>
            <th>Category</th>
            <th>Mandate</th>
            <th>Location</th>
            <th>Status</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
        ${datarows}
        </tbody>
      </table>
    </div></div>`;

  return template;
}

function loanResponseTemplate(result) {
  let datarows = "";
  let count = 1;
  for (let i = 0; i < result.data.length; i++) {
    datarows += `
        <div class="list-group border shadow my-2">
        <div class="d-flex justify-content-between flex-wrap">
            <h4 class="text-left m-1">#${count++}</h4>
            <button onclick="loadView('Loans', '${result.data[i].accountnumber}')" class="btn btn-sm btn-primary m-1">Details</button>
        </div>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Account&nbsp;Number</h6>
              <small>${result.data[i].accountnumber}</small>
            </div>
          </a>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Account&nbsp;Name</h6>
              <small>${result.data[i].accountname}</small>
            </div>
          </a>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Opening&nbsp;Date</h6>
              <small>${result.data[i].openingdate}</small>
            </div>
          </a>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Location</h6>
              <small>${result.data[i].location}</small>
            </div>
          </a>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Amount</h6>
              <small>${numberFormat(result.data[i].amount)}</small>
            </div>
          </a>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Maturity&nbsp;Date</h6>
              <small>${result.data[i].maturitydate}</small>
            </div>
          </a>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">No.&nbsp;Of&nbsp;Participants</h6>
              <small>${result.data[i].participants}</small>
            </div>
          </a>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Loan&nbsp;Type</h6>
              <small>${result.data[i].loantype}</small>
            </div>
          </a>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Loan&nbsp;Duration</h6>
              <small>${result.data[i].loanduration}</small>
            </div>
          </a>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Installment&nbsp;Amount</h6>
              <small>${numberFormat(result.data[i].installmentamount)}</small>
            </div>
          </a>
          
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Repayment&nbsp;Frequency</h6>
              <small>${result.data[i].frequency}</small>
            </div>
          </a>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Currency</h6>
              <small>${result.data[i].lcurrency}</small>
            </div>
          </a>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Category</h6>
              <small>${result.data[i].category}</small>
            </div>
          </a>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Purpose</h6>
              <small>${result.data[i].purpose}</small>
            </div>
          </a>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Previous&nbsp;Branch</h6>
              <small>${result.data[i].previousbranch}</small>
            </div>
          </a>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Previous&nbsp;Account</h6>
              <small>${result.data[i].previousaccount}</small>
            </div>
          </a>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Interest&nbsp;Method</h6>
              <small>${result.data[i].interestmethod}</small>
            </div>
          </a>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Interest&nbsp;Type</h6>
              <small>${result.data[i].interesttype}</small>
            </div>
          </a>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Connect&nbsp;Customer&nbsp;Account</h6>
              <small>${result.data[i].connectcustomeraccount}</small>
            </div>
          </a>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Interest&nbsp;Rate</h6>
              <small>${result.data[i].interestrate}</small>
            </div>
          </a>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Authorisation</h6>
              <small>${result.data[i].authorisation}</small>
            </div>
          </a>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Description</h6>
              <small>${result.data[i].description}</small>
            </div>
          </a>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Deferred&nbsp;Date</h6>
              <small>${result.data[i].deferreddate}</small>
            </div>
          </a>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Loan&nbsp;Item</h6>
              <small>${result.data[i].item}</small>
            </div>
          </a>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Loan&nbsp;Officer</h6>
              <small>${result.data[i].loanofficer}</small>
            </div>
          </a>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Loan&nbsp;Status</h6>
              <small>${result.data[i].status}</small>
            </div>
          </a>
      </div>`;
  }
  const template = `
    <div class="container">
        <div class="container"><h3 class="text-center">SEARCH FOUND ${result.data.length} RESULTS</h3>
        ${datarows}
    </div>`;

  return template;
}

function borrowersResponseTemplate(result) {
  let datarows = `<div class="list-group border my-2">`;
  let count = 1;
  if (result.data.individuals.length > 0) {
    for (let i = 0; i < result.data.individuals.length; i++) {
      datarows += `
          <h4 class="text-left m-1">#${count++}</h4>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Title</h6>
              <small>${result.data.individuals[i].nametitle}</small>
            </div>
          </a>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Last&nbsp;Name</h6>
              <small>${result.data.individuals[i].lastname}</small>
            </div>
          </a>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">First&nbsp;Name</h6>
              <small>${result.data.individuals[i].firstname}</small>
            </div>
          </a>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Other&nbsp;Name(s)</h6>
              <small>${result.data.individuals[i].othernames}</small>
            </div>
          </a>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Gender</h6>
              <small>${result.data.individuals[i].gender}</small>
            </div>
          </a>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Marital&nbsp;Status</h6>
              <small>${result.data.individuals[i].maritalstatus}</small>
            </div>
          </a>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Birth&nbsp;Date</h6>
              <small>${result.data.individuals[i].birthdate}</small>
            </div>
          </a>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Nationality</h6>
              <small>${result.data.individuals[i].nationality}</small>
            </div>
          </a>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">ID&nbsp;Type</h6>
              <small>${result.data.individuals[i].idtype}</small>
            </div>
          </a>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">ID&nbsp;Number</h6>
              <small>${result.data.individuals[i].idnumber}</small>
            </div>
          </a>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Location</h6>
              <small>${result.data.individuals[i].location}</small>
            </div>
          </a>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Home&nbsp;Telephone</h6>
              <small>${result.data.individuals[i].htelephone}</small>
            </div>
          </a>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Work&nbsp;Telephone</h6>
              <small>${result.data.individuals[i].wtelephone}</small>
            </div>
          </a>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Mobile</h6>
              <small>${result.data.individuals[i].mtelephone}</small>
            </div>
          </a>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Email</h6>
              <small>${result.data.individuals[i].email}</small>
            </div>
          </a>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Occupation</h6>
              <small>${result.data.individuals[i].occupation}</small>
            </div>
          </a>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Employer</h6>
              <small>${result.data.individuals[i].employer}</small>
            </div>
          </a>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Employer&nbsp;Address</h6>
              <small>${result.data.individuals[i].employeraddress}</small>
            </div>
          </a>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Owner&nbsp;Tenant</h6>
              <small>${result.data.individuals[i].ownertenant}</small>
            </div>
          </a>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Residential&nbsp;Address</h6>
              <small>${result.data.individuals[i].residentialaddress}</small>
            </div>
          </a>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Postal&nbsp;Address</h6>
              <small>${result.data.individuals[i].postaladdress}</small>
            </div>
          </a>`;
    }
  }

  if (result.data.companies.length > 0) {
    for (let i = 0; i < result.data.companies.length; i++) {
      datarows += `
          <h4 class="text-left m-1">#${count++}</h4>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Business&nbsp;Name</h6>
              <small>${result.data.companies[i].businessname}</small>
            </div>
          </a>         
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Trading&nbsp;Name</h6>
              <small>${result.data.companies[i].tradingname}</small>
            </div>
          </a>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Registration&nbsp;Number</h6>
              <small>${result.data.companies[i].registrationnumber}</small>
            </div>
          </a>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Business&nbsp;Type</h6>
              <small>${result.data.companies[i].businesstype}</small>
            </div>
          </a>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Industry&nbsp;Sector</h6>
              <small>${result.data.companies[i].industrysector}</small>
            </div>
          </a>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Email</h6>
              <small>${result.data.companies[i].email}</small>
            </div>
          </a>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Telephone</h6>
              <small>${result.data.companies[i].telephone}</small>
            </div>
          </a>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Office&nbsp;Address</h6>
              <small>${result.data.companies[i].officeaddress}</small>
            </div>
          </a>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Postal&nbsp;Address</h6>
              <small>${result.data.companies[i].postaladdress}</small>
            </div>
          </a>`;
    }
  }

  if (result.data.group.length > 0) {
    for (let i = 0; i < result.data.group.length; i++) {
      datarows += `
          <h4 class="text-left m-1">#${count++}</h4>
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Group&nbsp;Name</h6>
              <small>${result.data.group[i].groupname}</small>
            </div>
          </a> 
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Collector&nbsp;Name</h6>
              <small>${result.data.group[i].collectorname}</small>
            </div>
          </a> 
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Purpose</h6>
              <small>${result.data.group[i].meetingschedule}</small>
            </div>
          </a> 
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Group&nbsp;Leader</h6>
              <small>${result.data.group[i].leader}</small>
            </div>
          </a>  
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Group&nbsp;Members</h6>
              <small>${result.data.group[i].members}</small>
            </div>
          </a>  
          <a  class="list-group-item list-group-item-action flex-column align-items-start">
            <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1">Description</h6>
              <small>${result.data.group[i].description}</small>
            </div>
          </a> `;
    }
  }

  datarows += `</div>`;
  const template = `
    <div class="container">
        <h3 class="text-center">SEARCH FOUND ${result.data.individuals.length + result.data.companies.length} RESULTS</h3>
        ${datarows}
    </div>`;

  return template;
}

function fixedResponseTemplate(result) {
  let datarows = "";
  for (let i = 0; i < result.data.length; i++) {
    datarows += `
        <tr>
          <td>${result.data[i].accountnumber}</td>
          <td>${result.data[i].accountname}</td>
          <td>${result.data[i].reference}</td>
          <td>${result.data[i].gender}</td>
          <td>${result.data[i].customeraccount}</td>
          <td>${result.data[i].openingdate}</td>
          <td>${result.data[i].maturitydate}</td>
          <td>${result.data[i].location}</td>
          <td>${result.data[i].status}</td>
          <td><button onclick='loadView("${result.type}", "${result.data[i].reference}")' class='btn btn-dark btn-sm'>Proceed</button></td>
        </tr>`;
  }
  const template = `
    <div class="container"><h6 class="text-center">SEARCH RESULT</h6>
    <div class="table-responsive">
      <table class="table table-bordered table-sm">
        <thead class="">
          <tr>
            <th>Account&nbsp;Number</th>
            <th>Account&nbsp;Name</th>
            <th>Reference</th>
            <th>Gender</th>
            <th>Customer&nbsp;Account</th>
            <th>Opening&nbsp;Date</th>
            <th>Maturity&nbsp;Date</th>
            <th>Location</th>
            <th>Status</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
        ${datarows}
        </tbody>
      </table>
    </div></div>`;

  return template;
}

function loadView(type, accountnumber) {
  const switchtype = type.split("|")[0];
  switch (switchtype) {
    case "Borrowers":
      loadBorrowers(accountnumber);
      break;
    case "Loans":
      loadLoans(accountnumber);
      break;
    case "Savings":
      loadSavings(accountnumber);
      break;
    case "Current":
      loadCurrent(accountnumber, type.split("|")[1]);
      break;
    case "Fixed":
      loadFixed(accountnumber);
      break;
    case "Memorandum":
      loadMomerandum(accountnumber);
      break;
    default:
      return;
  }
}

async function getResults(url, data) {
  var submaindiv = document.getElementById("resultdiv");
  submaindiv.innerHTML = await httpRequest(url, data);
  submaindiv.style.visibility = "visible";
  // document.getElementById("printbutton").style.visibility = "visible";
}

function getSearchResultParams(fieldname, accountnumber) {
  const data = new FormData();
  data.append(fieldname, accountnumber);
  data.append("location", "ALL");
  data.append("officer", "%");
  data.append("performancestatus", "ALL");
  data.append("loantype", "ALL");
  data.append("purpose", "ALL");
  data.append("purpose", "ALL");
  data.append("day", "01");
  data.append("month", "01");
  data.append("year", "1900");
  data.append("day1", new Date().getDay());
  data.append("month1", new Date().getMonth());
  data.append("year1", new Date().getFullYear());
}

async function loadBorrowers(accountnumber) {
  await openBorrowersDetail();
  setTimeout(() => {
    document.getElementById("accountnumber").value = accountnumber;
  }, 2000);
  setTimeout(() => {
    retrieveSavings();
  }, 3000);
  await getResults("scripts/viewborrowsscripts.php", getSearchResultParams("bvn", accountnumber));
}

async function loadLoans(accountnumber) {
  try {
    await openViewRepayment();
    setTimeout(() => {
      document.getElementById("accountnumber").value = accountnumber;
    }, 2000);
    setTimeout(() => {
      retrieveRepayment();
    }, 3000);
  } catch ({ message: error }) {
    showResponse(error);
  }
}

async function loadSavings(accountnumber) {
  try {
    await openSavings();
    setTimeout(() => {
      document.getElementById("accountnumber").value = accountnumber;
    }, 2000);
    setTimeout(() => {
      retrieveSavings();
    }, 3000);
  } catch ({ message: error }) {
    showResponse(error);
  }
}

async function loadCurrent(accountnumber, type) {
  if (type === "personal") {
    await openPersonalCurrent();
    setTimeout(() => {
      document.getElementById("accountnumber").value = accountnumber;
    }, 1000);
    setTimeout(() => {
      retrievePCurrent();
    }, 2000);
  } else {
    await openGroupCurrent();
    setTimeout(() => {
      document.getElementById("accountnumber").value = accountnumber;
    }, 1000);
    setTimeout(() => {
      retrieveGCurrent();
    }, 2000);
  }
}

async function loadFixed(accountnumber) {
  await openFixedAccount();
  setTimeout(() => {
    document.getElementById("reference").value = accountnumber;
  }, 2000);
  setTimeout(() => {
    retrieveFixedAccount();
  }, 2000);
}

async function loadMomerandum(accountnumber) {
  await openMemorandum();
  setTimeout(() => {
    document.getElementById("loanaccountnumber").value = accountnumber;
  }, 2000);
  setTimeout(() => {
    retrieveMemorandum();
  }, 2000);
}
