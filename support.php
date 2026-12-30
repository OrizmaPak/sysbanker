<?php
session_start();
include 'scripts/FunctionsPage.php';
if (!isset($_SESSION["username"])) {
  exit('<div class="d-flex justify-content-center" style="margin-top: 100px;">
  <div class="w-75">
    <div class="shadow p-2" style="background-color: #fb5656;">
      <h6 class="text-center text-white"><i class="fa fa-exclamation-circle"></i> SESSION EXPIRED</h6>
      <p class="text-center text-white">please Reload and Login or click <a class="text-white" href="login.php">here&nbsp;<i class="fa fa-sign-in text-white"></i></a></p>
    </div>
  </div>
</div>');
}
$username = $_SESSION["username"];
$sender = $_SESSION["lastname"] . " " . $_SESSION["firstname"];
echo '
<div id="view-container" class="row bg-light">
<div class="modal fade" id="ticketmodal" tabindex="-1" role="dialog" aria-labelledby="modelTitleId" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered" role="document">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title">NEW TICKET FORM</h5>
                    <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                        <span aria-hidden="true">&times;</span>
                    </button>
            </div>
            <div class="modal-body">
            <form id="addticketform">
            <input type="hidden" name="sender" id="sender" value="' . $sender . '">
            <input type="hidden" name="senderemail" id="senderemail" value="' . $username .
  '">
            <div class="form-group">
              <label for="title">Ticket Title</label>
              <input type="text" name="title" id="title" class="form-control" placeholder="ticket title">
              <small class="text-danger hide">Ticket title is required</small>
            </div>
            <div class="form-group">
              <label for="type">Ticket Type</label>
              <select type="text" name="type" id="type" class="custom-select">
                <option value="">--SELECT TICKET TYPE--</option>
                <option value="complaint">COMPLAINT</option>
                <option value="enquiry">ENQUIRY</option>
                <option value="request">REQUEST</option>
              </select>
              <small class="text-danger hide">Ticket type is required</small>
            </div>
            <div class="form-group">
              <label for="message">Message</label>
              <textarea type="text" name="message" id="message" class="form-control" placeholder="message .."></textarea>
              <small class="text-danger hide">Ticket message is required</small>
            </div>
            <div class="form-group" id="attachments">
              <label for="file">
                  Attachments&nbsp;<i class="fa fa-paperclip"></i>&nbsp;
                  <small class="text-muted">(screenshots, snippets, ... etc)</small>
            </label>
            <div class="d-flex">
            <input type="file" class="form-control" name="files[]" accept="image/*,.pdf"/>
                <button class="btn btn-sm btn-outline-dark" id="addmorefiles">Attach&nbsp;more</button>
            </div>
            </div>
        </form>               
                <button class="btn btn-sm w-100 btn-primary" id="submitticket">Submit Ticket<i class="fa fa-paper-plane"></i></button>
            </div>
        </div>
    </div>
</div>
<div id="borrower-list" class="col-md-4 border border-right border-light p-0 bg-light" style="margin-top: 50px;height: calc(100vh - 135px); overflow-y: auto; position:relative;">
<div class="d-flex borrower-search-container bg-info p-2" style="position: fixed; top: 55px; width: 100%;">

<button class="d-block d-md-none btn btn-transparent mx-1" onclick="toggleBorrowerList()"><i class="fa fa-bars text-white" style="font-size: 1.2rem;"></i></button>
  <input type="text" class="form-control" id="ticket_search_text" placeholder="search a ticket by subject ..." style="width: 100%;">
  </div>
  <div id="borrowerlist" class="list-group bg-light">
    <div class="d-flex justify-content-between my-1">
      <h6>TICKETS</h6>
      <button class="btn btn-sm btn-outline-success" data-toggle="modal" data-target="#ticketmodal">
        <i class="fa fa-plus-circle"></i>&nbsp;New&nbsp;Ticket
      </button>
    </div>
      <div id="ticket-list">
      <div class="p-2 spinner-grow spinner-grow-sm text-primary" role="status">
      </div>
      <span>Loading Tickets...</span>
      </div>
  </div>			
</div>
<div id="message-area" class="col-12 col-md-8" style="margin-top: 50px; height: calc(100vh - 135px);">
  <div class="h-100 d-flex flex-column justify-content-center align-items-center">
  <h6 class="text-left">Use the new ticket button to create a ticket</h6>
  <h6 class="text-left">Click on a ticket to view the ticket message history</h6>
      <img src="images/assets/messages.svg" class="img-fluid w-50">
  </div>
<div>
</div>';