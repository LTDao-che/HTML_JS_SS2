let tenSach = prompt("Nhập tên sách:");
let trangThai = prompt("Nhập trạng thái sách (có sẵn / đã mượn):");
let namXuatBan = parseInt(prompt("Nhập năm xuất bản của sách:"));

let namHienTai = new Date().getFullYear();

trangThai = trangThai.toLowerCase();

let soNamXuatBan = namHienTai - namXuatBan;

if (trangThai === "có sẵn" && soNamXuatBan <= 5) {
    console.log("Sách này mới và có sẵn để mượn");
} 
else if (trangThai === "đã mượn" && soNamXuatBan <= 10) {
    console.log("Sách này đã mượn nhưng khá mới, có thể mượn lại sau");
} 
else if (trangThai === "có sẵn" && soNamXuatBan > 5) {
    console.log("Sách này có sẵn nhưng đã lâu năm");
} 
else {
    console.log("Thông tin sách không hợp lệ");
}

