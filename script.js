let currentCategory = '';

function showJurisdicionalMessage() {
    const msg = document.getElementById('msg-jurisdicional');
    if (msg) {
        msg.style.display = 'block';
        setTimeout(() => {
            msg.style.display = 'none';
        }, 5000);
    }
}

function showSubcategories(category) {
    currentCategory = category;
    
    const msg = document.getElementById('msg-jurisdicional');
    if (msg) {
        msg.style.display = 'none';
    }
    
    document.getElementById('category-selection').style.display = 'none';
    document.getElementById('units-container').style.display = 'none';

    document.getElementById('subcategories-admin').style.display = (category === 'admin') ? 'block' : 'none';
    document.getElementById('subcategories-juris').style.display = (category === 'juris') ? 'block' : 'none';
}

function showUnits(subcategory) {
    document.getElementById('subcategories-admin').style.display = 'none';
    document.getElementById('subcategories-juris').style.display = 'none';
    
    document.getElementById('units-container').style.display = 'block';

    const btnVoltar = document.getElementById('btn-voltar-sub');
    btnVoltar.setAttribute('onclick', `showSubcategories('${currentCategory}')`);

    const cards = document.querySelectorAll('.card-link');
    cards.forEach(card => {
        if (card.getAttribute('data-subcategory') === subcategory) {
            card.style.display = '';
            card.classList.add('active-subcategory');
        } else {
            card.style.display = 'none';
            card.classList.remove('active-subcategory');
        }
    });
    
    const searchInput = document.getElementById('busca-unidade');
    if (searchInput) searchInput.value = '';
}

function showCategories() {
    document.getElementById('category-selection').style.display = 'grid';
    document.getElementById('subcategories-admin').style.display = 'none';
    document.getElementById('subcategories-juris').style.display = 'none';
    document.getElementById('units-container').style.display = 'none';
    
    const msg = document.getElementById('msg-jurisdicional');
    if (msg) {
        msg.style.display = 'none';
    }
}

document.addEventListener("DOMContentLoaded", () => {
    
    const sections = document.querySelectorAll('.content-section');
    
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    });

    setTimeout(() => {
        sections.forEach((section, index) => {
            setTimeout(() => {
                section.style.opacity = '1';
            }, index * 200);
        });
    }, 100);

    const diagramIframe = document.querySelector('.diagrams-embed iframe');
    if (diagramIframe) {
        diagramIframe.addEventListener('load', function() {
            console.log("Árvore de Macroprocessos carregada.");
        });
    }

    const searchInput = document.getElementById('busca-unidade');
    
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const filter = this.value.toLowerCase().trim();
            const cards = document.querySelectorAll('.card-link.active-subcategory'); 

            cards.forEach(link => {
                const text = link.innerText.toLowerCase();
                
                if (text.includes(filter)) {
                    link.style.display = ''; 
                } else {
                    link.style.display = 'none'; 
                }
            });
        });
    }
});