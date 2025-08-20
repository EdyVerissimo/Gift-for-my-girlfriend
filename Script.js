// === ÁREA DE EDIÇÃO OBRIGATÓRIA ===
const fotosLior = [
   { url: 'https://placehold.co/600x600/a3b18a/344e41?text=Lior', legenda: 'O sorriso que ilumina tudo.' },
    { url: 'https://i.imgur.com/7RwjOnn.jpeg', legenda: 'toso' },
    { url: 'https://i.imgur.com/wQDVzKF.jpeg', legenda: 'Primeiro bainho descente' },
    { url: 'https://i.imgur.com/hNxJJEJ.jpeg', legenda: 'Saudades do pai' },
    { url: 'https://i.imgur.com/Etl6PCa.jpeg', legenda: 'Sorriso mais gostoso do mundo' },
];

const fotosCasal = [
        { url: 'https://i.imgur.com/KFq0KUk.jpeg', legenda: 'Salvos por um buraco.' },
    { url: 'https://i.imgur.com/GJVgIjj.jpeg', legenda: 'Primeiro registro de poucos' },
    { url: 'https://i.imgur.com/tKVEsAl.png' ,legenda: 'Acabaram nossas fotos'},
    { url: 'https://i.imgur.com/9pVlrJ7.png', legenda: 'Sugestões...' },

];

const fotosFeias = [
    { url: 'https://i.imgur.com/1bZhGWR.jpeg' ,legenda: 'Você é linda mais que de mais'},
    { url: 'https://i.imgur.com/ftwfwSM.png' ,legenda: 'Edmar mãos leves'},
    { url: 'https://i.imgur.com/I3KQ7IP.png' ,legenda: 'Olhar 43'},
    { url: 'https://i.imgur.com/HbbfKgk.png' ,legenda: 'Melhor foto de todas'},
    { url: 'https://i.imgur.com/huqRrUi.png' ,legenda: 'Motivos pra lior n ter pescoço..'},
];

// Lógica para popular as galerias
function populateGallery(galleryId, photos) {
    const gallery = document.getElementById(galleryId);
    if (!gallery) return;

    photos.forEach(foto => {
        const item = document.createElement('div');
        item.className = 'gallery-item';
        
        const img = document.createElement('img');
        img.src = foto.url;
        img.alt = foto.legenda;
        img.onerror = function() { this.src = 'https://placehold.co/600x600/FF0000/FFFFFF?text=Erro!'; };
        
        const caption = document.createElement('div');
        caption.className = 'caption';
        caption.textContent = foto.legenda;
        
        item.appendChild(img);
        item.appendChild(caption);
        gallery.appendChild(item);

        const rotation = Math.random() * 8 - 4;
        item.style.transform = `rotate(${rotation}deg)`;

        item.addEventListener('click', () => {
            const isActive = img.classList.contains('is-active');
            document.querySelectorAll('.gallery-item img').forEach(otherImg => {
                otherImg.classList.remove('is-active');
            });
            if (!isActive) {
                img.classList.add('is-active');
            }
        });
    });
}

populateGallery('gallery-lior', fotosLior);
populateGallery('gallery-casal', fotosCasal);
populateGallery('gallery-feias', fotosFeias);


// === LÓGICA DOS BALÕES DE VERDADE ===
function createBalloons(count) {
    const container = document.getElementById('balloon-container');
    // Array de URLs de imagens de balões reais (com fundo transparente)
    const balloonImages = [
        'https://i.imgur.com/IVRisPK.png', // Vermelho
        'https://i.imgur.com/PN5Ch3q.png', // Azul
        'https://i.imgur.com/IVRisPK.png', // Amarelo
        'hhttps://i.imgur.com/PN5Ch3q.png'  // Verde
    ];

    for (let i = 0; i < count; i++) {
        const balloon = document.createElement('div');
        balloon.className = 'balloon';
        
        // Posição, duração e delay aleatórios
        balloon.style.left = `${Math.random() * 100}vw`;
        balloon.style.animationDuration = `${Math.random() * 6 + 10}s`; // entre 10 e 16 segundos
        balloon.style.animationDelay = `${Math.random() * 7}s`;
        
        // Define a imagem de fundo do balão, escolhendo uma aleatoriamente da lista
        balloon.style.backgroundImage = `url(${balloonImages[i % balloonImages.length]})`;

        container.appendChild(balloon);

        // Remove o balão do DOM depois que a animação termina para não sobrecarregar a página
        balloon.addEventListener('animationend', () => {
            balloon.remove();
        });
    }
}

// Lança os balões quando a página carrega
window.addEventListener('load', () => {
    createBalloons(20); // Aumentei um pouco a contagem para um efeito mais festivo.
});
