// Khởi tạo dữ liệu & hàm dùng chung

// Lấy users từ LocalStorage (nếu chưa có thì là mảng rỗng)
let users = localStorage.getItem("users")
  ? JSON.parse(localStorage.getItem("users"))
  : [];

let errors = []; // Mảng lưu thông báo lỗi

// Lưu users xuống LocalStorage
function saveUsers() {
  localStorage.setItem("users", JSON.stringify(users));
}

// Tạo ID theo thời gian thực
function generateId() {
  return new Date().getTime();
}

// Xử lý SIGNUP (Đăng ký)
// =========================

function handleFormSignup(event) {
  event.preventDefault(); // Không reload trang

  // Lấy value từ các ô input
  const firstname = document.getElementById("firstname").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const repeatPassword = document.getElementById("repeatPassword").value;

  // Reset lỗi
  errors = [];
  document.querySelectorAll(".incorrect").forEach((e) => {
    e.classList.remove("incorrect");
  });
  document.getElementById("error").innerHTML = "";

  // --- Validate ---
  if (!firstname) {
    errors.push("Please enter your name. ");
    document
      .getElementById("firstname")
      .parentElement.classList.add("incorrect");
  }

  if (!email) {
    errors.push("Please enter your email. ");
    document.getElementById("email").parentElement.classList.add("incorrect");
  }

  if (!password) {
    errors.push("Please enter your password. ");
    document
      .getElementById("password")
      .parentElement.classList.add("incorrect");
  } else if (password.length < 8) {
    errors.push("Password must be at least 8 characters. ");
    document
      .getElementById("password")
      .parentElement.classList.add("incorrect");
  }

  if (!repeatPassword) {
    errors.push("Please repeat your password. ");
    document
      .getElementById("repeatPassword")
      .parentElement.classList.add("incorrect");
  } else if (repeatPassword !== password) {
    errors.push("Passwords do not match. ");
    document
      .getElementById("repeatPassword")
      .parentElement.classList.add("incorrect");
  }

  // Nếu có lỗi → hiển thị + dừng
  if (errors.length > 0) {
    document.getElementById("error").innerHTML = errors.join(" ");
    return;
  }

  // Kiểm tra email đã tồn tại chưa
  const exists = users.find((u) => u.email === email);
  if (exists) {
    document.getElementById("error").innerHTML = "Email already exists.";
    document.getElementById("email").parentElement.classList.add("incorrect");
    return;
  }

  // Tạo user mới
  const newUser = {
    id: generateId(),
    firstname: firstname,
    email: email,
    password: password,
  };

  // Lưu user
  users.push(newUser);
  saveUsers();

  alert("Registration successful!");
  window.location.href = "./login.html";
}

// Xử lý LOGIN (Đăng nhập)

function handleFormLogin(event) {
  event.preventDefault();

  const login_email = document.getElementById("login_email").value.trim();
  const login_password_value = document
    .getElementById("login_password")
    .value.trim();

  // Reset lỗi
  errors = [];
  document.querySelectorAll(".incorrect").forEach((e) => {
    e.classList.remove("incorrect");
  });
  document.getElementById("error").innerHTML = "";

  // Validate
  if (!login_email) {
    errors.push("Please enter your email. ");
    document
      .getElementById("login_email")
      .parentElement.classList.add("incorrect");
  }

  if (!login_password_value) {
    errors.push("Please enter your password. ");
    document
      .getElementById("login_password")
      .parentElement.classList.add("incorrect");
  }

  if (errors.length > 0) {
    document.getElementById("error").innerHTML = errors.join(" ");
    return;
  }

  // Tìm user phù hợp
  const user = users.find(
    (u) => u.email === login_email && u.password === login_password_value
  );

  if (user) {
    alert("Login successful!");


    //  Lưu trạng thái đăng nhập
    // localStorage.setItem("currentUser", JSON.stringify(user));

    const formLogin = document.getElementById("formLogin");
    if (formLogin) formLogin.reset();

    // Chuyển hướng sang trang chính
    window.location.href = "./index.html";
  } else {
    document.getElementById("error").innerHTML =
      "Email or Password is incorrect.";
  }
}

// Xử lý show/hide password 

const loginPasswordInput = document.getElementById("login_password");
const eye = document.getElementById("eye");

if (eye && loginPasswordInput) {
  eye.addEventListener("click", () => {
    if (loginPasswordInput.type === "password") {
      loginPasswordInput.type = "text";
      eye.innerHTML = `<svg width="24" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M232.7 69.9L224 96L128 96C110.3 96 96 110.3 96 128C96 145.7 110.3 160 128 160L512 160C529.7 160 544 145.7 544 128C544 110.3 529.7 96 512 96L416 96L407.3 69.9C402.9 56.8 390.7 48 376.9 48L263.1 48C249.3 48 237.1 56.8 232.7 69.9zM512 208L128 208L149.1 531.1C150.7 556.4 171.7 576 197 576L443 576C468.3 576 489.3 556.4 490.9 531.1L512 208z"/></svg>`;
    } else {
      loginPasswordInput.type = "password";
      eye.innerHTML = `<svg
                          width="24"
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 640 640"
                        >
                          <path
                            d="M73 39.1C63.6 29.7 48.4 29.7 39.1 39.1C29.8 48.5 29.7 63.7 39 73.1L567 601.1C576.4 610.5 591.6 610.5 600.9 601.1C610.2 591.7 610.3 576.5 600.9 567.2L504.5 470.8C507.2 468.4 509.9 466 512.5 463.6C559.3 420.1 590.6 368.2 605.5 332.5C608.8 324.6 608.8 315.8 605.5 307.9C590.6 272.2 559.3 220.2 512.5 176.8C465.4 133.1 400.7 96.2 319.9 96.2C263.1 96.2 214.3 114.4 173.9 140.4L73 39.1zM236.5 202.7C260 185.9 288.9 176 320 176C399.5 176 464 240.5 464 320C464 351.1 454.1 379.9 437.3 403.5L402.6 368.8C415.3 347.4 419.6 321.1 412.7 295.1C399 243.9 346.3 213.5 295.1 227.2C286.5 229.5 278.4 232.9 271.1 237.2L236.4 202.5zM357.3 459.1C345.4 462.3 332.9 464 320 464C240.5 464 176 399.5 176 320C176 307.1 177.7 294.6 180.9 282.7L101.4 203.2C68.8 240 46.4 279 34.5 307.7C31.2 315.6 31.2 324.4 34.5 332.3C49.4 368 80.7 420 127.5 463.4C174.6 507.1 239.3 544 320.1 544C357.4 544 391.3 536.1 421.6 523.4L357.4 459.2z"
                          />
                        </svg>`;
    }
  });
}



// Lắng nghe sự kiện input

const inputs = document.querySelectorAll("input");
inputs.forEach((input) => {
  input.addEventListener("input", () => {
    input.parentElement.classList.remove("incorrect");
    const errorBox = document.getElementById("error");
    if (errorBox) errorBox.innerHTML = "";
  });
});



// Gán event submit cho form 

const formSignup = document.getElementById("form"); 
const formLogin = document.getElementById("formLogin"); 

if (formSignup) {
  formSignup.addEventListener("submit", handleFormSignup);
}g

if (formLogin) {
  formLogin.addEventListener("submit", handleFormLogin);
}
