function drawGraph(type, target, data, title) {
  const chart = new Chart(target, {
    type: type,
    data: data,
    options: {
      title: {
        display: true,
        text: title,
        position: "top",
        fontColor: "black",
        fontSize: 16,
      },
      layout: {
        padding: {
          left: 0,
          right: 0,
          top: 0,
          bottom: 0,
        },
      },
    },
  });
}

function renderDashboardChart(type, target, data, title, emptyMessage) {
  const hasData = data.datasets.some(dataset => Array.isArray(dataset.data) && dataset.data.some(value => {
    if (value === null || value === undefined || (typeof value === 'string' && value.trim() === '')) return false;
    return Number.isFinite(Number(value));
  }));
  if (hasData) {
    drawGraph(type, target, data, title);
    return;
  }
  const canvas = target.canvas;
  canvas.hidden = true;
  const state = document.createElement('div');
  state.className = 'chart-empty-state';
  state.setAttribute('role', 'status');
  state.innerHTML = '<h5 class="chart-empty-title"></h5><div class="chart-empty-art" aria-hidden="true"><span class="chart-empty-orbit"></span><span class="chart-empty-bar chart-empty-bar-one"></span><span class="chart-empty-bar chart-empty-bar-two"></span><span class="chart-empty-bar chart-empty-bar-three"></span><span class="chart-empty-coin">₦</span><span class="chart-empty-spark chart-empty-spark-one">✦</span><span class="chart-empty-spark chart-empty-spark-two">✦</span></div><strong>No data yet</strong><p></p>';
  state.querySelector('.chart-empty-title').textContent = title;
  state.querySelector('p').textContent = emptyMessage;
  canvas.parentElement.appendChild(state);
}

async function loadDashboard() {
  let initlabels = [];
  let initloanprincipal = [];
  let initloancount = [];

  const dashboardpage = await fetch("dashboard.php", { method: "POST", body: null });
  document.getElementById("sysmainpanel").innerHTML = await dashboardpage.text();

  const dashboardData = await httpJsonRequest("scripts/dashboardscript.php");

  for (principal in dashboardData.principalPerMonth) {
    initlabels.push(principal);
    initloanprincipal.push(dashboardData.principalPerMonth[principal]);
  }

  for (count in dashboardData.totalLoansPerMonth) {
    initloancount.push(dashboardData.totalLoansPerMonth[count]);
  }

  var ctx = document.getElementById("myChart").getContext("2d");
  var ctx2 = document.getElementById("myChart2").getContext("2d");

  document.getElementById("individual").innerHTML = dashboardData.individual;
  document.getElementById("corporate").innerHTML = dashboardData.corporate;
  document.getElementById("group").innerHTML = dashboardData.group;
  document.getElementById("personalcurrent").innerHTML = dashboardData.personnalCurrentAccount;
  document.getElementById("groupcurrent").innerHTML = dashboardData.groupCurrentAccount;
  document.getElementById("activeloans").innerHTML = dashboardData.activeLoans;
  document.getElementById("totalsavings").innerHTML = dashboardData.savingsAccount;
  document.getElementById("totalloans").innerHTML = dashboardData.allLoans;
  document.getElementById("totaldueloans").innerHTML = dashboardData.dueLoans;
  document.getElementById("fixedaccounts").innerHTML = dashboardData.fixedAccount;

  let labels = initlabels.reverse();
  let loanprincipal = initloanprincipal.reverse();
  let loancount = initloancount.reverse();

  const monthlyloancount = {
    labels: labels,
    datasets: [
      {
        label: "Loans released",
        backgroundColor: "#2262d5",
        data: loancount,
        fill: false,
      },
    ],
  };

  const monthlyprincipal = {
    labels: labels,
    datasets: [
      {
        label: "Principal released",
        backgroundColor: "#2262d5",
        data: loanprincipal,
        fill: false,
      },
    ],
  };

  renderDashboardChart("bar", ctx, monthlyloancount, "Total loans released monthly", "Loan activity will appear here when data is available.");
  renderDashboardChart("line", ctx2, monthlyprincipal, "Total principal released monthly", "Principal activity will appear here when data is available.");

  document.getElementById("individualbtn").addEventListener("click", async () => {
    await openBorrowersDetail();
    document.getElementById("savebutton").click();
  });

  document.getElementById("corporatebtn").addEventListener("click", async () => {
    await openCorperateBorrowers();
    document.getElementById("savebutton").click();
  });

  document.getElementById("groupbtn").addEventListener("click", async () => {
    await openBorrowerGroupsDetail();
    document.getElementById("savebutton").click();
  });

  document.getElementById("dueloanstab").addEventListener("click", () => openDueLoans(1));

  document.getElementById("loanstab").addEventListener("click", async () => {
    await openLoanReport();
    // document.getElementById("savebutton").click();
  });

  document.getElementById("savingsaccounttab").addEventListener("click", async () => {
    await openListSavings();
    document.getElementById("savebutton").click();
  });

  document.getElementById("fixedaccounttab").addEventListener("click", async () => {
    await openFixedReport();
    document.getElementById("savebutton").click();
  });

  document.getElementById("personalcurrenttab").addEventListener("click", async () => {
    await openListPersonalCurrent();
    document.getElementById("savebutton").click();
  });

  document.getElementById("groupcurrenttab").addEventListener("click", async () => {
    await openListGroupCurrent();
    document.getElementById("savebutton").click();
  });
}

