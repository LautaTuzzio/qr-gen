document.addEventListener('DOMContentLoaded', () => {
    const urlInput = document.getElementById('urlInput');
    const generateBtn = document.getElementById('generateBtn');
    const downloadBtn = document.getElementById('downloadBtn');
    const qrcodeContainer = document.getElementById('qrcode');
    const colorRadios = document.getElementsByName('color');
    const sizeSelect = document.getElementById('sizeSelect');
    
    let qrCode = null;

    function generateQR() {
        const url = urlInput.value.trim();
        if (!url) {
            alert('Por favor ingresa una URL válida');
            return;
        }

        qrcodeContainer.innerHTML = '';

        let selectedColor = '#000000';
        colorRadios.forEach(radio => {
            if (radio.checked) {
                selectedColor = radio.value;
            }
        });

        const size = parseInt(sizeSelect.value);
        qrcodeContainer.innerHTML = '';
        
        qrCode = new QRCode(qrcodeContainer, {
            text: url,
            width: size,
            height: size,
            colorDark: selectedColor,
            colorLight: '#ffffff',
            correctLevel: QRCode.CorrectLevel.H
        });

        downloadBtn.disabled = false;
    }

    function downloadQR() {
        if (!qrCode) {
            alert('Primero genera un código QR');
            return;
        }
        
        const img = qrcodeContainer.querySelector('img');
        if (!img) return;
        
        const link = document.createElement('a');
        link.download = 'codigo-qr.png';
        link.href = img.src;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    generateBtn.addEventListener('click', generateQR);
    downloadBtn.addEventListener('click', downloadQR);

    urlInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            generateQR();
        }
    });

    colorRadios.forEach(radio => {
        radio.addEventListener('change', () => {
            if (urlInput.value.trim()) {
                generateQR();
            }
        });
    });

    sizeSelect.addEventListener('change', () => {
        if (urlInput.value.trim()) {
            generateQR();
        }
    });
});
