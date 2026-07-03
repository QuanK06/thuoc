const products = [
    {
        id: 1,
        name: "Thuốc trừ sâu Emamectin 5EC",
        category: "thuoc-tru-sau",
        price: 85000,
        rating: "★★★★★ (124)",
        description: "Đặc trị sâu cuốn lá, sâu tơ",
        badge: "hot",
        image: "images/thuoc1.jpg",
    },
    {
        id: 5,
        name: "Thuốc trừ bọ xít muỗi",
        category: "thuoc-tru-sau",
        price: 75000,
        rating: "★★★★★ (112)",
        description: "Đặc hiệu bọ xít muỗi",
        badge: "hot",
        image: "images/thuoc2.jpg",
    },
    {
        id: 8,
        name: "Thuốc trừ sâu Permethrin 50EC",
        category: "thuoc-tru-sau",
        price: 110000,
        rating: "★★★★★ (145)",
        description: "Phổ rộng, hiệu lực nhanh",
        badge: "",
        image: "images/thuoc3.jpg",
    },
    {
        id: 11,
        name: "Thuốc trừ rầy nâu Buprofezin",
        category: "thuoc-tru-sau",
        price: 105000,
        rating: "★★★★☆ (93)",
        description: "Đặc trị rầy nâu hại lúa",
        badge: "new",
        image: "images/thuoc4.jpg",
    },
    {
        id: 14,
        name: "Thuốc trừ sâu Imidacloprid 100SL",
        category: "thuoc-tru-sau",
        price: 135000,
        rating: "★★★★★ (182)",
        description: "Trừ rệp sáp, bọ trĩ",
        badge: "hot",
        image: "images/thuoc4.jpg",
    },
    {
        id: 17,
        name: "Thuốc trừ sâu Chlorpyrifos Ethyl",
        category: "thuoc-tru-sau",
        price: 115000,
        rating: "★★★★☆ (97)",
        description: "Sâu đục thân, sâu xanh",
        badge: "",
        image: "images/thuoc4.jpg",
    },
    {
        id: 21,
        name: "Thuốc trừ nhện đỏ Abamectin 3.6EC",
        category: "thuoc-tru-sau",
        price: 98000,
        rating: "★★★★★ (156)",
        description: "Đặc trị nhện đỏ",
        badge: "",
        image: "images/thuoc4.jpg",
    },
    {
        id: 25,
        name: "Thuốc trừ sâu sinh học Neem oil",
        category: "thuoc-tru-sau",
        price: 65000,
        rating: "★★★★☆ (78)",
        description: "Chiết xuất neem, an toàn",
        badge: "bio",
        image: "images/thuoc4.jpg",
    },
    {
        id: 3,
        name: "Thuốc diệt nấm Bordeaux 1%",
        category: "bao-ve-thuc-vat",
        price: 95000,
        rating: "★★★★☆ (87)",
        description: "Phòng trị nấm bệnh",
        badge: "new",
        image: "images/thuoc4.jpg",
    },
    {
        id: 6,
        name: "Chế phẩm Bacillus thuringiensis",
        category: "bao-ve-thuc-vat",
        price: 120000,
        rating: "★★★★☆ (76)",
        description: "Trừ sâu sinh học",
        badge: "bio",
        image: "images/thuoc4.jpg",
    },
    {
        id: 9,
        name: "Thuốc trừ cỏ Glyphosate 480SL",
        category: "bao-ve-thuc-vat",
        price: 130000,
        rating: "★★★★☆ (89)",
        description: "Trừ cỏ không chọn lọc",
        badge: "sale",
        image: "images/thuoc4.jpg",
    },
    {
        id: 13,
        name: "Thuốc kích kháng Acid Salicylic",
        category: "bao-ve-thuc-vat",
        price: 80000,
        rating: "★★★★☆ (68)",
        description: "Tăng sức đề kháng cây",
        badge: "new",
        image: "images/thuoc4.jpg",
    },
    {
        id: 16,
        name: "Chế phẩm nấm xanh Metarhizium",
        category: "bao-ve-thuc-vat",
        price: 140000,
        rating: "★★★★☆ (82)",
        description: "Diệt côn trùng sinh học",
        badge: "bio",
        image: "images/thuoc4.jpg",
    },
    {
        id: 19,
        name: "Thuốc trừ bệnh Mancozeb 80WP",
        category: "bao-ve-thuc-vat",
        price: 90000,
        rating: "★★★★☆ (104)",
        description: "Phổ rộng, bám dính tốt",
        badge: "",
        image: "images/thuoc4.jpg",
    },
    {
        id: 23,
        name: "Thuốc trừ tuyến trùng Ethoprophos",
        category: "bao-ve-thuc-vat",
        price: 175000,
        rating: "★★★★☆ (63)",
        description: "Xử lý đất hiệu quả",
        badge: "sale",
        image: "images/thuoc4.jpg",
    },
    {
        id: 2,
        name: "Phân NPK 16-16-16+TE",
        category: "phan-bon",
        price: 125000,
        rating: "★★★★★ (98)",
        description: "Tăng năng suất 40%",
        badge: "",
        image: "images/thuoc4.jpg",
    },
    {
        id: 4,
        name: "Phân bón lá MKP 0-52-34",
        category: "phan-bon",
        price: 55000,
        rating: "★★★★★ (156)",
        description: "Kích thích ra hoa, đậu quả",
        badge: "",
        image: "images/thuoc4.jpg",
    },
    {
        id: 7,
        name: "Phân Kali Sunfat (K2SO4)",
        category: "phan-bon",
        price: 95000,
        rating: "★★★★★ (134)",
        description: "Tăng độ ngọt quả",
        badge: "",
        image: "images/thuoc4.jpg",
    },
    {
        id: 10,
        name: "Phân hữu cơ vi sinh Trichoderma",
        category: "phan-bon",
        price: 70000,
        rating: "★★★★★ (167)",
        description: "Cải tạo đất, kháng nấm",
        badge: "bio",
        image: "images/thuoc4.jpg",
    },
    {
        id: 12,
        name: "Phân DAP 18-46-0",
        category: "phan-bon",
        price: 145000,
        rating: "★★★★★ (201)",
        description: "Lân cao cấp, phát triển rễ",
        badge: "",
        image: "images/thuoc4.jpg",
    },
    {
        id: 15,
        name: "Phân bón Canxi Bo (CaB)",
        category: "phan-bon",
        price: 60000,
        rating: "★★★★☆ (115)",
        description: "Chống nứt quả, thối đít",
        badge: "",
        image: "images/thuoc4.jpg",
    },
    {
        id: 18,
        name: "Phân NPK 20-20-15+TE tan chậm",
        category: "phan-bon",
        price: 160000,
        rating: "★★★★★ (143)",
        description: "Dinh dưỡng từ từ",
        badge: "sale",
        image: "images/thuoc4.jpg",
    },
    {
        id: 20,
        name: "Phân bón lá Amino Acid 30%",
        category: "phan-bon",
        price: 68000,
        rating: "★★★★★ (178)",
        description: "Giải độc, phục hồi cây",
        badge: "new",
        image: "images/thuoc4.jpg",
    },
    {
        id: 24,
        name: "Phân bón Ure N46 hạt đục",
        category: "phan-bon",
        price: 75000,
        rating: "★★★★★ (210)",
        description: "Đạm nguyên chất",
        badge: "hot",
        image: "images/thuoc4.jpg",
    },
    {
        id: 26,
        name: "Bộ tưới nhỏ giọt 20 cây",
        category: "he-thong-tuoi",
        price: 250000,
        rating: "★★★★☆ (45)",
        description: "Tiết kiệm nước, dễ lắp đặt",
        badge: "",
        image: "images/thuoc4.jpg",
    },
    {
        id: 27,
        name: "Ống tưới PE 16mm",
        category: "he-thong-tuoi",
        price: 45000,
        rating: "★★★★☆ (67)",
        description: "Ống mềm chịu lực",
        badge: "",
        image: "images/thuoc4.jpg",
    },
    {
        id: 28,
        name: "Bộ hẹn giờ tưới tự động",
        category: "he-thong-tuoi",
        price: 380000,
        rating: "★★★★★ (89)",
        description: "Tiết kiệm thời gian",
        badge: "new",
        image: "images/thuoc4.jpg",
    },
    {
        id: 29,
        name: "Bộ xẻng, cuốc mini",
        category: "dung-cu-lam-vuon",
        price: 120000,
        rating: "★★★★★ (134)",
        description: "Inox chắc chắn",
        badge: "",
        image: "images/thuoc4.jpg",
    },
    {
        id: 30,
        name: "Găng tay làm vườn cao cấp",
        category: "dung-cu-lam-vuon",
        price: 35000,
        rating: "★★★★☆ (98)",
        description: "Chống gai, thoáng khí",
        badge: "hot",
        image: "images/thuoc4.jpg",
    },
    {
        id: 31,
        name: "Kệ trồng cây 3 tầng",
        category: "dung-cu-lam-vuon",
        price: 550000,
        rating: "★★★★☆ (56)",
        description: "Tiết kiệm không gian",
        badge: "",
        image: "images/thuoc4.jpg",
    },
    {
        id: 32,
        name: "Kéo cắt cành lưỡi thép SK5",
        category: "keo-cat-canh",
        price: 185000,
        rating: "★★★★★ (78)",
        description: "Sắc bén, bền bỉ",
        badge: "hot",
        image: "images/thuoc4.jpg",
    },
    {
        id: 33,
        name: "Kéo cắt cành 2 tay cầm dài",
        category: "keo-cat-canh",
        price: 320000,
        rating: "★★★★☆ (44)",
        description: "Cắt cành to dễ dàng",
        badge: "",
        image: "images/thuoc4.jpg",
    },
    {
        id: 34,
        name: "Máy cắt tỉa hàng rào điện 600W",
        category: "may-cat-tia-hang-rao",
        price: 890000,
        rating: "★★★★☆ (37)",
        description: "Cắt nhanh, êm ái",
        badge: "sale",
        image: "images/thuoc4.jpg",
    },
    {
        id: 35,
        name: "Máy tỉa hàng rào chạy xăng",
        category: "may-cat-tia-hang-rao",
        price: 1500000,
        rating: "★★★★★ (62)",
        description: "Mạnh mẽ, cơ động",
        badge: "",
        image: "images/thuoc4.jpg",
    },
    {
        id: 36,
        name: "Bình xịt 5 lít",
        category: "binh-xit",
        price: 150000,
        rating: "★★★★★ (215)",
        description: "Nhẹ, dễ mang vác",
        badge: "hot",
        image: "images/thuoc4.jpg",
    },
    {
        id: 37,
        name: "Bình xịt 16 lít có quai đeo",
        category: "binh-xit",
        price: 280000,
        rating: "★★★★☆ (132)",
        description: "Dung tích lớn, bền",
        badge: "",
        image: "images/thuoc4.jpg",
    },
    {
        id: 38,
        name: "Cưa cắt cành gấp gọn",
        category: "cua-cat-canh",
        price: 210000,
        rating: "★★★★☆ (54)",
        description: "Lưỡi cưa nhập khẩu",
        badge: "",
        image: "images/thuoc4.jpg",
    },
    {
        id: 39,
        name: "Cưa cành cao cấp 3 khúc nối",
        category: "cua-cat-canh",
        price: 460000,
        rating: "★★★★★ (41)",
        description: "Với cành trên cao",
        badge: "new",
        image: "images/thuoc4.jpg",
    },
    {
        id: 40,
        name: "Đầu phun sương tự động",
        category: "dau-phun-nuoc",
        price: 65000,
        rating: "★★★★☆ (88)",
        description: "Phun đều, tiết kiệm",
        badge: "",
        image: "images/thuoc4.jpg",
    },
    {
        id: 41,
        name: "Đầu phun tia điều chỉnh",
        category: "dau-phun-nuoc",
        price: 85000,
        rating: "★★★★★ (73)",
        description: "Nhiều chế độ phun",
        badge: "bio",
        image: "images/thuoc4.jpg",
    },
    {
        id: 42,
        name: "Lưới che nắng Thái 80%",
        category: "san-pham-nong-nghiep-khac",
        price: 22000,
        rating: "★★★★☆ (164)",
        description: "Che nắng hiệu quả",
        badge: "",
        image: "images/thuoc4.jpg",
    },
    {
        id: 43,
        name: "Bẫy dính côn trùng vàng",
        category: "san-pham-nong-nghiep-khac",
        price: 15000,
        rating: "★★★★★ (230)",
        description: "Bẫy ruồi vàng, rầy",
        badge: "hot",
        image: "images/thuoc4.jpg",
    },
    {
        id: 44,
        name: "Chậu tự tưới thông minh 10L",
        category: "chau-tu-tuoi",
        price: 290000,
        rating: "★★★★☆ (67)",
        description: "Tự động cấp nước",
        badge: "new",
        image: "images/thuoc4.jpg",
    },
    {
        id: 45,
        name: "Chậu tự tưới ban công treo",
        category: "chau-tu-tuoi",
        price: 180000,
        rating: "★★★★★ (89)",
        description: "Tiện lợi, đẹp",
        badge: "",
        image: "images/thuoc4.jpg",
    },
    {
        id: 46,
        name: "Màng phủ nông nghiệp PE 2m",
        category: "mang-phu",
        price: 120000,
        rating: "★★★★☆ (54)",
        description: "Giữ ẩm, hạn chế cỏ",
        badge: "",
        image: "images/thuoc4.jpg",
    },
    {
        id: 47,
        name: "Màng phủ phân hủy sinh học",
        category: "mang-phu",
        price: 200000,
        rating: "★★★★★ (38)",
        description: "Thân thiện môi trường",
        badge: "bio",
        image: "images/thuoc4.jpg",
    },
    {
        id: 48,
        name: "Đất sạch hữu cơ 20dm3",
        category: "dat",
        price: 75000,
        rating: "★★★★★ (312)",
        description: "Giàu dinh dưỡng",
        badge: "hot",
        image: "images/thuoc4.jpg",
    },
    {
        id: 49,
        name: "Đất trồng rau ăn lá",
        category: "dat",
        price: 55000,
        rating: "★★★★☆ (187)",
        description: "Tơi xốp, đã xử lý",
        badge: "",
        image: "images/thuoc4.jpg",
    },
    {
        id: 50,
        name: "Cần phun thuốc inox 1m2",
        category: "can-phun-thuoc",
        price: 340000,
        rating: "★★★★☆ (42)",
        description: "Chịu áp lực tốt",
        badge: "",
        image: "images/thuoc4.jpg",
    },
    {
        id: 51,
        name: "Cần phun thuốc sợi carbon siêu nhẹ",
        category: "can-phun-thuoc",
        price: 520000,
        rating: "★★★★★ (29)",
        description: "Bền, nhẹ, chống ăn mòn",
        badge: "new",
        image: "images/thuoc4.jpg",
    },
    {
        id: 52,
        name: "Máy thổi lá chạy điện 750W",
        category: "may-thoi-la",
        price: 680000,
        rating: "★★★★☆ (55)",
        description: "Dọn vườn nhanh chóng",
        badge: "sale",
        image: "images/thuoc4.jpg",
    },
    {
        id: 53,
        name: "Béc tưới xoay 360°",
        category: "bec-tuoi",
        price: 35000,
        rating: "★★★★★ (168)",
        description: "Phun xa, đều",
        badge: "",
        image: "images/thuoc4.jpg",
    },
    {
        id: 54,
        name: "Béc tưới phun mưa cục bộ",
        category: "bec-tuoi",
        price: 28000,
        rating: "★★★★☆ (92)",
        description: "Tiết kiệm nước",
        badge: "bio",
        image: "images/thuoc4.jpg",
    },
];
// ===== QR CODE GENERATOR =====
let qrCodeInstance = null;

