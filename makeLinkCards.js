function buildLinkCards(links, containerElement) {
    if (!links || links.length === 0) return;
    let html = '<div class="link-cards-grid">';
    links.forEach(link => {
        const imageHtml = link.image ? `<div class="link-card-image-wrap"><img src="${link.image}" alt="${link.title}" class="link-card-image"></div>` : '';
        html += 
            `<a href="${link.url}" target="_blank" class="link-card">
                ${imageHtml}
                <h3>${link.title}</h3>
                <p>${link.description}</p>
            </a>`;
    });
    html += '</div>';
    containerElement.innerHTML += html;
}


// autoload for shuk
document.addEventListener("DOMContentLoaded", function() {
    const merchContainer = document.getElementById('merch-container');
    if (merchContainer) {
        fetch('./cardData.json').then(response => response.json())
        .then(data => {
            if (data.merch && data.merch.links) {
                buildLinkCards(data.merch.links, merchContainer);
            }
        })
        .catch(error => console.error("merch isnt loading", error));
    }
});