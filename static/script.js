const voices = {
    ja: [
        { id: 'alloy', name: 'Alloy', desc: '標準 / Standard' },
        { id: 'nova', name: 'Nova', desc: '女性 / Energetic' },
        { id: 'echo', name: 'Echo', desc: '男性 / Calm' },
    ],
    en: [
        { id: 'alloy', name: 'Alloy', desc: 'Neutral' },
        { id: 'echo', name: 'Echo', desc: 'Male (Warm)' },
        { id: 'fable', name: 'Fable', desc: 'British Male' },
        { id: 'onyx', name: 'Onyx', desc: 'Deep Male' },
        { id: 'nova', name: 'Nova', desc: 'Female (Energetic)' },
        { id: 'shimmer', name: 'Shimmer', desc: 'Female (Clear)' }
    ]
};

let currentLang = 'ja';
let selectedVoice = 'alloy';

const voiceSelection = document.getElementById('voice-selection');
const tabs = document.querySelectorAll('.tab-btn');
const generateBtn = document.getElementById('generate-btn');
const btnText = document.querySelector('.btn-text');
const loader = document.querySelector('.loader');
const textInput = document.getElementById('text-input');
const errorMsg = document.getElementById('error-message');
const audioList = document.getElementById('audio-list');
const batchDownloadBtn = document.getElementById('batch-download-btn');

function renderVoices() {
    voiceSelection.innerHTML = '';
    
    // Validate if current selected voice exists in new language. If not, pick the first one.
    const available = voices[currentLang].map(v => v.id);
    if (!available.includes(selectedVoice)) {
        selectedVoice = voices[currentLang][0].id;
    }

    voices[currentLang].forEach(voice => {
        const card = document.createElement('div');
        card.className = `voice-card ${voice.id === selectedVoice ? 'selected' : ''}`;
        card.innerHTML = `
            <h4>${voice.name}</h4>
            <p>${voice.desc}</p>
        `;
        card.onclick = () => {
            selectedVoice = voice.id;
            renderVoices(); 
        };
        voiceSelection.appendChild(card);
    });
}

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        currentLang = tab.dataset.lang;
        renderVoices();
    });
});

generateBtn.addEventListener('click', async () => {
    const text = textInput.value.trim();
    if (!text) {
        showError('テキストを入力してください / Please enter text');
        return;
    }

    setLoading(true);
    errorMsg.classList.add('hidden');

    try {
        const formData = new FormData();
        formData.append('text', text);
        formData.append('voice', selectedVoice);

        const response = await fetch('/api/generate', {
            method: 'POST',
            body: formData
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.detail || 'Generation failed');
        }

        addAudioToHistory(data.filename, data.url, text);
        textInput.value = ''; // Clear input on success
        
    } catch (err) {
        showError(err.message);
    } finally {
        setLoading(false);
    }
});

batchDownloadBtn.addEventListener('click', () => {
    window.location.href = '/api/batch-download';
});

function addAudioToHistory(filename, url, originalText) {
    const snippet = originalText.length > 30 ? originalText.substring(0, 30) + '...' : originalText;
    
    const div = document.createElement('div');
    div.className = 'audio-item';
    div.innerHTML = `
        <div class="audio-info">
            <strong>${filename}</strong>
            <p style="font-size: 0.85rem; color: #94a3b8; margin-top:0.25rem;">"${snippet}"</p>
        </div>
        <div class="audio-controls">
            <audio controls src="${url}"></audio>
            <a href="${url}" download="${filename}" class="download-link">DL</a>
        </div>
    `;
    
    // Add to the top of the list
    if (audioList.firstChild) {
        audioList.insertBefore(div, audioList.firstChild);
    } else {
        audioList.appendChild(div);
    }
}

function setLoading(isLoading) {
    generateBtn.disabled = isLoading;
    if (isLoading) {
        btnText.classList.add('hidden');
        loader.classList.remove('hidden');
    } else {
        btnText.classList.remove('hidden');
        loader.classList.add('hidden');
    }
}

function showError(msg) {
    errorMsg.textContent = msg;
    errorMsg.classList.remove('hidden');
}

// Initial render
renderVoices();
