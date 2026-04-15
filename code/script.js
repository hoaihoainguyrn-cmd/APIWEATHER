const UI = {
    input: document.getElementById('cityInput'),
    button: document.getElementById('searchBtn'),
    result: document.getElementById('weatherResult'),
    city: document.getElementById('cityName'),
    temp: document.getElementById('tempValue'),
    humidity: document.getElementById('humidityValue'),
    desc: document.getElementById('description'),
    icon: document.getElementById('weatherIcon')
};

const API_KEY = "GRKSAVDMAH96D86WCDXXNDLCH";

const fetchWeather = async (city) => {
    if (!city) return;
    
    const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}?unitGroup=metric&key=${API_KEY}&contentType=json&lang=vi`;
    
    try {
        // Hiệu ứng giả lập đang tải
        UI.desc.textContent = "Đang tìm kiếm...";
        
        const response = await fetch(url);
        if (!response.ok) throw new Error("Không tìm thấy thành phố này!");
        
        const data = await response.json();
        renderWeather(data);
    } catch (err) {
        alert(err.message);
        UI.desc.textContent = "Lỗi dữ liệu";
    }
};

const renderWeather = (data) => {
    const { address, currentConditions } = data;
    const { temp, humidity, conditions, icon } = currentConditions;

    UI.result.classList.remove('hidden');
    UI.city.textContent = address.toUpperCase();
    UI.temp.textContent = Math.round(temp);
    UI.humidity.textContent = humidity;
    
    // Xử lý lỗi hiển thị "type_..." từ API Visual Crossing
    if (conditions.includes('type_')) {
        UI.desc.textContent = "Trời nhiều mây / Có thay đổi";
    } else {
        UI.desc.textContent = conditions;
    }

    // Cập nhật Icon: Sử dụng link widget chính thức để ổn định nhất
    if (icon) {
        UI.icon.src = `https://www.visualcrossing.com/widgets/forecast-main/yoursite/images/${icon}.png`;
        
        // Nếu link trên lỗi, tự động chuyển sang link GitHub dự phòng
        UI.icon.onerror = () => {
            UI.icon.src = `https://raw.githubusercontent.com/visualcrossing/WeatherIcons/main/PNG/1st%20Set/${icon}.png`;
        };
    }
};

// Sự kiện click nút
UI.button.addEventListener('click', () => {
    fetchWeather(UI.input.value.trim());
});

// Sự kiện phím Enter
UI.input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        fetchWeather(UI.input.value.trim());
    }
});