function generateQRCode(amount, content) {
    const qrContainer = document.getElementById('qrcode');

    if (qrCodeInstance) {
        qrCodeInstance.clear();
        qrCodeInstance = null;
    }

    qrContainer.innerHTML = '';

    // Tạo dữ liệu QR
    const qrData = `Số tiền: ${formatMoney(amount)} | Nội dung: ${content}`;

    try {
        qrCodeInstance = new QRCode(qrContainer, {
            text: qrData,
            width: 200,
            height: 200,
            colorDark: '#2d5016',
            colorLight: '#ffffff',
            correctLevel: QRCode.CorrectLevel.H
        });
    } catch (e) {
        qrContainer.innerHTML = `
      <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;width:200px;height:200px;background:#f5f7fa;border-radius:8px;border:2px dashed #ccc;">
        <div style="font-size:3rem;margin-bottom:0.5rem;">📱</div>
        <div style="font-size:0.8rem;color:#666;text-align:center;padding:0 10px;">
          Quét mã QR bằng MoMo
        </div>
        <div style="font-size:0.7rem;color:#999;margin-top:0.3rem;word-break:break-all;max-width:180px;">
          ${content}
        </div>
      </div>
    `;
    }
}

function copyContent() {
    const content = document.getElementById('momoContent').textContent;
    navigator.clipboard.writeText(content).then(() => {
        showToast('✅ Đã sao chép nội dung chuyển khoản', 'success');
    }).catch(() => {
        const textarea = document.createElement('textarea');
        textarea.value = content;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showToast('✅ Đã sao chép nội dung chuyển khoản', 'success');
    });
}

