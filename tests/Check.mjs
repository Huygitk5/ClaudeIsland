// Ghi kết quả từng mục; done() in dòng tổng kết và báo mã lỗi cho tests/RunAll.mjs.
export function check() {
  let bad = 0;
  return {
    ok(name, value, detail = '') {
      if (!value) bad++;
      console.log(value ? 'ok  ' : 'FAIL', name, detail);
    },
    done() {
      console.log(bad ? bad + ' LỖI' : 'TẤT CẢ ĐẠT');
      if (bad) process.exitCode = 1;
    },
  };
}
