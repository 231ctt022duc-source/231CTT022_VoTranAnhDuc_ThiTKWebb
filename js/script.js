// Biến toàn cục lưu trữ tổng tiền giỏ hàng
let total = 0;
// Biến tạm để lưu sản phẩm đang được chọn mở trong Modal (để lấy giá và tên chính xác khi bấm Add)
let currentSelectedProduct = null; 

// Mảng danh sách 50 sản phẩm
const products = [
    { id: 1, name: "Cà phê đen", category: "coffee", price: 28000, image: "images/ca-phe-den.jpg" },
    { id: 2, name: "Cà phê sữa", category: "coffee", price: 30000, image: "images/ca-phe-sua.jpg" },
    { id: 3, name: "Bạc xỉu", category: "coffee", price: 35000, image: "images/bacxiu.jpg" },
    { id: 4, name: "Espresso", category: "coffee", price: 45000, image: "images/espresso.jpg" },
    { id: 5, name: "Americano", category: "coffee", price: 40000, image: "images/americano.jpg" },
    { id: 6, name: "Latte", category: "coffee", price: 48000, image: "images/latte.jpg" },
    { id: 7, name: "Cappuccino", category: "coffee", price: 48000, image: "images/cappuccino.jpg" },
    { id: 8, name: "Mocha", category: "coffee", price: 52000, image: "images/mocha.jpg" },
    { id: 9, name: "Cold Brew", category: "coffee", price: 45000, image: "images/coldbrew.jpg" },
    { id: 10, name: "Cold Brew Sữa", category: "coffee", price: 48000, image: "images/coldbrew-sua.jpg" },
    { id: 11, name: "Trà đào", category: "tea", price: 35000, image: "images/tra-dao.jpg" },
    { id: 12, name: "Trà vải", category: "tea", price: 35000, image: "images/tra-vai.jpg" },
    { id: 13, name: "Trà chanh", category: "tea", price: 30000, image: "images/tra-chanh.jpg" },
    { id: 14, name: "Trà sen vàng", category: "tea", price: 38000, image: "images/tra-sen-vang.jpg" },
    { id: 15, name: "Trà xoài", category: "tea", price: 40000, image: "images/tra-xoai.jpg" },
    { id: 16, name: "Trà dâu", category: "tea", price: 38000, image: "images/tra-dau.jpg" },
    { id: 17, name: "Trà tắc mật ong", category: "tea", price: 32000, image: "images/tra-tac-mat-ong.jpg" },
    { id: 18, name: "Trà hibiscus", category: "tea", price: 42000, image: "images/tra-hibiscus.jpg" },
    { id: 19, name: "Trà đào cam sả", category: "tea", price: 42000, image: "images/tra-dao-cam-sa.jpg" },
    { id: 20, name: "Trà ổi hồng", category: "tea", price: 38000, image: "images/tra-oi-hong.jpg" },
    { id: 21, name: "Cà phê sữa đá", category: "coffee", price: 32000, image: "images/ca-phe-sua-da.jpg" },
    { id: 22, name: "Cà phê trứng", category: "coffee", price: 55000, image: "images/ca-phe-trung.jpg" },
    { id: 23, name: "Latte Caramel", category: "coffee", price: 52000, image: "images/latte-caramel.jpg" },
    { id: 24, name: "Cappuccino Nóng", category: "coffee", price: 50000, image: "images/cappuccino-nong.jpg" },
    { id: 25, name: "Macchiato", category: "coffee", price: 48000, image: "images/macchiato.jpg" },
    { id: 26, name: "Flat White", category: "coffee", price: 50000, image: "images/flat-white.jpg" },
    { id: 27, name: "Cà phê muối", category: "coffee", price: 45000, image: "images/ca-phe-muoi.jpg" },
    { id: 28, name: "Espresso Đá", category: "coffee", price: 42000, image: "images/espresso-da.jpg" },
    { id: 29, name: "Americano Nóng", category: "coffee", price: 38000, image: "images/americano-nong.jpg" },
    { id: 30, name: "Mocha Mint", category: "coffee", price: 55000, image: "images/mocha-mint.jpg" },
    { id: 31, name: "Trà sữa trân châu", category: "milktea", price: 45000, image: "images/tra-sua-tran-chau.jpg" },
    { id: 32, name: "Trà sữa matcha", category: "milktea", price: 48000, image: "images/tra-sua-matcha.jpg" },
    { id: 33, name: "Trà chanh mật ong", category: "tea", price: 32000, margin: "images/tra-chanh-mat-ong.jpg" },
    { id: 34, name: "Trà vải dưa hấu", category: "tea", price: 40000, image: "images/tra-vai-dua-hau.jpg" },
    { id: 35, name: "Trà đào cam", category: "tea", price: 42000, image: "images/tra-dao-cam.jpg" },
    { id: 36, name: "Trà dâu tây", category: "tea", price: 42000, image: "images/tra-dau-tay.jpg" },
    { id: 37, name: "Trà ổi mật ong", category: "tea", price: 38000, image: "images/tra-oi-mat-ong.jpg" },
    { id: 38, name: "Trà sen lá vông", category: "tea", price: 40000, image: "images/tra-sen-la-vong.jpg" },
    { id: 39, name: "Trà hibiscus chanh", category: "tea", price: 38000, image: "images/tra-hibiscus-chanh.jpg" },
    { id: 40, name: "Trà xoài lắc", category: "juice", price: 45000, image: "images/tra-xoai-lac.jpg" },
    { id: 41, name: "Cà phê cốt dừa", category: "iceblend", price: 48000, image: "images/ca-phe-cot-dua.jpg" },
    { id: 42, name: "Cold Brew Việt Quất", category: "coffee", price: 52000, image: "images/coldbrew-viet-quat.jpg" },
    { id: 43, name: "Bạc xỉu nóng", category: "coffee", price: 38000, image: "images/bacxiu-nong.jpg" },
    { id: 44, name: "Latte Hazelnut", category: "coffee", price: 53000, image: "images/latte-hazelnut.jpg" },
    { id: 45, name: "Trà tắc cam", category: "tea", price: 35000, image: "images/tra-tac-cam.jpg" },
    { id: 46, name: "Trà dâu tằm", category: "tea", price: 40000, image: "images/tra-dau-tam.jpg" },
    { id: 47, name: "Trà sen hồng", category: "tea", price: 42000, image: "images/tra-sen-hong.jpg" },
    { id: 48, name: "Mocha Oreo", category: "iceblend", price: 58000, image: "images/mocha-oreo.jpg" },
    { id: 49, name: "Trà vải lựu", category: "tea", price: 43000, image: "images/tra-vai-luu.jpg" },
    { id: 50, name: "Cà phê đen nóng", category: "coffee", price: 26000, image: "images/ca-phe-den-nong.jpg" }
];

