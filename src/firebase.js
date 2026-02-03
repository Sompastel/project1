function login() {
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    if (user === "admin" && pass === "1234") {
        window.location.href = "index.html";
    } else {
        document.getElementById("error").innerText =
            "ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง";
    }
}
