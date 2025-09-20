
document.addEventListener("DOMContentLoaded", () => {
    console.log("مرحبا بك في موقع الدراجات 🚴🏍⚡");
});

// زر شراء
function buyNow(name) {
    alert("✅الف مبروووك تم اضافة المنتج " + name + " إلى سلة الشراء 🛒");
}


// فتح الصورة في نافذة منبثقة
function openImage(src) {
    const modal = document.getElementById("imageModal");
    const modalImg = document.getElementById("modalImg");
    modal.style.display = "flex";
    modalImg.src = src;
}

// إغلاق النافذة عند الضغط على X
function closeModal() {
    document.getElementById("imageModal").style.display = "none";
}
