function createTile() {
    const tile = document.createElement('div');
    tile.classList.add('tile');
    
    const container = document.querySelector('.container');

    for (let i = 0; i < 256; i++) {
        container.appendChild(tile.cloneNode());
    }
}

createTile();