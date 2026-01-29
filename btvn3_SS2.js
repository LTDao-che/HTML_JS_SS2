let tenSach = prompt("Nhập tên sách:");
let theLoai = prompt("Nhập thể loại sách (Khoa học, Lịch sử, Văn học, Truyện):");
let tinhTrang = prompt("Nhập tình trạng sách (có sẵn / đã mượn):");

theLoai = theLoai.toLowerCase();
tinhTrang = tinhTrang.toLowerCase();

if (theLoai === "khoa học" || theLoai === "lịch sử") {
    if (tinhTrang === "có sẵn") {
        console.log("Sách này có sẵn trong thư viện");
    } else {
        console.log("Sách đã được mượn");
    }
} else if (theLoai === "văn học" || theLoai === "truyện") {
    console.log("Sách này có thể đọc giải trí");
} else {
    console.log("Thể loại sách không được hỗ trợ");
}
