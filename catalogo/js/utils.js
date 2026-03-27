export function getYouTubeId(url) {
    if (!url) return "7RUA0IOfar8";
    if (url.includes('v=')) {
        return url.split('v=')[1].split('&')[0];
    }
    return url.split('/').pop();
}

export function getRandomMatchScore() {
    return Math.floor(Math.random() * 20 + 80);
}

export function getRandomDuration(hasProgress) {
    return hasProgress ? '10 temporadas' : '2h ' + Math.floor(Math.random() * 59) + 'm';
}

export function getRandomAgeBadge() {
    return Math.random() > 0.5 ? { text: 'A16', class: 'red-accent' } : { text: '16', class: '' };
}

export function calcularDiasFaltantes(dataLancamento) {
    const dataAtual = new Date();
    const dataEstreia = new Date(`${dataLancamento}T00:00:00`);
    
    dataAtual.setHours(0, 0, 0, 0);

    const diferencaTempo = dataEstreia.getTime() - dataAtual.getTime();
    const diferencaDias = Math.ceil(diferencaTempo / (1000 * 3600 * 24));

    if (diferencaDias > 1) {
        return `Faltam ${diferencaDias} dias`;
    } else if (diferencaDias === 1) {
        return "Estreia amanhã!";
    } else if (diferencaDias === 0) {
        return "Estreia hoje!";
    } else {
        return "Já disponível";
    }
}