// 1. HÀM RENDER SẢN PHẨM LÊN MÀN HÌNH CHÍNH
function renderProducts(productsList) {
    const productGrid = document.getElementById("productGrid");
    if (!productGrid) return;
    productGrid.innerHTML = ""; 

    if(productsList.length === 0) {
        productGrid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; color:#999;">Không tìm thấy sản phẩm phù hợp.</p>`;
        return;
    }

    productsList.forEach(product => {
        productGrid.innerHTML += `
            <div class="card" onclick="openProductModal(${product.id})">
                <img src="${product.image}" alt="${product.name}" onerror="this.src='https://placehold.co/300x200?text=Sunshine+Coffee'">
                <div class="card-content">
                    <h3>${product.name}</h3>
                    <p class="price">${product.price.toLocaleString()}đ</p>
                </div>
            </div>
        `;
    });
}

// 2. HÀM LỌC SẢN PHẨM THEO DANH MỤC
function filterProducts(category) {
    if (category === 'all') {
        renderProducts(products);
    } else {
        const filtered = products.filter(p => p.category === category);
        renderProducts(filtered);
    }
}

// 3. HÀM TÌM KIẾM SẢN PHẨM QUA Ô INPUT
function searchProducts() {
    const keyword = document.getElementById("searchInput").value.toLowerCase().trim();
    const filtered = products.filter(p => p.name.toLowerCase().includes(keyword));
    renderProducts(filtered);
}

