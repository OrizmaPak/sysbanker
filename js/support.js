const ticketbaseurl = "http://192.168.1.4:8080/ticketapp/api/ticket";
const deploymentid = "5fb64c503d402";
const ticketimageurl = "http://192.168.1.4:8080/ticketapp";

function validateNewTicket() {
  let errors = 0;
  const title = document.getElementById("title");
  const type = document.getElementById("type");
  const message = document.getElementById("message");

  title.value.trim() == "" ? (title.nextElementSibling.classList.remove("hide"), errors++) : title.nextElementSibling.classList.add("hide");
  type.value.trim() == "" ? (type.nextElementSibling.classList.remove("hide"), errors++) : type.nextElementSibling.classList.add("hide");
  message.value.trim() == "" ? (message.nextElementSibling.classList.remove("hide"), errors++) : message.nextElementSibling.classList.add("hide");

  return errors > 0 ? false : true;
}

async function openSupport() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("support.php");
  displayTickets();

  document.getElementById("ticket_search_text").addEventListener("input", (e) => {
    let searchterm = e.target.value;
    let tickets = document.querySelectorAll(".ticket-title");

    if (e.target.value.trim() == "") {
      tickets.forEach((ticket) => {
        ticket.parentElement.parentElement.parentElement.classList.remove("hide");
      });
    } else {
      tickets.forEach((ticket) => {
        if (ticket.innerText.toLowerCase().includes(searchterm.toLowerCase())) {
          ticket.parentElement.parentElement.parentElement.classList.remove("hide");
        } else {
          ticket.parentElement.parentElement.parentElement.classList.add("hide");
        }
      });
    }
  });

  document.getElementById("addmorefiles").addEventListener("click", (e) => {
    e.preventDefault();
    let rand = `fileinput${Math.floor(Math.random() * 100000000 + 10000)}`;
    document.getElementById("attachments").insertAdjacentHTML(
      "beforeend",
      `<div class="d-flex" id="${rand}">
        <input type="file" class="form-control" name="files[]" accept="image/*,.pdf"/>
        <i style="cursor: pointer;" class="fa fa-times text-danger m-1 p-1" onclick="removeFileInput('${rand}')"></i>
      </div>
      `
    );
  });

  document.getElementById("submitticket").addEventListener("click", (e) => {
    e.preventDefault();
    createNewTicket();
  });
}

function removeFileInput(id) {
  document.getElementById("attachments").removeChild(document.getElementById(id));
}

async function createNewTicket() {
  if (!validateNewTicket()) return;
  const submitbtn = document.getElementById("submitticket");
  const params = new FormData(document.getElementById("addticketform"));
  params.append("deploymentid", deploymentid);

  submitbtn.innerHTML = `Submitting ...`;
  submitbtn.disabled = true;

  try {
    const result = await httpJsonRequest(`${ticketbaseurl}/add`, params);

    if (result.status) {
      document.getElementById("addticketform").reset();
      $("#ticketmodal").modal("hide");
      toastr.success(result.message);
      displayTickets();
    } else {
      toastr.error(result.message);
    }
  } catch (error) {
    console.log(error);
  } finally {
    submitbtn.innerHTML = `Submit Ticket<i class="fa fa-paper-plane"></i>`;
    submitbtn.disabled = false;
  }
}

async function displayTickets() {
  let template = "";
  const senderemail = document.getElementById("senderemail");

  try {
  const result = await httpJsonRequest(`${ticketbaseurl}/?deploymentid=${deploymentid}&senderemail=${senderemail.value}`);
  if (result.status) {
    result.data.tickets.map((ticket) => {
      const files = JSON.parse(ticket.files);
      template += `<div>
              <div 
              class="d-flex w-100 m-0 p-1 justify-content-between list-group-item list-group-item-action align-items-start"
              style='cursor: pointer;'
              onclick="openTickChat('${ticket.id}', '${ticket.message}', '${ticket.createdat}', '${ticket.sender}', '${files}')"		
              >
                  <div class="ticket w-75">
                      <h6 class="ticket-title text-left">${ticket.title}</h6>
                      <small class="text-muted">Created at : ${moment(ticket.createdat, "YYYYMMDD hms").fromNow()}</small><br/>
                      <small class="text-muted">${moment(ticket.createdat).format('llll')}</small>
                  </div>
                  <a class="badge p-1 text-white badge-${
                    
                    
                    
                    ticket.ticketstatus == "pending" ? "warning" : ticket.ticketstatus == "closed" ? "danger" : ticket.ticketstatus == "completed" ? "primary" : "success"
                  
                  
                  
                  }">
                      ${ticket.ticketstatus}
                  </a>
              </div>	
          </div>	
      `;
    });
  } else {
    template += `<div 
    class="d-flex w-100 m-0 p-1 justify-content-between list-group-item list-group-item-action align-items-start"
    style='cursor: pointer;'"		
    >
        <div class="ticket w-75">
            <h6 class="ticket-title text-left p-2">Ticket List is Empty</h6>
        </div>
    </div>`;
  }
} catch ({message : error }) {
  template += `<div 
  class="d-flex w-100 m-0 p-1 justify-content-between list-group-item list-group-item-action align-items-start"
  style='cursor: pointer;'"		
  >
      <div class="ticket w-75">
          <h6 class="ticket-title text-left p-2">${error}</h6>
      </div>
  </div>`;
}
document.getElementById("ticket-list").innerHTML = template;
}

