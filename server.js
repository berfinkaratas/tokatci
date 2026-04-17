const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 8080;

// Klasördeki statik dosyaları (html, css, resim) dışarı açar
app.use(express.static(__dirname));

// Ana sayfada index.html'i gösterir
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Sunucu ${PORT} portunda çalışıyor...`);
});