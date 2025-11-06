export function highlightCell(row: number, col: number, color: string): void {
    const cell = document.querySelector(`.dp-cell[data-row="${row}"][data-col="${col}"]`);
    if (cell) {
        const el = cell as HTMLElement;
        el.classList.add('highlight');
        el.style.backgroundColor = color;
    }
}

export function animateTransition(element: HTMLElement, animationClass: string): void {
    element.classList.add(animationClass);
    element.addEventListener('animationend', () => {
        element.classList.remove(animationClass);
    }, { once: true });
}

export function showTooltip(message: string, x: number, y: number): void {
    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip';
    tooltip.innerText = message;
    tooltip.style.left = `${x}px`;
    tooltip.style.top = `${y}px`;
    document.body.appendChild(tooltip);
    
    setTimeout(() => {
        tooltip.remove();
    }, 2000);
}
