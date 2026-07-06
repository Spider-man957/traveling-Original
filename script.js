const states = document.querySelector(".states");
const italyBulavka = document.querySelector(".hero_img-desing-Italy");
const italy = document.querySelector(".Italy");
italyBulavka.addEventListener("click", () => {
  italy.classList.add("Italy-active");
  states.classList.add("states-active");
  console.log("Italy");
});
let closeButton = document.querySelector(".states_close");
closeButton.addEventListener("click", () => {
  italy.classList.remove("Italy-active");
  egipt.classList.remove("Italy-active");
  states.classList.remove("states-active");
});
const egiptBulavka = document.querySelector(".hero_img-desing-Egipt");
const egipt = document.querySelector(".Egipt");
egiptBulavka.addEventListener("click", () => {
  egipt.classList.add("Egipt-active");
  states.classList.add("states-active");
  console.log("Egipt");
});
closeButton.addEventListener("click", () => {
  italy.classList.remove("Italy-active");
  egipt.classList.remove("Egipt-active");
  states.classList.remove("states-active");
});






const CLOUD_NAME = "njtsoozu"; 
const UPLOAD_PRESET = "preset1"; 

const uploadBtn = document.getElementById('uploadBtn');
const fileInput = document.getElementById('fileInput');
const gallery = document.getElementById('gallery');

uploadBtn.addEventListener('click', () => fileInput.click());

fileInput.addEventListener('change', async (event) => {
    const files = event.target.files;

    for (let file of files) {
        if (!file.type.startsWith('image/')) continue;
        
        uploadBtn.innerText = 'Загрузка...';

        try {
            await uploadToCloudinary(file);
        } catch (error) {
            alert('Ошибка загрузки: ' + error.message);
        }
    }
    
    uploadBtn.innerText = 'Выбрать и загрузить фото';
    fileInput.value = ''; 
});

// Функция прямой загрузки в облако Cloudinary
async function uploadToCloudinary(file) {
    // Cloudinary принимает данные через FormData (имитация отправки формы)
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', UPLOAD_PRESET);

    // Делаем запрос напрямую к API Cloudinary
    const response = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, {
        method: 'POST',
        body: formData
    });

    if (!response.ok) {
        throw new Error('Облако отклонило файл');
    }

    const data = await response.json();
    
    // Получаем прямую ссылку на чистую картинку
    const finalFileUrl = data.secure_url; 

    // Сохраняем ссылку локально и выводим на экран
    saveUrlToStorage(finalFileUrl);
    renderImage(finalFileUrl, file.name);
}

function saveUrlToStorage(url) {
    let savedLinks = JSON.parse(localStorage.getItem('cloudinaryImages')) || [];
    savedLinks.push(url);
    localStorage.setItem('cloudinaryImages', JSON.stringify(savedLinks));
}

function renderImage(url, originalName) {
    const card = document.createElement('div');
    card.className = 'img-card';

    const img = document.createElement('img');
    img.src = url;
    img.loading = 'lazy'; 

    const downloadBtn = document.createElement('a');
    // Чтобы Cloudinary принудительно скачивал файл, а не открывал в новой вкладке,
    // в ссылку можно добавить специальный флаг трансформации 'fl_attachment'
    const downloadUrl = url.replace('/upload/', '/upload/fl_attachment/');
    
    downloadBtn.href = downloadUrl;
    downloadBtn.download = originalName; 
    downloadBtn.className = 'download-btn';
    downloadBtn.innerText = 'Скачать';

    card.appendChild(img);
    card.appendChild(downloadBtn);
    gallery.appendChild(card);
}

// Восстановление картинок при перезагрузке
document.addEventListener('DOMContentLoaded', () => {
    const savedLinks = JSON.parse(localStorage.getItem('cloudinaryImages')) || [];
    savedLinks.forEach(url => {
        const name = url.split('/').pop();
        renderImage(url, name);
    });
});