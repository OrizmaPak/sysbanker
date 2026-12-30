const token = document.getElementById("token");
const success = document.getElementById("success");
const failure = document.getElementById("failure");
const verifybtn = document.getElementById("verifybtn");

async function verifyToken() {
  success.innerHTML = "";
  failure.innerHTML = "";

  if (token.value.trim() == "") {
    token.nextElementSibling.classList.remove("hide");
    return;
  }
  token.nextElementSibling.classList.add("hide");

  const params = new FormData();
  params.append("token", token.value);

  verifybtn.innerHTML = `verifying...&nbsp;&nbsp;<i class="fa fa-refresh fa-spin"></i>`;
  verifybtn.disabled = true;
  const res = await fetch("scripts/verifytoken.php", { headers: new Headers(), method: "POST", body: params });
  const result = await res.json();
  verifybtn.innerHTML = `Verify&nbsp;<i class="fa fa-sign-in"></i>`;
  verifybtn.disabled = false;

  if (result.status) {
    success.innerHTML = result.message;
    window.location.href = "index.php";
  } else {
    failure.innerHTML = result.message;
  }
}

verifybtn.addEventListener("click", (e) => {
  e.preventDefault();
  verifyToken();
});
