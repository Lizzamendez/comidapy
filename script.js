document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('recipe-form');
    const recipeGrid = document.getElementById('recipe-grid');
    const modal = document.getElementById('recipe-modal');
    const closeBtn = document.querySelector('.close-btn');
    const searchInput = document.getElementById('search-input');

    // 1. Funcionalidad de Búsqueda (Filtro)
    searchInput.addEventListener('keyup', (e) => {
        const term = e.target.value.toLowerCase();
        const cards = document.querySelectorAll('.card');

        cards.forEach(card => {
            const title = card.querySelector('h3').innerText.toLowerCase();
            // Si el título incluye el término, mostramos; si no, ocultamos
            card.style.display = title.includes(term) ? 'block' : 'none';
        });
    });

    // Base de datos de recetas (Contenido Real)
    const recipesData = {
        "Sopa Paraguaya": {
            ingredients: "Farinha de milho, Queijo Paraguai (ou meia cura), Cebola, Ovos, Leite, Gordura (óleo ou banha), Sal.",
            preparation: "1. Refogue a cebola na gordura e deixe esfriar. 2. Bata os ovos, adicione o leite e o queijo esfarelado. 3. Misture a farinha de milho e a cebola refogada. 4. A massa deve ficar semi-líquida. 5. Asse em forno pré-aquecido a 200°C por cerca de 40-50 minutos até dourar."
        },
        "Chipa Tradicional": {
            ingredients: "Polvilho doce (amido de mandioca), Queijo duro, Ovos, Manteiga ou banha, Leite, Anis, Sal.",
            preparation: "1. Misture o polvilho e o sal. 2. Adicione a manteiga e os ovos, misturando bem. 3. Acrescente o queijo e o anis. 4. Adicione leite aos poucos até a massa soltar da mão. 5. Modele em forma de ferradura e asse em forno bem quente (250°C) por 15-20 minutos."
        },
        "Mbeju": {
            ingredients: "Polvilho (amido de mandioca), Queijo, Manteiga, Sal, Um pouco de leite.",
            preparation: "1. Misture o polvilho, sal, manteiga e queijo com a ponta dos dedos até formar uma farofa úmida. 2. Aqueça uma frigideira. 3. Coloque a massa sem compactar muito. 4. Cozinhe até as bordas soltarem, vire e cozinhe o outro lado."
        },
        "Vori Vori": {
            ingredients: "Frango, Farinha de milho, Queijo, Cebola, Tomate, Alho, Caldo de galinha.",
            preparation: "1. Faça um caldo rico com o frango e legumes. 2. Para as bolinhas (Vori): misture farinha de milho e queijo ralado, umedecendo com um pouco do caldo gordo até formar massa. Faça bolinhas. 3. Jogue as bolinhas no caldo fervente. Quando subirem, está pronto."
        },
        "Chipa Guasu": {
            ingredients: "Milho verde (espigas frescas), Cebola, Ovos, Queijo, Leite, Óleo.",
            preparation: "1. Bata o milho no liquidificador ou rale. 2. Refogue a cebola. 3. Misture o milho, ovos batidos, queijo, leite e a cebola. 4. Despeje em assadeira untada e asse por 45 min a 200°C até ficar firme e dourado."
        },
        "Pastel Mandi'o": {
            ingredients: "Mandioca cozida, Farinha de milho, Ovo, Carne moída refogada, Temperos.",
            preparation: "1. Faça um purê com a mandioca cozida (sem o pavio). 2. Misture com ovo e farinha de milho até formar massa. 3. Abra a massa, recheie com a carne, feche como pastel e frite em óleo quente."
        },
        "Payagua Mascada": {
            ingredients: "Mandioca, Carne moída, Cebolinha, Alho, Cominho, Sal.",
            preparation: "1. Misture purê de mandioca com carne moída (pode ser crua ou cozida, dependendo da tradição) e temperos. 2. Forme discos parecidos com hambúrgueres. 3. Frite em pouco óleo até dourar bem dos dois lados."
        },
        "Bife Koygua": {
            ingredients: "Bifes de carne macia, Muita cebola, Alho, Ovos, Temperos.",
            preparation: "1. Frite os bifes e reserve. 2. Na mesma panela, refogue as cebolas em rodelas até ficarem transparentes. 3. Volte os bifes para a panela, cubra com as cebolas. 4. Quebre os ovos por cima e tampe para cozinhar no vapor."
        },
        "Kiveve": {
            ingredients: "Abóbora (Andai), Farinha de milho, Queijo, Açúcar, Leite.",
            preparation: "1. Cozinhe a abóbora até desmanchar. 2. Faça um purê. 3. Leve ao fogo, adicione farinha de milho dissolvida em um pouco de leite. 4. Cozinhe mexendo sempre até engrossar. 5. Adicione queijo e sirva."
        },
        "Tereré": {
            ingredients: "Erva-mate grossa, Água gelada, Yuyos (ervas medicinais: hortelã, capim-limão, etc).",
            preparation: "1. Coloque a erva na guampa (copo). 2. Incline para deixar a erva de um lado. 3. Coloque a bomba. 4. Sirva com água bem gelada misturada com os yuyos amassados."
        }
    };

    // Event Delegation para abrir o Modal (funciona para receitas existentes e novas)
    recipeGrid.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-recipe')) {
            const card = e.target.closest('.card');
            const title = card.querySelector('h3').innerText;
            const imgSrc = card.querySelector('img').src;
            
            // Buscar dados na "base de dados" ou usar info do card se for novo
            // Usamos dataset.preparation para leer lo que guardamos en las recetas nuevas
            const recipeInfo = recipesData[title] || {
                ingredients: card.querySelector('p').innerText.replace('Ingredientes:', ''),
                preparation: card.dataset.preparation || "Instruções não disponíveis."
            };

            // Preencher Modal
            document.getElementById('modal-title').innerText = title;
            document.getElementById('modal-image').src = imgSrc;
            document.getElementById('modal-ingredients').innerText = recipeInfo.ingredients;
            document.getElementById('modal-preparation').innerText = recipeInfo.preparation;

            // Mostrar Modal
            modal.style.display = "block";
        }
    });

    // Fechar Modal
    closeBtn.addEventListener('click', () => {
        modal.style.display = "none";
    });

    window.addEventListener('click', (e) => {
        if (e.target == modal) {
            modal.style.display = "none";
        }
    });

    form.addEventListener('submit', function(e) {
        e.preventDefault(); // Evita que la página se recargue

        // 1. Obtener valores del formulario
        const title = document.getElementById('title').value;
        const ingredients = document.getElementById('ingredients').value;
        const preparation = document.getElementById('preparation').value;
        const imageInput = document.getElementById('image');
        
        // Validación básica
        if (imageInput.files && imageInput.files[0]) {
            const reader = new FileReader();

            // 2. Leer la imagen seleccionada
            reader.onload = function(e) {
                const imageUrl = e.target.result; // Esto convierte la imagen a base64 para mostrarla

                // 3. Crear la nueva tarjeta HTML
                const newCard = document.createElement('article');
                newCard.classList.add('card');

                // Guardamos la preparación en un atributo invisible (dataset) para usarlo en el modal
                newCard.dataset.preparation = preparation;

                // Animación simple de entrada
                newCard.style.animation = "fadeIn 0.5s ease";

                newCard.innerHTML = `
                    <img src="${imageUrl}" alt="${title}">
                    <div class="card-content">
                        <h3>${title}</h3>
                        <p><strong>Ingredientes:</strong> ${ingredients}</p>
                        <button class="btn-recipe">Ver Receita</button>
                    </div>
                `;

                // 4. Agregar la tarjeta al inicio de la cuadrícula
                recipeGrid.prepend(newCard);

                // 5. Limpiar el formulario y dar feedback
                form.reset();
                alert('Receita enviada com sucesso! (Simulação)');
            }

            reader.readAsDataURL(imageInput.files[0]);
        }
    });
});

// Agregar animación CSS dinámicamente para las nuevas tarjetas
const styleSheet = document.createElement("style");
styleSheet.innerText = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }
`;
document.head.appendChild(styleSheet);
