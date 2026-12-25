// Khai báo một món: def(danh mục, mã, tên, bán kính, hàm vẽ, tùy chọn).
// Quy ước: mặt trước nhìn về +z, xe và thuyền hướng về +x. Mã món nằm trong file lưu đảo nên không được đổi.
export const ITEMS = {};
export const def = (cat, k, n, r, f, o = {}) => {
  ITEMS[k] = { cat, n, r, f, v: 4, ...o };
};
