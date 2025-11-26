// Dữ liệu khách sạn mẫu (thêm các thuộc tính chi tiết mới: address, description, mainImage)
function getHotels() {
    let hotels = localStorage.getItem('hotels');
    if (!hotels) {
        // Cấu trúc dữ liệu được cập nhật để hỗ trợ trang chi tiết (hotel_detail.html)
        hotels = [
            { 
                id: 1, name: "Mường Thanh Grand Đà Nẵng", slug: "muong-thanh-grand-da-nang", location: "Đà Nẵng", price: 1500000, rating: 4.8, reviews: 1604, guests: 3, available: true, image: "muong-thanh-da-nang-hotel.jpg", 
                amenities: ['🅿️ Bãi đỗ xe', '📶 Wifi miễn phí', '🏊 Hồ bơi', '🍽️ Nhà hàng'], 
                address: '962 Ngô Quyền, Đà Nẵng', 
                description: 'Khách sạn 5 sao ven biển với hồ bơi vô cực và tầm nhìn tuyệt đẹp ra cầu sông Hàn. Đây là lựa chọn lý tưởng cho kỳ nghỉ gia đình và cặp đôi.',
                mainImage: "muong-thanh-da-nang-hotel.jpg"
            },
            { 
                id: 2, name: "Fusion Suites Sài Gòn", slug: "fusion-suites-sai-gon", location: "TP.HCM", price: 2100000, rating: 4.5, reviews: 850, guests: 2, available: true, image: "fusion_suites.jpg", 
                amenities: ['📶 Wifi miễn phí', '🧖‍♀️ Spa cao cấp', '🍽️ Nhà hàng', '☕ Quán cà phê'], 
                address: '3-5 Sương Nguyệt Ánh, Quận 1, TP.HCM', 
                description: 'Thiết kế hiện đại, gần trung tâm, nổi tiếng với dịch vụ chăm sóc sức khỏe và không gian yên tĩnh ngay giữa lòng thành phố.',
                mainImage: "fusion_suites.jpg"
            },
            { 
                id: 3, name: "InterContinental Hà Nội", slug: "Inter-Continental-ha-noi", location: "Hà Nội", price: 3500000, rating: 4.9, reviews: 3200, guests: 2, available: false, image: "intercon_hanoi.jpg", 
                amenities: ['🅿️ Bãi đỗ xe', '📶 Wifi miễn phí', '🏊 Hồ bơi', '🏋️ Phòng tập'], 
                address: '5 Từ Hoa, Tây Hồ, Hà Nội', 
                description: 'Khách sạn sang trọng trên Hồ Tây, cung cấp trải nghiệm nghỉ dưỡng đẳng cấp và tầm nhìn ra mặt nước thơ mộng.',
                mainImage: "intercon_hanoi.jpg"
            },
            { 
                id: 4, name: "Khách sạn Sunrise Beach", slug: "khach-san-sunrise-beach", location: "Đà Nẵng", price: 950000, rating: 4.2, reviews: 500, guests: 4, available: true, image: "sunrise_beach.jpg", 
                amenities: ['📶 Wifi miễn phí', '🏊 Hồ bơi', '🍽️ Nhà hàng'], 
                address: '12 Võ Nguyên Giáp, Đà Nẵng', 
                description: 'Khách sạn giá phải chăng ngay gần biển Mỹ Khê, lý tưởng cho du khách muốn tiết kiệm chi phí mà vẫn tận hưởng bãi biển.',
                mainImage: "sunrise_beach.jpg"
            },
            { id: 5, name: "The Reverie Saigon",slug:"the-reverie-saigon", location: "TP.HCM", price: 5800000, rating: 5.0, reviews: 4500, guests: 2, available: true, image: "reverie_saigon.jpg", amenities: ['🅿️ Bãi đỗ xe', '🍸 Quầy bar', '🏊 Hồ bơi'], address: '22-36 Nguyễn Huệ, Q1, TP.HCM', description: 'Khách sạn sang trọng bậc nhất Sài Gòn với nội thất thiết kế Ý.', mainImage: "reverie_saigon.jpg" },
            { id: 6, name: "Hotel de l'Opéra Hà Nội - MGallery",slug:"hotel-de-l'opéra-ha-noi-mgallery", location: "Hà Nội", price: 2850000, rating: 4.6, reviews: 1200, guests: 3, available: true, image: "hotel_opera.jpg", amenities: ['🍽️ Nhà hàng', '☕ Cà phê', '📶 Wifi miễn phí'], address: '29 Tràng Tiền, Hoàn Kiếm, Hà Nội', description: 'Thiết kế lấy cảm hứng từ nhà hát lớn Hà Nội, gần các khu phố cổ.', mainImage: "hotel_opera.jpg" },
            { id: 7, name: "A La Carte Da Nang Beach",slug:"a-la-carte-da-nang-beach", location: "Đà Nẵng", price: 1250000, rating: 4.3, reviews: 980, guests: 4, available: true, image: "a-la-carte-danang.jpg", amenities: ['🏊 Hồ bơi', '👨‍👩‍👧‍👦 Khu vui chơi trẻ em', '📶 Wifi miễn phí'], address: '200 Võ Nguyên Giáp, Đà Nẵng', description: 'Khách sạn căn hộ tiện lợi cho gia đình, có bếp nhỏ trong phòng.', mainImage: "a-la-carte-danang.jpg" },
            { id: 8, name: "Vinpearl Condotel Nha Trang", slug:"vinpearl-condotel-nha-trang", location: "Nha Trang", price: 1800000, rating: 4.4, reviews: 2100, guests: 5, available: true, image: "vinpearl_condotel.jpg", amenities: ['🏋️ Phòng tập', '🏊 Hồ bơi', '🅿️ Bãi đỗ xe'], address: '44 Trần Phú, Nha Trang', description: 'Phòng khách sạn có bếp, phù hợp cho kỳ nghỉ dài, có tầm nhìn ra biển.', mainImage: "vinpearl_condotel.jpg" },
            { id: 9, name: "Khách sạn bình dân Ba Miền",slug:"khach-san-binh-dan-ba-mien", location: "TP.HCM", price: 450000, rating: 3.5, reviews: 700, guests: 1, available: true, image: "ba_mien_hotel.jpg", amenities: ['☕ Cà phê', '📶 Wifi miễn phí'], address: '100 Nguyễn Trãi, Q1, TP.HCM', description: 'Lựa chọn tiết kiệm, vị trí thuận tiện gần chợ Bến Thành.', mainImage: "ba_mien_hotel.jpg" }
        ];
        // Lưu lại dữ liệu mới vào Local Storage
        localStorage.setItem('hotels', JSON.stringify(hotels));
    }
    return JSON.parse(localStorage.getItem('hotels'));
}