// 4. HÀM MỞ MODAL CHI TIẾT SẢN PHẨM LỰA CHỌN TOPPING
function openProductModal(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    currentSelectedProduct = product; 

    document.getElementById("modalImage").src = product.image;
    document.getElementById("modalImage").onerror = function() { this.src = 'https://placehold.co/300x200?text=Sunshine+Coffee'; };
    document.getElementById("modalName").innerText = product.name;
    document.getElementById("modalPrice").innerText = "Giá gốc: " + product.price.toLocaleString() + "đ";

    document.getElementById("size").value = "0";
    document.getElementById("tranChau").checked = false;
    document.getElementById("kemCheese").checked = false;
    document.getElementById("whipping").checked = false;
    
    const qtyInput = document.getElementById("quantity");
    if (qtyInput) qtyInput.value = "1";

    document.getElementById("productModal").style.display = "flex";
}

// 5. HÀM ĐÓNG MODAL
function closeModal() {
    document.getElementById("productModal").style.display = "none";
}

// 6. HÀM THÊM VÀO GIỎ HÀNG
function addToCart() {
    if (!currentSelectedProduct) return;

    const name = currentSelectedProduct.name;
    const basePrice = currentSelectedProduct.price;
    const sizePrice = Number(document.getElementById("size").value);
    
    const sizeSelect = document.getElementById("size");
    const sizeText = sizeSelect.options[sizeSelect.selectedIndex].text.split(" ")[0];

    let toppingPrice = 0;
    let toppingsSelected = [];

    if (document.getElementById("tranChau").checked) { toppingPrice += 5000; toppingsSelected.push("Trân châu"); }
    if (document.getElementById("kemCheese").checked) { toppingPrice += 10000; toppingsSelected.push("Kem Cheese"); }
    if (document.getElementById("whipping").checked) { toppingPrice += 8000; toppingsSelected.push("Whipping"); }

    const qtyInput = document.getElementById("quantity");
    const quantity = qtyInput ? Number(qtyInput.value) : 1;
    
    if(quantity < 1) {
        alert("Số lượng ly không hợp lệ!");
        return;
    }

    const pricePerUnit = basePrice + sizePrice + toppingPrice;
    const totalItemMoney = pricePerUnit * quantity;

    total += totalItemMoney;
    const toppingDetail = toppingsSelected.length > 0 ? ` (+${toppingsSelected.join(", ")})` : "";

    const cartItems = document.getElementById("cartItems");
    if (cartItems) {
        cartItems.innerHTML += `
            <div style="border-bottom: 1px solid #f1ede9; padding: 10px 0; font-size: 14px;">
                <strong>${name}</strong> (Size ${sizeText})${toppingDetail}<br>
                <span style="color: #999;">${quantity} x ${pricePerUnit.toLocaleString()}đ</span>
                <span style="float: right; font-weight: bold; color: #d17a39;">${totalItemMoney.toLocaleString()}đ</span>
            </div>
        `;
    }

    const totalMoney = document.getElementById("totalMoney");
    if (totalMoney) {
        totalMoney.innerHTML = `Tổng: <span style="color: #d17a39; font-weight:800;">${total.toLocaleString()}đ</span>`;
    }

    updateQRCode();
    closeModal();
}

// 7. HÀM ẨN/HIỆN VÀ ĐIỀU CHỈNH KHU VỰC QUÉT MÃ QR KHÔNG DÙNG THƯ VIỆN NGOÀI
function toggleQRSection() {
    const paymentRadio = document.querySelector('input[name="paymentMethod"]:checked');
    const selectedMethod = paymentRadio ? paymentRadio.value : "COD";
    const qrSection = document.getElementById("qrPaymentSection");
    
    if (selectedMethod === "QR" && total > 0) {
        updateQRCode();
        if (qrSection) qrSection.style.display = "block";
    } else {
        if (qrSection) qrSection.style.display = "none";
    }
}