async function openTickChat(ticketid, message, date, sender, files) {
  toggleBorrowerList();
  const param = new FormData();
  param.append("ticketid", ticketid);

  document.getElementById("message-area").innerHTML = await httpPost("ticketchat.php", param);

  document.getElementById("selectedfile").addEventListener("click", e => {
    e.preventDefault();
    document.getElementById("hiddenfile").click();
  })

  document.getElementById("hiddenfile").addEventListener("change", e => {
    const sel = document.getElementById("selectedfile");
    sel.innerHTML = "";
    const files = e.target.files;
    if(files.length > 0) {
      for (let i = 0; i < files.length; i++) {
        sel.innerHTML += sel.innerHTML == "" ? ` ${files[i].name} ` : ` , ${files[i].name}`;
      }
    } else {
      sel.innerHTML = "";
    }
  })

  document.getElementById("sendmsg").addEventListener("click", e => {
    e.preventDefault();
    replyTicket(ticketid, message, date, sender, files);
  })

  let images = files.split(",");
  let imglinks = "";
  if(images.length> 0) {
    for (let i = 0; i < images.length; i++) {
      imglinks += `<a href="${ticketimageurl}${images[i]}" target="_blank"><small>Attachment ${i + 1}</small></a><br/>`;     
    }
  }
  let chattemplate = `<div style="opacity: 0.9; background-color: #d3c9ff; font-size: 13px;" class="shadow float-right mx-1 my-2 p-1 w-75 user rounded">
  <div class="text-muted text-right" style="font-size: 12px;">${sender}</div>
  <div>${imglinks}</div>
  ${message}
  <div style="font-size: 12px;" class="text-muted text-right">${moment(date, "YYYYMMDD hms").fromNow()}</div>
</div>`;

  try {
    const result = await httpJsonRequest(`${ticketbaseurl}/replys?ticketid=${ticketid}&deploymentid=${deploymentid}`);

    if(result.status) {
      result.data.map(msg => {
        let images = JSON.parse(msg.files);
        let imglinks = "";
        if(images.length> 0) {
          for (let i = 0; i < images.length; i++) {
            imglinks += `<a href="${ticketimageurl}${images[i]}" target="_blank"><small>Attachment ${i + 1}</small></a><br/>`;     
          }
        }
        chattemplate += `<div style="opacity: 0.9; background-color: ${msg.role == "admin" ? "#ffffff" : "#d3c9ff"}" class="shadow float-${
          
          msg.role == "admin" ? "left" : "right"
        
        } mx-1 my-2 p-1 w-75 user rounded"  style="font-size: 13px;">
              <div class="text-muted text-${msg.role == "admin" ? "left" : "right"}" style="font-size: 11px;">${msg.role == "admin" ? "Mira Technologies" : msg.sender}</div>
              <div>${imglinks}</div>
              ${msg.message}
              <div style="font-size: 11px;" class="text-muted text-${msg.role == "admin" ? "left" : "right"}">
                ${moment(msg.createdat).format("llll")}<br/>
                ${moment(msg.createdat, "YYYYMMDD hms").fromNow()}
              </div>
            </div>`;
      })
    }
  } catch({ message: error }) {
    console.error(error);
  }
  document.getElementById("chat-area").innerHTML = chattemplate;
  const chatheight = document.getElementById("chat-area").offsetHeight;
  document.getElementById("chat-area").scroll({top: chatheight * 100,left: 100,behavior: 'auto'})
}

async function replyTicket(ticketid, message, date, sender, files) {
  const params = new FormData(document.getElementById("ticketreplyform"));
  params.append("ticketid", document.getElementById("ticket_id").value);
  params.append("deploymentid", deploymentid);
  params.append("senderemail", document.getElementById("senderemail").value);
  params.append("sender", document.getElementById("sender").value);
  const sendbtn = document.getElementById("sendmsg");

  try {
    sendbtn.innerHTML = "Sending ...";
    sendbtn.disabled = true;
    const result = await httpJsonRequest(`${ticketbaseurl}/replyticket`, params);

    if(result.status) {
      openTickChat(ticketid, message, date, sender, files);
    } else {
      showResponse(result.message);
    }
    
  } catch({message: error}) {
    console.error(error);
  } finally {
    sendbtn.innerHTML = `Send&nbsp;<i class="fa fa-paper-plane"></i>`;
    sendbtn.disabled = false;
  }

}

const support = document.getElementById("support");
if (support) support.addEventListener("click", openSupport);
