
export const validateRegister = ({
  username,
  fullname,
  email,
  pass,
  confirm_password,
}) => {
  const errors = {};

  if (!username) errors.username = "Vui lòng nhập tên đăng nhập";
  if (!fullname) errors.fullname = "Vui lòng nhập họ tên";
  if (!email) errors.email = "Vui lòng nhập email";

  if (!pass) {
    errors.pass = "Vui lòng nhập mật khẩu";
  } else if (pass.length < 6) {
    errors.pass = "Mật khẩu phải >= 6 ký tự";
  }

  if (!confirm_password) {
    errors.confirm_password = "Vui lòng nhập lại mật khẩu";
  } else if (pass !== confirm_password) {
    errors.confirm_password = "Mật khẩu không khớp";
  }

  return errors;
};
export const validateLogin = ({
  username,
  pass,
}) => {
  const errors = {};

  if (!username) errors.username = "Vui lòng nhập tên đăng nhập";
  if (!pass) errors.pass = "Vui lòng nhập mật khẩu";

  return errors;
};

// ===============================
// isEmpty - Kiểm tra object rỗng
// ===============================
export const isEmpty = (obj) => {
  return Object.keys(obj).length === 0;
};

export function validateProduct(data) {
  const errors = {};

  // product_name
  if (!data.product_name || data.product_name.trim() === "") {
    errors.product_name = "Vui lòng nhập tên sản phẩm";
  }

  // alias
  if (!data.alias || data.alias.trim() === "") {
    errors.alias = "Vui lòng nhập alias";
  }

  // cat_id
  if (!data.cat_id) {
    errors.cat_id = "Vui lòng chọn danh mục";
  }

  // brand_id
  if (!data.brand_id) {
    errors.brand_id = "Vui lòng chọn thương hiệu";
  }

  // price
  if (!data.price || Number(data.price) <= 0) {
    errors.price = "Giá phải lớn hơn 0";
  }

  // status
  if (data.status !== 0 && data.status !== 1 && data.status !== "0" && data.status !== "1") {
    errors.status = "Vui lòng chọn trạng thái sản phẩm";
  }

  // launch_date
  if (!data.launch_date || data.launch_date.trim() === "") {
    errors.launch_date = "Vui lòng chọn ngày ra mắt";
  }

  // tag
  if (!data.tag || data.tag.trim() === "") {
    errors.tag = "Vui lòng nhập tag sản phẩm";
  }

  return errors;
}
export const validateCheckout = ({ user, formData, cart }) => {
  if (user === undefined) {
    return "Đang kiểm tra đăng nhập...";
  }

  if (!user) {
    return "Vui lòng đăng nhập để tiếp tục thanh toán";
  }

  if (!formData.customer_name.trim()) {
    return "Vui lòng nhập họ tên";
  }

  if (!formData.address.trim()) {
    return "Vui lòng nhập địa chỉ";
  }

  if (!formData.phone.trim()) {
    return "Vui lòng nhập số điện thoại";
  }

  if (!formData.email.trim()) {
    return "Vui lòng nhập email";
  }

  if (cart.length === 0) {
    return "Giỏ hàng trống";
  }

  return null; // hợp lệ
};

export const validateProfileInfo = (data) => {
  const errors = {};

  if (!data.fullname || data.fullname.trim() === "") {
    errors.fullname = "Vui lòng nhập họ và tên";
  }

  if (!data.email || data.email.trim() === "") {
    errors.email = "Vui lòng nhập email";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = "Email không hợp lệ";
  }

  if (!data.phone || data.phone.trim() === "") {
    errors.phone = "Vui lòng nhập số điện thoại";
  }

  if (!data.address || data.address.trim() === "") {
    errors.address = "Vui lòng nhập địa chỉ";
  }

  return errors;
};

export const validateChangePassword = (data) => {
  const errors = {};

  if (!data.oldPassword) {
    errors.oldPassword = "Vui lòng nhập mật khẩu hiện tại";
  }

  if (!data.newPassword) {
    errors.newPassword = "Vui lòng nhập mật khẩu mới";
  } else if (data.newPassword.length < 6) {
    errors.newPassword = "Mật khẩu mới phải từ 6 ký tự trở lên";
  }

  if (!data.confirmPassword) {
    errors.confirmPassword = "Vui lòng xác nhận mật khẩu mới";
  } else if (data.newPassword !== data.confirmPassword) {
    errors.confirmPassword = "Mật khẩu xác nhận không khớp";
  }

  return errors;
};

export const validateCategory = (data) => {
  const errors = {};

  if (!data.cat_name || data.cat_name.trim() === "") {
    errors.cat_name = "Vui lòng nhập tên danh mục";
  }

  if (!data.alias || data.alias.trim() === "") {
    errors.alias = "Vui lòng nhập alias";
  }

  if (data.status !== 0 && data.status !== 1 && data.status !== "0" && data.status !== "1") {
    errors.status = "Vui lòng chọn trạng thái";
  }

  return errors;
};

export const validateBrand = (data) => {
  const errors = {};

  if (!data.brand_name || data.brand_name.trim() === "") {
    errors.brand_name = "Vui lòng nhập tên thương hiệu";
  }

  if (!data.alias || data.alias.trim() === "") {
    errors.alias = "Vui lòng nhập alias";
  }

  if (data.status !== 0 && data.status !== 1 && data.status !== "0" && data.status !== "1") {
    errors.status = "Vui lòng chọn trạng thái";
  }

  return errors;
};

export const validateOrder = (data) => {
  const errors = {};

  if (!data.customer_name || data.customer_name.trim() === "") {
    errors.customer_name = "Vui lòng nhập tên khách hàng";
  }

  if (!data.phone || data.phone.trim() === "") {
    errors.phone = "Vui lòng nhập số điện thoại";
  }

  if (!data.address || data.address.trim() === "") {
    errors.address = "Vui lòng nhập địa chỉ";
  }

  if (!data.email || data.email.trim() === "") {
    errors.email = "Vui lòng nhập email";
  }

  if (data.total === undefined || data.total === "" || Number(data.total) < 0) {
    errors.total = "Vui lòng nhập tổng tiền hợp lệ";
  }

  if (data.status === undefined || data.status === "") {
    errors.status = "Vui lòng chọn trạng thái";
  }

  return errors;
};