// Hàm hiển thị danh sách khách sạn (Đã Sửa)
function displayRooms(hotelList) {
    const resultsContainer = document.getElementById('searchResults');
    resultsContainer.innerHTML = ''; 
    // Dòng này cần được đặt ở rooms.html, nếu nó không phải là file riêng biệt.
    const summaryHeader = document.getElementById('summary-header');
    if(summaryHeader) {
         summaryHeader.textContent = `Tìm thấy ${hotelList.length} khách sạn phù hợp:`;
    }

    if (hotelList.length === 0) {
        resultsContainer.innerHTML = '<p class="no-results">Không tìm thấy khách sạn phù hợp với tiêu chí tìm kiếm của bạn.</p>';
        return;
    }

    hotelList.forEach(hotel => {
        const statusText = hotel.available ? 'Đặt Ngay' : 'HẾT PHÒNG';
        // Thêm class 'disabled' để vô hiệu hóa nút HẾT PHÒNG
        const buttonClass = hotel.available ? 'btn-book-room' : 'btn-book-room" disabled';

        const hotelCard = `
            <div class="hotel-card">
                
                <a href="hotel_detail.html?id=${hotel.id}" class="hotel-detail-link">
                    <div class="hotel-image-section">
                        <img src="images/${hotel.image}" alt="${hotel.name}">
                        <button class="view-more-btn">Xem thêm ảnh</button>
                    </div>
                    <div class="hotel-info-section">
                        <h4>${hotel.name}</h4>
                        <p class="location">📍 ${hotel.location}</p>
                        <div class="amenities">${Array.isArray(hotel.amenities) ? hotel.amenities.join(', ') : hotel.amenities}</div>
                        <div class="rating">
                            <span class="score">${hotel.rating}/5</span>
                            <span class="reviews">(${hotel.reviews} reviews)</span>
                        </div>
                    </div>
                </a>
                
                <div class="booking-section">
                    <div class="final-price">${hotel.price.toLocaleString('vi-VN')} VND</div>
                    <p style="font-size: 12px; color: #555;">/phòng/đêm</p>
                    <button onclick="bookHotel(${hotel.id})" class="${buttonClass}">${statusText}</button>
                </div>
            </div>
        `;
        resultsContainer.innerHTML += hotelCard;
    });
}

