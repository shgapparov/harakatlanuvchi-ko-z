window.addEventListener('mousemove', (e)=> {
    const kuzlar = document.querySelectorAll('.kuz')
    kuzlar.forEach(harBiri => {
        const urta = harBiri.getBoundingClientRect()
        const urtasiX = urta.left + urta.width/2;
        const urtasiY = urta.top + urta.height/2;

        const deltaX = -urtasiX + e.clientX;
        const deltaY = -urtasiY + e.clientY;
        const burchak = Math.atan2(deltaY, deltaX)
        const masofa = 30

        const harkatX = Math.cos(burchak) * masofa
        const harkatY = Math.sin(burchak) * masofa
        harBiri.style.transform = `translate(${harkatX}px,${harkatY}px)`

    });

})