document.addEventListener('DOMContentLoaded', function () {

    // =======================================================
    // LÓGICA DO CARROSSEL
    // =======================================================
    const slideContainer = document.querySelector('.carousel-slide');
    if (slideContainer) {
        const slides = document.querySelectorAll('.carousel-slide img');
        const prevBtn = document.querySelector('.carousel-btn.prev');
        const nextBtn = document.querySelector('.carousel-btn.next');
        let currentIndex = 0;

        if (slides.length > 0) {
            const totalSlides = slides.length;

            function updateCarousel() {
                slideContainer.style.transform = `translateX(-${currentIndex * 100}%)`;
            }

            nextBtn.addEventListener('click', () => {
                currentIndex = (currentIndex + 1) % totalSlides;
                updateCarousel();
            });

            prevBtn.addEventListener('click', () => {
                currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
                updateCarousel();
            });

            setInterval(() => {
                nextBtn.click();
            }, 5000);
        }
    }

    // =======================================================
    // LÓGICA DO CHAT DE IA E MODAL DE TÓPICOS
    // =======================================================
    const userInput = document.getElementById('userInput');
    const sendBtn = document.getElementById('sendBtn');
    const chatMessages = document.querySelector('.chat-messages');

    const openTopicsModalBtn = document.getElementById('openTopicsModalBtn');
    const topicsModal = document.getElementById('topicsModal');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const topicOptionBtns = document.querySelectorAll('.topic-option-btn');

    function addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message', `${sender}-message`);
        const p = document.createElement('p');
        p.textContent = text;
        messageDiv.appendChild(p);
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function simulateAiResponse(topic) {
        setTimeout(() => {
            const aiResponse = `Ótima escolha! Estou buscando as melhores informações sobre "${topic}". Em que mais posso ajudar com este assunto?`;
            addMessage(aiResponse, 'ai');
        }, 1000);
    }

    function handleChat() {
        const userText = userInput.value.trim();
        if (userText === "") return;
        addMessage(userText, 'user');
        userInput.value = "";
        simulateAiResponse(userText);
    }

    sendBtn.addEventListener('click', handleChat);
    userInput.addEventListener('keypress', function (event) {
        if (event.key === 'Enter') {
            event.preventDefault();
            handleChat();
        }
    });

    openTopicsModalBtn.addEventListener('click', () => {
        topicsModal.style.display = 'flex';
    });

    function closeTopicsModal() {
        topicsModal.style.display = 'none';
    }
    closeModalBtn.addEventListener('click', closeTopicsModal);
    topicsModal.addEventListener('click', (event) => {
        if (event.target === topicsModal) {
            closeTopicsModal();
        }
    });

    topicOptionBtns.forEach(button => {
        button.addEventListener('click', () => {
            const selectedTopic = button.textContent;
            addMessage(selectedTopic, 'user');
            simulateAiResponse(selectedTopic);
            closeTopicsModal();
        });
    });

    // =======================================================
    // LÓGICA DO MODAL DE PERSONALIZAÇÃO
    // =======================================================
    const personalizeModal = document.getElementById('personalizeModal');
    const closePersonalizeModalBtn = document.getElementById('closePersonalizeModalBtn');
    const allCardButtons = document.querySelectorAll('.card-btn');
    const colorPicker = document.getElementById('colorPickerInput');
    const modalPreviewImage = document.getElementById('modalPreviewImage');
    const cancelBtn = document.getElementById('cancelBtn');
    const saveBtn = document.getElementById('saveBtn');
    const customTextArea = document.getElementById('customText');

    let currentCardButton = null;
    let currentCard = null;

    function openPersonalizeModal(event) {
        currentCardButton = event.target;
        currentCard = currentCardButton.closest('.card');

        // Pegar a imagem do card
        const cardImage = currentCard.querySelector('img');
        const cardTitle = currentCard.querySelector('h3').textContent;
        const cardDescription = currentCard.querySelector('p').textContent;

        // Mostrar a imagem no modal
        modalPreviewImage.src = cardImage.src;
        modalPreviewImage.alt = cardImage.alt;

        // Atualizar o título do modal
        document.querySelector('#personalizeModal h2').textContent = `Personalize: ${cardTitle}`;

        // Limpar campos do formulário
        customTextArea.value = '';
        colorPicker.value = '#007BFF';

        personalizeModal.style.display = 'flex';
    }

    function closePersonalizeModal() {
        personalizeModal.style.display = 'none';
        currentCardButton = null;
        currentCard = null;
    }

    function saveChanges() {
        if (currentCardButton) {
            const newColor = colorPicker.value;
            const customNote = customTextArea.value.trim();

            // Aplicar a nova cor ao botão
            currentCardButton.style.backgroundColor = newColor;
            currentCardButton.style.borderColor = newColor;
            currentCardButton.style.color = 'white';

            // Se houver uma observação personalizada, você pode salvá-la
            if (customNote) {
                console.log('Observação salva:', customNote);
                // Aqui você poderia salvar no localStorage ou enviar para um servidor
            }

            closePersonalizeModal();
        }
    }

    allCardButtons.forEach(button => {
        button.addEventListener('click', openPersonalizeModal);
    });

    closePersonalizeModalBtn.addEventListener('click', closePersonalizeModal);
    cancelBtn.addEventListener('click', closePersonalizeModal);
    saveBtn.addEventListener('click', saveChanges);

    personalizeModal.addEventListener('click', (event) => {
        if (event.target === personalizeModal) {
            closePersonalizeModal();
        }
    });

    colorPicker.addEventListener('input', (event) => {
        if (currentCardButton) {
            const newColor = event.target.value;
            // Preview da cor em tempo real
            currentCardButton.style.backgroundColor = newColor;
            currentCardButton.style.borderColor = newColor;
            currentCardButton.style.color = 'white';
        }
    });

});