 function gaslogin() {
      const user = document.getElementById('username').value.trim();
      const pass = document.getElementById('password').value.trim();
      const errorMsg = document.getElementById('error');

      const correctUser = "zyaa.azz";
      const correctPass = "asdf";

      if (user === "" || pass === "") {
        errorMsg.style.color = "red";
        errorMsg.textContent = "Isi dulu username dan password-nya!";
        return;
      }

      if (user === correctUser && pass === correctPass) {
        errorMsg.style.color = "green";
        errorMsg.textContent = "Login berhasil!";
        setTimeout(() => {
          window.location.href = "menu.html";
        }, 1000);
      } else {
        alert('Username atau password salah!')
      }
    }