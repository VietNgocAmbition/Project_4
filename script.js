// =====================================
// GHI CHÚ TỔNG HỢP KIẾN THỨC JAVASCRIPT
// LẤY TỪ PROJECT ĐĂNG KÝ / ĐĂNG NHẬP
// =====================================


// 1. LOCALSTORAGE
// ------------------------------

// Lấy dữ liệu từ localStorage:
let usersFromStorage = localStorage.getItem("users");

// Nếu có dữ liệu thì parse JSON -> mảng JS, nếu không thì []:
let users =
  localStorage.getItem("users") 
    ? JSON.parse(localStorage.getItem("users")) 
    : [];

// Lưu dữ liệu xuống localStorage (mảng -> JSON):
localStorage.setItem("users", JSON.stringify(users));


// 2. MẢNG (ARRAY) CƠ BẢN
// ------------------------------

// Khởi tạo mảng rỗng:
let arr = [];

// Thêm phần tử vào mảng:
arr.push("Ngoc");

// Tìm một phần tử trong mảng (trả về object đầu tiên thỏa điều kiện):
let user = users.find((u) => u.email === "test@example.com");


// 3. OBJECT CƠ BẢN
// ------------------------------

// Tạo 1 object user:
let newUser = {
  id: 1,
  firstname: "Ngoc",
  email: "test@example.com",
  password: "12345678",
};

// Truy cập thuộc tính:
console.log(newUser.email); // "test@example.com"


// 4. HÀM (FUNCTION)
// ------------------------------

// Khai báo hàm:
function sayHello(name) {
  console.log("Hello " + name);
}

// Gọi hàm:
sayHello("Ngoc");

// Hàm trả về giá trị:
function generateId() {
  return new Date().getTime(); // số mili giây hiện tại
}
let id = generateId();


// 5. IF / ELSE IF / ELSE
// ------------------------------

let password = "12345678";

if (!password) {
  console.log("Password is empty");
} else if (password.length < 8) {
  console.log("Password too short");
} else {
  console.log("Password OK");
}


// 6. TOÁN TỬ 3 NGÔI (TERNARY OPERATOR)
// ------------------------------

// Cú pháp: điều_kiện ? giá_trị_đúng : giá_trị_sai;
let isLoggedIn = true;
let message = isLoggedIn ? "Welcome back" : "Please login";


// 7. DATE & TIME
// ------------------------------

// Lấy thời gian hiện tại (mili giây):
let timestamp = new Date().getTime();


// 8. DOM CƠ BẢN (LÀM VIỆC VỚI HTML)
// ------------------------------

// Lấy phần tử theo id:
let firstnameInput = document.getElementById("firstname");

// Lấy nhiều phần tử (NodeList):
let allInputs = document.querySelectorAll("input");

// Lấy phần tử theo class hoặc selector:
let errorBox = document.querySelector("#error");


// 9. LẤY GIÁ TRỊ INPUT
// ------------------------------

let emailInput = document.getElementById("email");
let emailValue = emailInput.value; // giá trị người dùng nhập


// 10. EVENT LISTENER (BẮT SỰ KIỆN)
// ------------------------------

// Bắt sự kiện submit form:
let formSignup = document.getElementById("form");
formSignup.addEventListener("submit", function (event) {
  event.preventDefault(); // chặn reload trang
  console.log("Form submit");
});

// Bắt sự kiện input (khi gõ vào ô input):
allInputs.forEach((input) => {
  input.addEventListener("input", () => {
    console.log("User is typing");
  });
});

// Bắt sự kiện click (ví dụ icon con mắt show/hide password):
let eye = document.getElementById("eye");
let loginPasswordInput = document.getElementById("login_password");

if (eye && loginPasswordInput) {
  eye.addEventListener("click", () => {
    if (loginPasswordInput.type === "password") {
      loginPasswordInput.type = "text"; // hiện mật khẩu
    } else {
      loginPasswordInput.type = "password"; // ẩn mật khẩu
    }
  });
}


// 11. CLASSLIST (THÊM / XÓA CLASS CSS)
// ------------------------------

let someElement = document.getElementById("email");

// Thêm class:
someElement.parentElement.classList.add("incorrect");

// Xóa class:
someElement.parentElement.classList.remove("incorrect");


// 12. MẢNG LỖI (ERRORS ARRAY)
// ------------------------------

// Khởi tạo mảng lỗi:
let errors = [];

// Thêm lỗi:
errors.push("Please enter your email.");
errors.push("Password must be at least 8 characters.");

// Hiển thị lỗi:
let errorDiv = document.getElementById("error");
errorDiv.innerHTML = errors.join(" ");


// 13. RETURN ĐỂ DỪNG HÀM
// ------------------------------

function validatePassword(pass) {
  if (!pass) {
    console.log("Empty password");
    return; // dừng hàm ở đây
  }
  console.log("Password ok");
}


// 14. FOR EACH TRÊN MẢNG / NODELIST
// ------------------------------

// forEach với mảng:
arr.forEach((item) => {
  console.log(item);
});

// forEach với NodeList (querySelectorAll trả về):
allInputs.forEach((input) => {
  input.addEventListener("input", () => {
    // xử lý gì đó
  });
});


// 15. CHUYỂN TRANG (REDIRECT)
// ------------------------------

window.location.href = "./index.html"; // chuyển sang trang index


// 16. TEMPLATE STRING (CHÈN HTML, SVG...)
// ------------------------------

// Gán HTML vào phần tử:
let box = document.getElementById("someBox");
box.innerHTML = `<p>Hello <strong>Ngoc</strong></p>`;


// 17. TRIM() CHO STRING (XÓA KHOẢNG TRẮNG ĐẦU / CUỐI)
// ------------------------------

let rawName = "   Ngoc Le   ";
let cleanName = rawName.trim(); // "Ngoc Le"


// 18. SO SÁNH CHUỖI
// ------------------------------

let pass1 = "12345678";
let pass2 = "12345678";

if (pass1 === pass2) {
  console.log("Passwords match");
} else {
  console.log("Passwords do not match");
}
ình
