<?php
session_start();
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

echo
'<div class="h-100 w-100 bg-light py-1 py-2" style="background:url(images/assets/landscape.png); background-size: cover;">
    <input type="hidden" id="ticket_id" value="' . $_POST["ticketid"] . '" />
    <div class="h-75" id="chat-area" style="overflow-y: auto;"></div>
    <div class="h-25 bg-light">
      <form id="ticketreplyform" style="position: relative;">
        <textarea class="form-control h-100 px-2 pt-5" name="message" id="message" rows="3"></textarea>
        <i class="fa fa-paperclip py-2 bg-light" style="position: absolute; top: 5px; left:10px; cursor: pointer;" id="selectedfile"></i>
        <input class="d-none" type="file" id="hiddenfile"  name="files[]" accept="image/*,.pdf" multiple>
        <button style="position: absolute; bottom: 2px; right:2px;" class="btn btn-sm btn-primary" id="sendmsg">Send&nbsp;<i class="fa fa-paper-plane"></i></button>
      </form>
    </div>
</div>';
