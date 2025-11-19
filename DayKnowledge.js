// =================================================
// PHẦN 1: BIẾN & KIỂU DỮ LIỆU (VARIABLES & DATA TYPES)
// =================================================

// 1. Khai báo biến: let vs const
// - const: Dùng cho cái gì KHÔNG thay đổi (hoặc tham chiếu đến object/DOM element).
// - let: Dùng cho cái gì SẼ thay đổi giá trị.
const PI = 3.14;
let userName = "Nguyen Van A";

// 2. Toán tử 3 ngôi (Ternary Operator) - Viết tắt của if-else
// Cú pháp: Điều_kiện ? Giá_trị_nếu_đúng : Giá_trị_nếu_sai;
// Trong code của bạn: Kiểm tra LocalStorage có dữ liệu không? Có thì lấy, không thì tạo mảng rỗng.
let storeData = localStorage.getItem("users");
let users = storeData ? JSON.parse(storeData) : [];

// 3. Template Literals (Chuỗi dùng dấu huyền ` )
// Giúp viết chuỗi nhiều dòng hoặc chèn HTML dễ dàng (như đoạn icon con mắt trong code bạn).
let icon = `
  <svg width="24"> ... </svg>
`;

// =================================================
// PHẦN 2: ĐỐI TƯỢNG & MẢNG (OBJECTS & ARRAYS)
// =================================================

// 1. Object (Đối tượng): Mô tả 1 thực thể (ví dụ: 1 user)
let newUser = {
    id: 12345,             // Key: Value
    firstname: "Huy",
    email: "huy@gmail.com"
};
// Lấy dữ liệu: newUser.email

// 2. Array (Mảng): Danh sách chứa nhiều phần tử
let errors = []; // Mảng rỗng để chứa lỗi
let listUsers = [newUser, { id: 2, firstname: "B" }];

// =================================================
// PHẦN 3: HÀM (FUNCTIONS)
// =================================================

// 1. Hàm truyền thống (Function Declaration)
function generateId() {
    return new Date().getTime(); // Lấy thời gian hiện tại (mili giây) làm ID duy nhất
}

// 2. Hàm mũi tên (Arrow Function) - Cú pháp gọn (ES6)
// Thường dùng trong các callback của sự kiện hoặc xử lý mảng.
const showMessage = () => {
    alert("Hello!");
};

// =================================================
// PHẦN 4: LOGIC & ĐIỀU KIỆN (CONTROL FLOW)
// =================================================

// 1. Truthy & Falsy (Rất quan trọng)
// Các giá trị sau mặc định là FALSE trong if: false, 0, "" (chuỗi rỗng), null, undefined.
let inputEmail = "";
if (!inputEmail) { // Dấu ! là phủ định. "Không có email" => True
    console.log("Lỗi: Chưa nhập email");
}

// 2. So sánh
// === : So sánh bằng tuyệt đối (Cả giá trị và kiểu dữ liệu) -> NÊN DÙNG
// !== : Khác nhau tuyệt đối
// &&  : Và (Cả 2 vế phải đúng)
// ||  : Hoặc (1 trong 2 vế đúng là được)

// Ví dụ check login:
// if (user.email === inputEmail && user.password === inputPass) { ... }

// =================================================
// PHẦN 5: PHƯƠNG THỨC MẢNG (ARRAY METHODS)
// =================================================

// 1. .push(): Thêm vào cuối mảng (Dùng khi đăng ký user mới)
listUsers.push(newUser);

// 2. .find(): Tìm kiếm (Dùng khi check Login hoặc check trùng Email)
// Trả về phần tử đầu tiên tìm thấy, nếu không thấy trả về undefined.
let foundUser = listUsers.find((u) => u.email === "huy@gmail.com");
if (foundUser) { /* Đã tồn tại/Đăng nhập thành công */ }

// 3. .forEach(): Duyệt qua từng cái (Dùng để xóa class lỗi ở nhiều ô input)
let allInputs = document.querySelectorAll("input");
allInputs.forEach((item) => {
    item.classList.remove("incorrect");
});

// 4. .join(): Nối mảng thành chuỗi (Dùng để hiển thị danh sách lỗi)
// errors.join(" ") -> "Lỗi 1. Lỗi 2."

// =================================================
// PHẦN 6: DOM & GIAO DIỆN (DOM MANIPULATION)
// =================================================

// 1. Chọn phần tử
// document.getElementById("id_nao_do");
// document.querySelectorAll(".class_nao_do");

// 2. Lấy và Gán giá trị
// let val = inputElement.value; // Lấy những gì user gõ
// errorDiv.innerHTML = "Nội dung lỗi"; // Gán nội dung HTML vào thẻ div

// 3. ClassList (Thêm/Xóa class CSS động)
// element.classList.add("incorrect");  // Thêm viền đỏ
// element.classList.remove("incorrect"); // Xóa viền đỏ

// 4. DOM Traversal (Di chuyển giữa các thẻ)
// input.parentElement; // Từ thẻ input nhảy ra thẻ cha (div bao ngoài) để báo lỗi.

// 5. Thay đổi thuộc tính input (Ẩn/Hiện pass)
// inputPass.type = "text"; // Hiện pass
// inputPass.type = "password"; // Ẩn pass

// =================================================
// PHẦN 7: XỬ LÝ SỰ KIỆN (EVENTS)
// =================================================

// Cú pháp: element.addEventListener("tên_sự_kiện", hàm_xử_lý);

// 1. Sự kiện 'submit' (Gửi form)
const form = document.getElementById("formSignup");
if (form) {
    form.addEventListener("submit", function (event) {
        event.preventDefault(); // QUAN TRỌNG: Chặn tải lại trang để JS xử lý
        // Code xử lý đăng ký ở đây...
    });
}

// 2. Sự kiện 'input' (Khi người dùng gõ phím)
// Dùng để xóa thông báo lỗi ngay khi người dùng bắt đầu sửa lại.

// 3. Sự kiện 'click' (Khi click chuột) - Dùng cho nút mắt ẩn/hiện pass.

// =================================================
// PHẦN 8: LƯU TRỮ & TIỆN ÍCH TRÌNH DUYỆT
// =================================================

// 1. LocalStorage & JSON
// LocalStorage chỉ lưu chuỗi, nên phải chuyển đổi Object <-> String.
// - Lưu vào: JSON.stringify(object)
// - Lấy ra: JSON.parse(string)
function saveToLocal() {
    localStorage.setItem("users", JSON.stringify(listUsers));
}

// 2. Chuyển hướng trang (Redirect)
// window.location.href = "./index.html";

// 3. Reset Form (Xóa trắng các ô đã nhập)
// formLogin.reset();