// Hàm tìm kiếm và lọc phòng (Giữ nguyên)
function searchRooms() {
    const location = document.getElementById('hotelLocation').value.toLowerCase();
    const guests = parseInt(document.getElementById('guestCount').value) || 1;
    const sortBy = document.getElementById('sort-by').value;
    
    // Lấy ngày tháng để có thể lọc sau này (chưa áp dụng lọc ngày trong logic này)
    const checkIn = document.getElementById('checkInDate').value;
    const checkOut = document.getElementById('checkOutDate').value;

    let filteredRooms = getHotels().filter(hotel => {
        const matchesLocation = location === "" || hotel.location.toLowerCase().includes(location) || hotel.name.toLowerCase().includes(location);
        // Giả sử mỗi khách sạn có thể phục vụ số khách tương đương
        const matchesGuests = hotel.guests >= guests; 

        return matchesLocation && matchesGuests;
    });
    
    // Logic sắp xếp
    if (sortBy === 'price_asc') {
        filteredRooms.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price_desc') {
        filteredRooms.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating_desc') {
        filteredRooms.sort((a, b) => b.rating - a.rating);
    }

    displayRooms(filteredRooms);
}

// Hàm đặt phòng cơ bản (Giữ nguyên)
function bookHotel(hotelId) {
    const hotel = getHotels().find(h => h.id === hotelId);
    if (hotel && hotel.available) {
        alert(`Bạn đang tiến hành đặt ${hotel.name} tại ${hotel.location}.`);
        // Logic chuyển đến trang chi tiết hoặc thanh toán sẽ được thêm ở đây
    } else {
        alert(`Phòng này hiện đã hết. Vui lòng chọn khách sạn khác.`);
    }
}

// Khởi tạo trang khi tải xong (Giữ nguyên)
window.onload = function() {
    // Đảm bảo hàm checkAuth() tồn tại (từ auth.js)
    if (typeof checkAuth !== 'undefined') {
        checkAuth(); 
    }
    // Hiển thị tất cả phòng mặc định khi trang tải
    displayRooms(getHotels()); 
};

// TRONG rooms.js, thêm đoạn code này vào cuối file

function getServices() {
    // Giá dịch vụ (ví dụ)
    return [
        { id: 101, name: "Ăn sáng tự chọn (Buffet)", price: 200000, description: "Buffet sáng tự chọn đa dạng món Á-Âu.", type: "Food" },
        { id: 102, name: "Đưa đón Sân bay (1 chiều)", price: 450000, description: "Xe riêng đưa đón từ/đến sân bay.", type: "Transport" },
        { id: 103, name: "Thuê xe máy (1 ngày)", price: 150000, description: "Bao gồm xăng và mũ bảo hiểm.", type: "Transport" },
        { id: 104, name: "Tham quan thành phố (Half-day)", price: 300000, description: "Tour tham quan các điểm nổi bật.", type: "Tour" }
    ];
}

// Lưu ý: Bạn cần dùng hàm getServices() này trong logic tính giá của checkout.html