// 8. HÀM ĐỔ DỮ LIỆU ẢNH QR CỦA CÁ NHÂN
function updateQRCode() {
    const paymentRadio = document.querySelector('input[name="paymentMethod"]:checked');
    const selectedMethod = paymentRadio ? paymentRadio.value : "COD";
    if (selectedMethod !== "QR" || total <= 0) return;

    const orderId = "SSCF" + Math.floor(10000 + Math.random() * 90000);
    const qrContent = document.getElementById("qrContent");
    if (qrContent) qrContent.innerText = orderId;

    const qrAmountDisplay = document.getElementById("qrAmountDisplay");
    if (qrAmountDisplay) {
        qrAmountDisplay.innerText = total.toLocaleString() + "đ";
    }

    const qrCodeImg = document.getElementById("qrCodeImg");
    if (qrCodeImg) qrCodeImg.src = "images/qr.jpg";
}

// 9. HÀM HOÀN THÀNH ĐƠN HÀNG (ÉP TRÌNH DUYỆT TỰ ĐỘNG SINH KHUNG CHỨA ĐỂ ĂN THEO CSS)
function checkout() {
    if (total === 0) {
        alert("Giỏ hàng của bạn đang trống! Hãy chọn thức uống trước.");
        return;
    }

    const paymentRadio = document.querySelector('input[name="paymentMethod"]:checked');
    const selectedMethod = paymentRadio ? paymentRadio.value : "COD";
    let messageText = "";

    if (selectedMethod === "COD") {
        messageText = `Đặt đơn thành công! Hình thức: Tiền mặt khi nhận hàng (COD). Số tiền: ${total.toLocaleString()}đ.`;
    } else {
        const qrContentElement = document.getElementById("qrContent");
        const orderId = qrContentElement ? qrContentElement.innerText : ("SSCF" + Math.floor(10000 + Math.random() * 90000));
        messageText = `Hệ thống đã ghi nhận cổng thanh toán! Mã đơn: ${orderId}. Số tiền: ${total.toLocaleString()}đ. Tiệm sẽ làm nước giao ngay!`;
    }

    // --- ĐOẠN KHẮC PHỤC CHÍNH: TỰ ĐỘNG TẠO CONTAINER THÔNG BÁO NẾU GIAO DIỆN CHƯA CÓ ---
    let toastContainer = document.getElementById("toastContainer");
    if (!toastContainer) {
        toastContainer = document.createElement("div");
        toastContainer.id = "toastContainer";
        toastContainer.style.cssText = "position: fixed; bottom: 20px; right: 20px; z-index: 9999; display: flex; flex-direction: column; gap: 10px;";
        document.body.appendChild(toastContainer);
    }

    // Tạo hộp Toast đẹp mắt
    const toast = document.createElement("div");
    toast.className = "toast-notification";
    toast.innerHTML = `
        <div class="toast-header">☕ SUNSHINE COFFEE THÔNG BÁO</div>
        <div class="toast-body">${messageText}</div>
    `;
    toastContainer.appendChild(toast);

    // Tự biến mất sau 5 giây
    setTimeout(() => {
        toast.remove();
    }, 5000);

    // Tiến hành dọn dẹp reset giỏ hàng như cũ
    total = 0;
    const cartItems = document.getElementById("cartItems");
    if (cartItems) cartItems.innerHTML = "";
    
    const totalMoney = document.getElementById("totalMoney");
    if (totalMoney) totalMoney.innerHTML = `Tổng: <span style="color: #d17a39; font-weight:800;">0đ</span>`;
    
    const qrPaymentSection = document.getElementById("qrPaymentSection");
    if (qrPaymentSection) qrPaymentSection.style.display = "none";
    
    const defaultRadio = document.querySelector('input[name="paymentMethod"][value="COD"]');
    if (defaultRadio) defaultRadio.checked = true;
}

// KHỞI CHẠY ĐẦU TIÊN
window.onload = function() {
    renderProducts(products);
};