// Cập nhật hàm checkout
function checkout() {
    const cartData = JSON.parse(localStorage.getItem(CART_KEY)) || [];
    if (cartData.length === 0) {
        showToast('⚠️ Giỏ hàng trống!', 'warning');
        return;
    }

    const name = document.getElementById('shippingName').value.trim();
    const phone = document.getElementById('shippingPhone').value.trim();
    const address = document.getElementById('shippingAddress').value.trim();

    if (!name || !phone || !address) {
        showToast('⚠️ Vui lòng nhập đầy đủ thông tin nhận hàng!', 'warning');
        goToStep(3);
        return;
    }

    saveCustomerInfo();

    let subtotal = 0;
    cartData.forEach((item) => {
        const product = products.find((p) => p.id === item.id);
        if (product) subtotal += product.price * item.qty;
    });

    const discountAmount = Math.round(subtotal * discount);
    const afterDiscount = subtotal - discountAmount;
    const shipFee = afterDiscount >= FREE_SHIP_THRESHOLD ? 0 : shippingFee;
    const finalTotal = afterDiscount + shipFee;

    const content = 'GREENFARM ' + name.toUpperCase();
    document.getElementById('momoCustomerName').textContent = name;
    document.getElementById('momoPhone').textContent = phone;
    document.getElementById('momoAddress').textContent = address;
    document.getElementById('momoContent').textContent = content;
    document.getElementById('momoContentGuide').textContent = content;
    document.getElementById('momoAmount').textContent = formatMoney(finalTotal);
    document.getElementById('momoAmountGuide').textContent = formatMoney(finalTotal);

    generateQRCode(finalTotal, content);
    document.getElementById('momoModal').style.display = 'flex';
}
window.products = products;