async function loadDashboard2() {
      let initlabels = [];
  let initloanprincipal = [];
  let initloancount = [];
  
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("dashboard.php");
  
  const dashboardData = await httpJsonRequest("scripts/dashboardscript.php");

  for (principal in dashboardData.principalPerMonth) {
    initlabels.push(principal);
    initloanprincipal.push(dashboardData.principalPerMonth[principal]);
  }

  for (count in dashboardData.totalLoansPerMonth) {
    initloancount.push(dashboardData.totalLoansPerMonth[count]);
  }

  var ctx = document.getElementById("myChart").getContext("2d");
  var ctx2 = document.getElementById("myChart2").getContext("2d");

  document.getElementById("individual").innerHTML = dashboardData.individual;
  document.getElementById("corporate").innerHTML = dashboardData.corporate;
  document.getElementById("group").innerHTML = dashboardData.group;
  document.getElementById("personalcurrent").innerHTML = dashboardData.personnalCurrentAccount;
  document.getElementById("groupcurrent").innerHTML = dashboardData.groupCurrentAccount;
  document.getElementById("activeloans").innerHTML = dashboardData.activeLoans;
  document.getElementById("totalsavings").innerHTML = dashboardData.savingsAccount;
  document.getElementById("totalloans").innerHTML = dashboardData.allLoans;
  document.getElementById("totaldueloans").innerHTML = dashboardData.dueLoans;
  document.getElementById("fixedaccounts").innerHTML = dashboardData.fixedAccount;

  let labels = initlabels.reverse();
  let loanprincipal = initloanprincipal.reverse();
  let loancount = initloancount.reverse();

  const monthlyloancount = {
    labels: labels,
    datasets: [
      {
        label: "Loans released",
        backgroundColor: "#2262d5",
        data: loancount,
        fill: false,
      },
    ],
  };

  const monthlyprincipal = {
    labels: labels,
    datasets: [
      {
        label: "Principal released",
        backgroundColor: "#2262d5",
        data: loanprincipal,
        fill: false,
      },
    ],
  };

  renderDashboardChart("bar", ctx, monthlyloancount, "Total loans released monthly", "Loan activity will appear here when data is available.");
  renderDashboardChart("line", ctx2, monthlyprincipal, "Total principal released monthly", "Principal activity will appear here when data is available.");

  document.getElementById("individualbtn").addEventListener("click", async () => {
    await openBorrowersDetail();
    document.getElementById("savebutton").click();
  });

  document.getElementById("corporatebtn").addEventListener("click", async () => {
    await openCorperateBorrowers();
    document.getElementById("savebutton").click();
  });

  document.getElementById("groupbtn").addEventListener("click", async () => {
    await openBorrowerGroupsDetail();
    document.getElementById("savebutton").click();
  });

  document.getElementById("dueloanstab").addEventListener("click", () => openDueLoans(1));

  document.getElementById("loanstab").addEventListener("click", async () => {
    await openLoanReport();
    document.getElementById("savebutton").click();
  });

  document.getElementById("savingsaccounttab").addEventListener("click", async () => {
    await openListSavings();
    document.getElementById("savebutton").click();
  });

  document.getElementById("fixedaccounttab").addEventListener("click", async () => {
    await openFixedReport();
    document.getElementById("savebutton").click();
  });

  document.getElementById("personalcurrenttab").addEventListener("click", async () => {
    await openListPersonalCurrent();
    document.getElementById("savebutton").click();
  });

  document.getElementById("groupcurrenttab").addEventListener("click", async () => {
    await openListGroupCurrent();
    document.getElementById("savebutton").click();
  });
}

