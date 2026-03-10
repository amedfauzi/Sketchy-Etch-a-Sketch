function createTile() {
    const tile = document.createElement('div');
    tile.classList.add('tile');
    tile.style.cssText = `
    width: 20px;
    height: 20px;
    background-color: red;
    border: 1px solid green;
    `;

    const container = document.querySelector('.container');

    for (let i = 0; i < 256; i++) {
        container.appendChild(tile.cloneNode());
    }
}

createTile();