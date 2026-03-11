function createTile() {
    const tile = document.createElement('div');
    tile.classList.add('tile');

    const container = document.querySelector('.container');
    for (let i = 0; i < 256; i++) {
        container.appendChild(tile.cloneNode());
    }

    const tiles = document.querySelectorAll('.tile');
    tiles.forEach(tile => {
        tile.addEventListener('mouseover', () => {
            tile.classList.add('hovered');
        })
    })
}

createTile();