async function getNotifications() {
    const result = await httpJsonRequest("scripts/notifications.php");
    const notificationscount = result.customer.length + result.loan.length;
    const notificationbadge = document.getElementById("badge-indicator");
    const notificationscontainer = document.getElementById("notifications-container");
    let notificationlist = ""; let transactionlist = "";
    
    function showNotifications(msg) {
        return `<h6 class="dropdown-header text-center">Notifications</h6><ul class="list-group">${msg}</ul>`;
    }
    
    if(result.customer.length > 0) {
        for(let i = 0; i < result.customer.length; i++) {
            notificationlist += `<li class="list-group-item">
                <small><b>Transaction in need of Approval</b></small><br/>
                <small>Transaction type : ${result.customer[i].accounttag}</small><br/>
                <small>Location : ${result.customer[i].location}</small><br/>
                <small>Transaction Date : ${result.customer[i].transactiondate}</small><br/>
                <small class='text-wrap'>Reference : ${result.customer[i].reference.split("|")[0]}...</small><br/>
                <small>Debit : ${numberFormat(result.customer[i].debit)}</small><br/>
                <small>Credit : ${numberFormat(result.customer[i].credit)}</small><br/>
                <small>Description: ${result.customer[i].description}</small><br/>
                <small class='d-flex justify-content-center'>
                    <button class='btn btn-sm btn-primary m-1' onclick='openApproveTransactions()'>View</button>
                    <button class='btn btn-sm btn-success m-1 approvebtn' onclick="setApprovalResponseValues('${
                      result.customer[i].reference.split("|")[0]
                    }', 'approve', 'transaction')">Approve</button>
                    <button class='btn btn-sm btn-danger m-1 declinebtn' onclick="setApprovalResponseValues('${result.customer[i].reference.split("|")[0]}', 'decline', 'transaction')">Decline</button>
                </small></li>`;
        }
    }
    
    if(result.loan.length > 0) {
     
      // the loan description
      for(let i = 0; i < result.loan.length; i++) {
        // the loan transactions
        if (result.loan[i].transactions.length > 0) {
          for (let a = 0; a < result.loan[i].transactions.length; a++) {
            const transaction = result.loan[i].transactions[a];
            transactionlist += `
            <small>Description : ${transaction.description}</small><br/>
            <small>Amount : ${numberFormat(transaction.debit)}</small><br/>
            <hr class='my-0 py-0'>
            `;
          }
        }
        
        notificationlist += `
        <li class="list-group-item">
          <small><b>Loan Request in need of Approval</b></small><br/>
          <small>Amount : ${numberFormat(result.loan[i].amount)}</small><br/>
          <small>Loan type : ${result.loan[i].loantype}</small><br/>
          <small>Interest type : ${result.loan[i].interesttype}</small><br/>
          <small>Interest Rate : ${result.loan[i].interestrate}</small><br/>
          <small>Loan Currency : ${result.loan[i].lcurrency}</small><br/>
          <small>Loan Duration : ${result.loan[i].loanduration}</small><br/>
          <small>Repayment Frequency : ${result.loan[i].frequency}</small><br/>
          <small>Maturity Date : ${result.loan[i].maturitydate}</small><br/>
          <small>Reference : ${result.loan[i].reference}</small><br/>
          <small>Loan Officer : ${result.loan[i].loanofficer}</small><br/>
          <small>Location : ${result.loan[i].location}</small><br/>
          <small>Description: ${result.loan[i].description}</small><br/>
          <small><b>Loan Charges / Fees</b></small><br>${transactionlist}
          <small class='d-flex justify-content-center'>
            <button class='btn btn-sm btn-primary m-1' onclick='openApproveLoans()'>View</button>
            <button class='btn btn-sm btn-success m-1 approvebtn' onclick="setApprovalResponseValues('${result.loan[i].reference}', 'approve', 'loans')">Approve</button>
            <button class='btn btn-sm btn-danger m-1 declinebtn' onclick="setApprovalResponseValues('${result.loan[i].reference}', 'decline', 'loans')">Decline</button>
          </small>
        </li>`;
      }
    }
    
    if(notificationscount > 0) {
     notificationbadge.classList.remove("d-none");
     notificationbadge.innerHTML = notificationscount;
     notificationscontainer.innerHTML = showNotifications(notificationlist);
    } else {
     notificationbadge.classList.add("d-none");
     notificationbadge.innerHTML = "";
     notificationscontainer.innerHTML = `<p class='text-center'>You have no pending Notification</p>`;
    }
}

async function notificationApprovalResponse(reference, status, which) {
    const params = new FormData();
    params.append("reference", reference);
    params.append("status", status);
    
    let url = which == "transaction" ? "approvetransactionscript.php" : "approveloanscript.php";
    
    showLoader();
    const result = await httpJsonRequest(`scripts/${url}`, params);
    hideLoader();
    if(result.status) {
      getNotifications();
      showResponse(result.message);
    } else {
      showResponse(result.message);
    }
}

function setApprovalResponseValues(reference, status, which) {
  document.getElementById("itemreference").value = reference;
  document.getElementById("itemstatus").value = status;
  document.getElementById("which").value = which; 
  alertNotificationConfirm();
}

const dashboard = document.getElementById("dashboard");
if (dashboard) dashboard.addEventListener("click", e => {loadDashboard2()});

document.addEventListener("DOMContentLoaded", () => {
    if (dashboard) loadDashboard();
    getNotifications();
    
    const confirmbtn = document.getElementById("confirm-btn");
    const reference = document.getElementById("itemreference");
    const status = document.getElementById("itemstatus");
    const which = document.getElementById("which");
    
    confirmbtn.addEventListener("click", () => {
        notificationApprovalResponse(reference.value, status.value, which.value);
    })
    
});
