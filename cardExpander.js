//DOMContentLoaded prevents the interface from doing that little glitchy movement 
function createCards(cardSelector, overlayId, bodyId, closeSelector, dataKey) {
    document.addEventListener("DOMContentLoaded", function() {
        
        // const cards = document.querySelectorAll('.leadership-card');
        // const cardOverlay = document.getElementById('expanded-card-overlay');
        // const cardBody = document.getElementById('expanded-card-body');
        // const cardClose = document.querySelector('.expanded-card-close');
        const cards = document.querySelectorAll(cardSelector);
        const cardOverlay = document.getElementById(overlayId);
        const cardBody = document.getElementById(bodyId);
        const cardClose = document.querySelector(closeSelector);
        
        console.log("amt of leadership cards:", cards.length);
        
        // card content
        fetch('./cardData.json')
            .then(response => response.json())
            .then(data => {
                const cardContent = data[dataKey];
                
                // expand card when it's clicked
                cards.forEach(card => {
                    card.addEventListener('click', function() {
                        const cardType = this.id;
                        const content = cardContent[cardType];

                        cardBody.innerHTML = `<h2>${content.title}</h2>${content.content.join('')}`;

                        // if links exists make cards for them
                        if (content.links && content.links.length > 0) {
                            buildLinkCards(content.links, cardBody);
                        }
                        
                        cardOverlay.classList.add('active');
                        document.body.style.overflow = 'hidden'; // prevent bg scroll
                    });
                });

        })
        .catch(error => console.error("Card info isn't loading!!", error));
        

        cardClose.addEventListener('click', closeCard);
        
        // close if u click outside expanded card
        cardOverlay.addEventListener('click', function(e) {
            if (e.target === cardOverlay) {closeCard();}
        });
        
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && cardOverlay.classList.contains('active')) {
                closeCard();
            }
        });
        
        function closeCard() {
            cardOverlay.classList.remove('active');
            document.body.style.overflow = ''; // reallow scrolling
        }
        
        // console.log("Card overlay :", cardOverlay);
        // console.log("Card body:", cardBody);
    });
}