document.addEventListener('DOMContentLoaded', () => {
    const cityInput = document.getElementById('city-input');
    const searchBtn = document.getElementById('search-btn');
    const loadingState = document.getElementById('loading');
    const errorState = document.getElementById('error-message');
    const weatherData = document.getElementById('weather-data');

    // UI Elements for Data
    const weatherIcon = document.getElementById('weather-icon');
    const temperature = document.getElementById('temperature');
    const description = document.getElementById('description');
    const location = document.getElementById('location');
    const feelsLike = document.getElementById('feels-like');
    const humidity = document.getElementById('humidity');
    const wind = document.getElementById('wind');

    // Event Listeners
    searchBtn.addEventListener('click', () => {
        const city = cityInput.value.trim();
        if (city) {
            fetchWeatherMock(city);
        }
    });

    cityInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const city = cityInput.value.trim();
            if (city) {
                fetchWeatherMock(city);
            }
        }
    });

    // Mock veritabanı - fetch API'yi simüle etmek için
    const mockDatabase = {
        "istanbul": { temp: 22, desc: "Parçalı Bulutlu", feels: 24, humidity: 65, wind: 14, icon: "02d", condition: "clouds" },
        "ankara": { temp: 18, desc: "Açık", feels: 17, humidity: 45, wind: 8, icon: "01d", condition: "clear" },
        "izmir": { temp: 28, desc: "Güneşli", feels: 30, humidity: 50, wind: 22, icon: "01d", condition: "clear" },
        "antalya": { temp: 32, desc: "Açık ve Sıcak", feels: 35, humidity: 40, wind: 10, icon: "01d", condition: "clear" },
        "bursa": { temp: 20, desc: "Bulutlu", feels: 20, humidity: 70, wind: 12, icon: "03d", condition: "clouds" },
        "rize": { temp: 15, desc: "Sağanak Yağışlı", feels: 15, humidity: 85, wind: 18, icon: "09d", condition: "rain" },
        "trabzon": { temp: 16, desc: "Yağmurlu", feels: 16, humidity: 80, wind: 15, icon: "10d", condition: "rain" },
        "erzurum": { temp: -2, desc: "Yoğun Kar Yağışlı", feels: -7, humidity: 70, wind: 25, icon: "13d", condition: "snow" },
        "kars": { temp: -5, desc: "Kar Yağışlı", feels: -10, humidity: 65, wind: 20, icon: "13d", condition: "snow" },
        "london": { temp: 12, desc: "Hafif Yağmurlu", feels: 11, humidity: 75, wind: 15, icon: "10d", condition: "rain" },
        "new york": { temp: 18, desc: "Açık", feels: 17, humidity: 55, wind: 12, icon: "01d", condition: "clear" },
        "tokyo": { temp: 24, desc: "Parçalı Bulutlu", feels: 26, humidity: 60, wind: 10, icon: "02d", condition: "clouds" }
    };

    /**
     * Gerçek bir Fetch API kullanımını simüle eden fonksiyon
     * @param {string} city Şehir adı
     */
    async function fetchWeatherMock(city) {
        // Arama yapıldığında input'u temizle (opsiyonel)
        // cityInput.value = '';
        
        // UI'ı loading durumuna getir
        showState(loadingState);

        try {
            // Gerçek bir API isteğini simüle etmek için gecikme (800ms)
            await new Promise(resolve => setTimeout(resolve, 800));

            const normalizedCity = city.toLowerCase().trim();
            
            // Eğer şehir mock veritabanında varsa veriyi dön, yoksa rastgele oluştur
            let data;
            
            if (mockDatabase[normalizedCity]) {
                data = {
                    name: city.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' '),
                    ...mockDatabase[normalizedCity]
                };
            } else {
                // Rastgele "bulunamadı" hatası (bazen API gerçekten bulamaz, %10 ihtimal)
                if (Math.random() < 0.1) {
                    throw new Error("City not found");
                }

                // Bilinmeyen şehirler için inandırıcı rastgele veri oluştur
                const conditions = [
                    {desc: "Açık", icon: "01d", type: "clear"},
                    {desc: "Az Bulutlu", icon: "02d", type: "clouds"},
                    {desc: "Çok Bulutlu", icon: "04d", type: "clouds"},
                    {desc: "Hafif Yağmurlu", icon: "10d", type: "rain"},
                    {desc: "Sağanak Yağışlı", icon: "09d", type: "rain"},
                    {desc: "Kar Yağışlı", icon: "13d", type: "snow"}
                ];
                
                const randomCondition = conditions[Math.floor(Math.random() * conditions.length)];
                
                // İklime göre mantıklı bir sıcaklık aralığı (rastgele)
                let tempRange;
                if(randomCondition.type === 'snow') tempRange = {min: -15, max: 2};
                else if(randomCondition.type === 'rain') tempRange = {min: 5, max: 20};
                else if(randomCondition.type === 'clear') tempRange = {min: 15, max: 35};
                else tempRange = {min: 10, max: 25};

                const randomTemp = Math.floor(Math.random() * (tempRange.max - tempRange.min + 1)) + tempRange.min;

                data = {
                    name: city.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' '),
                    temp: randomTemp,
                    desc: randomCondition.desc,
                    feels: randomTemp + (Math.floor(Math.random() * 5) - 2), // Hissedilen +/- 2 derece
                    humidity: Math.floor(Math.random() * 50) + 40, // 40-90% arası
                    wind: Math.floor(Math.random() * 25) + 5, // 5-30 km/s arası
                    icon: randomCondition.icon,
                    condition: randomCondition.type
                };
            }

            // Başarılı sonucu UI'a yansıt
            updateUI(data);
            showState(weatherData);

        } catch (error) {
            console.error("Hava durumu bilgisi alınamadı:", error);
            showState(errorState);
        }
    }

    /**
     * Ekranda gösterilecek state'i ayarlar (Loading, Error, Data)
     * @param {HTMLElement} activeElement Gösterilecek element
     */
    function showState(activeElement) {
        loadingState.classList.add('hidden');
        errorState.classList.add('hidden');
        weatherData.classList.add('hidden');

        activeElement.classList.remove('hidden');
    }

    /**
     * API'den gelen verilerle UI elemanlarını günceller
     * @param {Object} data Hava durumu verisi
     */
    function updateUI(data) {
        // İkon güncelleme (OpenWeatherMap ikonlarını kullanıyoruz)
        weatherIcon.src = `https://openweathermap.org/img/wn/${data.icon}@4x.png`;
        weatherIcon.alt = data.desc;
        
        temperature.textContent = `${data.temp}°C`;
        description.textContent = data.desc;
        location.textContent = data.name;
        feelsLike.textContent = `${data.feels}°C`;
        humidity.textContent = `${data.humidity}%`;
        wind.textContent = `${data.wind} km/s`;

        // Arkaplan rengini/temasını duruma göre değiştir
        document.body.className = '';
        if (data.condition) {
            document.body.classList.add(data.condition);
        }
    }

    // Başlangıçta örnek bir şehir göster
    fetchWeatherMock('Istanbul');
});
