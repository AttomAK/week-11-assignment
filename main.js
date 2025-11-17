$(document).ready(function () {
  $("#confirmBtn").click(function (event) {
    event.preventDefault();

    let email = $("#email").val().trim();
    let confirmEmail = $("#confirmEmail").val().trim();

    $(".error").remove();

    let valid = true;

    if (email === "") {
      $("#email").after(
        "<span class='error' style='color:red;'> This field is required.</span>"
      );
      valid = false;
    }

    if (confirmEmail === "") {
      $("#confirmEmail").after(
        "<span class='error' style='color:red;'> This field is required.</span>"
      );
      valid = false;
    }

    if (valid) {
      if (email !== confirmEmail) {
        $("#confirmEmail").after(
          "<span class='error' style='color:red;'> The email addresses must match.</span>"
        );
      } else {
        alert("Email confirmation successful");
      }
    }
  });
});
