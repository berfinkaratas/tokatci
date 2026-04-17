let count = 0;
const targetImage = document.getElementById('target-image');
const counterDisplay = document.getElementById('counter');
const slapEffect = document.getElementById('slap-effect');

targetImage.addEventListener('mousedown', () => {
    // Tokat sayısını artır
    count++;
    counterDisplay.innerText = `Tokat Sayısı: ${count}`;

    // 1. Fotoğraf sarsılma animasyonu
    targetImage.classList.remove('slapped');
    void targetImage.offsetWidth; // Animasyonu resetlemek için hile
    targetImage.classList.add('slapped');

    // 2. 'ŞLAK!' yazısı animasyonu
    slapEffect.classList.remove('show-effect');
    void slapEffect.offsetWidth; // Animasyonu resetlemek için hile
    slapEffect.classList.add('show-effect');

    // Konsola yazdır (İsteğe bağlı ses efekti buraya eklenebilir)
    console.log("ŞLAK!");
});