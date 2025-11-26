// auth.js

// ---------------------------
// 1. CÁC HÀM CƠ BẢN (LOCAL STORAGE)
// ---------------------------

/**
 * Lấy danh sách người dùng từ LocalStorage.
 * @returns {Array} Danh sách người dùng (hoặc mảng rỗng nếu chưa có).
 */
function getUsers() {
  return JSON.parse(localStorage.getItem("users")) || [];
}
// -------------------------------
// Khởi tạo tài khoản admin mặc định nếu chưa có
// --------------------------------
let users = JSON.parse(localStorage.getItem("users")) || [];
if (!users.find((u) => u.username === "reception")) {
  users.push({
    username: "letan",
    email: "letan@gmail.com",
    password: "letan",
    role: "reception",
    bookings: [],
  });
  localStorage.setItem("users", JSON.stringify(users));
}

/**
 * Lưu danh sách người dùng vào LocalStorage.
 * @param {Array} users - Danh sách người dùng cần lưu.
 */
function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

// ---------------------------
// 2. ĐĂNG KÝ (REGISTER)
// ---------------------------
function register() {
  let username = document.getElementById("regUsername").value.trim();
  let password = document.getElementById("regPassword").value.trim();
  let confirmPassword = document.getElementById("confirmPassword").value.trim();

  // Tự động gán quyền là "user" (Khách hàng) cho người dùng đăng ký
  let role = "user";

  if (!username || !password || !confirmPassword) {
    alert("Vui lòng nhập đầy đủ thông tin!");
    return;
  }

  if (password !== confirmPassword) {
    alert("Mật khẩu và xác nhận mật khẩu không khớp!");
    return;
  }

  let users = getUsers();

  // Kiểm tra username trùng
  let exist = users.find((u) => u.username === username);
  if (exist) {
    alert("Tên đăng nhập đã tồn tại!");
    return;
  }

  // Tạo user mới
  let newUser = {
    username: username,
    password: password,
    role: role, // Vai trò mặc định là "user"
  };

  users.push(newUser);
  saveUsers(users);

  alert("Đăng ký thành công! Vui lòng Đăng nhập.");
  window.location.href = "login.html";
}

// ---------------------------
// 3. ĐĂNG NHẬP (LOGIN)
// ---------------------------
function login() {
  let username = document.getElementById("username").value.trim();
  let password = document.getElementById("password").value.trim();
  // Lấy role từ form login
  let roleElement = document.getElementById("role");
  let role = roleElement ? roleElement.value : null;

  if (!username || !password || !role) {
    alert("Vui lòng nhập đầy đủ Tên đăng nhập, Mật khẩu và Chọn quyền!");
    return;
  }

  let users = getUsers();

  // Kiểm tra user: phải khớp cả username, password VÀ role
  let user = users.find(
    (u) => u.username === username && u.password === password && u.role === role
  );

  if (!user) {
    alert("Sai tên đăng nhập, mật khẩu hoặc quyền hạn!");
    return;
  }

  // Lưu user đang login vào LocalStorage
  localStorage.setItem("currentUser", JSON.stringify(user));

  // Chuyển hướng dựa trên vai trò
  if (user.role === "user") {
    window.location.href = "dashboard.html"; // Trang dành cho Khách hàng
  } else if (user.role === "reception") {
    // Áp dụng cho reception
    window.location.href = "reception_dashboard.html"; // Trang lễ tân
  } else {
    window.location.href = "admin_dashboard.html"; // Trang dành cho Admin
  }
}

// ---------------------------
// 4. KIỂM TRA XÁC THỰC & ĐĂNG XUẤT
// ---------------------------

/**
 * Kiểm tra xem người dùng đã đăng nhập chưa.
 * Nếu chưa, chuyển hướng về trang login.
 */
function checkAuth() {
  const user = localStorage.getItem("currentUser");
  // Lấy tên file HTML hiện tại
  const path = window.location.pathname;
  const isLoginPage = path.endsWith("login.html");
  const isRegisterPage = path.endsWith("register.html");

  // Nếu không có user (chưa đăng nhập) VÀ không phải trang Login/Register
  if (!user && !isLoginPage && !isRegisterPage) {
    alert("Vui lòng đăng nhập để truy cập trang này.");
    window.location.href = "login.html";
  }
}

/**
 * Đăng xuất người dùng.
 */
function logout() {
  if (confirm("Bạn có muốn đăng xuất không?")) {
    localStorage.removeItem("currentUser");
    window.location.href = "login.html";
  }
}

// ---------------------------
// 5. HIỂN THỊ TÊN NGƯỜI DÙNG
// ---------------------------
/**
 * Hiển thị tên người dùng đã đăng nhập trên Dashboard.
 */
function displayUserName() {
  const user = JSON.parse(localStorage.getItem("currentUser"));
  const welcomeElement = document.getElementById("welcomeUserMessage");

  if (welcomeElement && user && user.username) {
    // Cập nhật nội dung
    welcomeElement.textContent = `Chào mừng, ${user.username}!`;
  }
}
