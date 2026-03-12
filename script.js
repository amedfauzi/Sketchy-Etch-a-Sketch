function createTile(size = 16) {
    const container = document.querySelector('.container');
    container.innerHTML = '';
    const tile = document.createElement('div');
    tile.classList.add('tile');
    tile.style.width = `${100  / size}%`;
    tile.style.aspectRatio = '1 / 1';

    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    tile.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;

    for (let i = 0; i < (size * size); i++) {
        container.appendChild(tile.cloneNode());
    }

    const tiles = document.querySelectorAll('.tile');
    tiles.forEach(tile => {
        tile.addEventListener('mouseover', () => {
            tile.style.opacity = parseFloat(tile.style.opacity || 0.1) + 0.1;
        })
    })


}

createTile();


const button = document.querySelector('.btn-change');
button.addEventListener('click', () => {
    const newSize = prompt('Enter new grid size (e.g., 16 for 16x16):');
    if (!isNaN(newSize) && newSize> 0 && newSize <= 100) {
        createTile(newSize);
    } else {
        alert('Please enter a valid number between 1 and 100.');
    }
});