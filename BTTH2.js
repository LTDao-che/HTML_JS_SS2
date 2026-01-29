let inputName = prompt("Nhập tên người dùng:").trim().toUpperCase();
let inputRole = prompt("Nhập vai trò người dùng:").trim().toLowerCase();
let accountBalance = +prompt("Nhập số dư tài khoản:");
let cardStatus = prompt("Nhập trạng thái thẻ (true/false):");
let overdueDays = +prompt("Nhập số ngày quá hạn:");

let RoleMessage = "";

let Fine = 0;
let borrowResult = "";
let borrowStatus = "";

let allowBorrow = "";
let rejectReason = "";

    switch(inputRole){
        case "admin":
            RoleMessage = "Chào Admin, bạn có toàn quyền hệ thống"
            break;
        case "student":
            RoleMessage = "Chào sinh viên, bạn có thể mượn sách"
            break;
        case "guest":
            RoleMessage = "Chào khách, bạn chỉ có thể đọc tại chỗ"
            break;
        default:
            RoleMessage = "Lỗi: Vai trò không hợp lệ.";
            break;
}

    if(!inputName){
        allowBorrow = "YÊU CẦU BỊ TỪ CHỐI";
        rejectReason = ", Tên người dùng không hợp lệ";
    }else if (inputRole !== "admin" && inputRole !== "student"){
        allowBorrow = "YÊU CẦU BỊ TỪ CHỐI";
        rejectReason = ", Vai trò không có quyền mượn sách";
    }else if (accountBalance <=0){
        allowBorrow = "YÊU CẦU BỊ TỪ CHỐI";
        rejectReason = ", Số dư tài khoản không đủ";
    }else if (cardStatus.toLowerCase() !== "true"){
        allowBorrow = "YÊU CẦU BỊ TỪ CHỐI";
        rejectReason = ", Thẻ không hợp lệ";
    }else{
        allowBorrow = "ĐƯỢC PHÉP MƯỢN SÁCH";
    }

if (overdueDays <= 0){
    borrowResult = "Cảm ơn bạn đã trả đúng hạn";
}else if(overdueDays <= 5){
    Fine = overdueDays * 5000;
    borrowResult = `Quá hạn ${overdueDays} ngày`;
    
}else if(overdueDays <= 10){
    Fine = overdueDays * 10000;
    borrowResult = `Quá hạn ${overdueDays} ngày`;
}else{
    Fine = 200000;
    borrowResult = `Quá hạn ${overdueDays} ngày`;
    borrowStatus = "TÀI KHOẢN BỊ KHÓA";
}

console.log(`
        --- HỆ THỐNG MƯỢN TRẢ ---
        Người dùng: ${inputName}
        Quyền hạn: ${RoleMessage}
        Kết quả mượn: ${allowBorrow}${rejectReason}
    
        Tình trạng trả sách: ${borrowResult} ${borrowStatus}
        Tiền phạt: ${Fine} VND
    `);
    
    
    
    
    
    
//let allowedRoles = ["admin", "student", "guest"];

//if (!allowedRoles.includes(inputRole)) {
    //console.log("Lỗi: Vai trò không hợp lệ.");
    //throw new Error("Vai trò không hợp lệ.");
//}

/*if(!inputName){
        allowBorrow = "YÊU CẦU BỊ TỪ CHỐI";
        rejectReason = ", Tên người dùng không hợp lệ";
    }else if (inputRole !== "admin" && inputRole !== "student"){
        allowBorrow = "YÊU CẦU BỊ TỪ CHỐI";
        rejectReason = ", Vai trò không có quyền mượn sách";
    }else if (accountBalance <=0){
        allowBorrow = "YÊU CẦU BỊ TỪ CHỐI";
        rejectReason = ", Số dư tài khoản không đủ";
    }else if (cardStatus.toLowerCase() !== "true"){
        allowBorrow = "YÊU CẦU BỊ TỪ CHỐI";
        rejectReason = ", Thẻ không hợp lệ";
    }else{
        allowBorrow = "ĐƯỢC PHÉP MƯỢN SÁCH";
    } */