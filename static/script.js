document.addEventListener('DOMContentLoaded', () => {
    const dropZone = document.getElementById('drop-zone');
    const fileInput = document.getElementById('file-input');
    const previewContainer = document.getElementById('preview-container');
    const imagePreview = document.getElementById('image-preview');
    const resetBtn = document.getElementById('reset-btn');
    const predictBtn = document.getElementById('predict-btn');
    const loading = document.getElementById('loading');
    const resultContainer = document.getElementById('result-container');
    const resultText = document.getElementById('result-text');
    const confidenceBar = document.getElementById('confidence-bar');
    const confidenceText = document.getElementById('confidence-text');

    let currentFile = null;

    // Handle drag and drop events
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, preventDefaults, false);
    });

    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }

    ['dragenter', 'dragover'].forEach(eventName => {
        dropZone.addEventListener(eventName, highlight, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, unhighlight, false);
    });

    function highlight(e) {
        dropZone.classList.add('dragover');
    }

    function unhighlight(e) {
        dropZone.classList.remove('dragover');
    }

    dropZone.addEventListener('drop', handleDrop, false);
    dropZone.addEventListener('click', () => fileInput.click());

    fileInput.addEventListener('change', function () {
        if (this.files && this.files.length > 0) {
            handleFile(this.files[0]);
        }
    });

    function handleDrop(e) {
        const dt = e.dataTransfer;
        const files = dt.files;
        if (files && files.length > 0) {
            handleFile(files[0]);
        }
    }

    function handleFile(file) {
        if (!file.type.match('image.*')) {
            alert('이미지 파일만 업로드 가능합니다.');
            return;
        }

        currentFile = file;

        // Show preview
        const reader = new FileReader();
        reader.onload = (e) => {
            imagePreview.src = e.target.result;
            dropZone.classList.add('hidden');
            previewContainer.classList.remove('hidden');
            predictBtn.disabled = false;
            // Hide previous results
            resultContainer.classList.add('hidden');
        };
        reader.readAsDataURL(file);
    }

    resetBtn.addEventListener('click', () => {
        currentFile = null;
        fileInput.value = '';
        previewContainer.classList.add('hidden');
        dropZone.classList.remove('hidden');
        predictBtn.disabled = true;
        resultContainer.classList.add('hidden');
    });

    predictBtn.addEventListener('click', async () => {
        if (!currentFile) return;

        const formData = new FormData();
        formData.append('file', currentFile);

        // UI Updates
        predictBtn.disabled = true;
        loading.classList.remove('hidden');
        resultContainer.classList.add('hidden');

        try {
            const response = await fetch('/predict', {
                method: 'POST',
                body: formData
            });

            const data = await response.json();

            if (response.ok) {
                // Determine style based on result
                let gradientOptions = '';
                if (data.class.includes('강아지')) {
                    gradientOptions = 'linear-gradient(135deg, #10b981, #059669)'; // Green
                } else if (data.class.includes('고양이')) {
                    gradientOptions = 'linear-gradient(135deg, #f59e0b, #d97706)'; // Orange
                } else {
                    gradientOptions = 'linear-gradient(135deg, #3b82f6, #2563eb)'; // Blue fallback
                }

                resultText.style.background = gradientOptions;
                resultText.style.webkitBackgroundClip = 'text';
                resultText.style.webkitTextFillColor = 'transparent';

                resultText.textContent = data.class;

                // Animate confidence bar
                setTimeout(() => {
                    confidenceBar.style.width = data.confidence;
                    // match bar color to class color
                    let barColor = '';
                    if (data.class.includes('강아지')) barColor = 'linear-gradient(90deg, #34d399, #059669)';
                    else if (data.class.includes('고양이')) barColor = 'linear-gradient(90deg, #fbbf24, #d97706)';
                    else barColor = 'linear-gradient(90deg, #60a5fa, #2563eb)';

                    confidenceBar.style.background = barColor;
                }, 100);

                confidenceText.textContent = `확률: ${data.confidence}`;
                resultContainer.classList.remove('hidden');
            } else {
                alert(data.error || '예측 중 서버 오류가 발생했습니다.');
            }
        } catch (error) {
            console.error('Error:', error);
            alert('서버와 통신하는 데 문제가 발생했습니다. 서버가 실행 중인지 확인해주세요.');
        } finally {
            loading.classList.add('hidden');
            predictBtn.disabled = false;
        }
    });
});
