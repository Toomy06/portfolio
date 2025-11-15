// Efecto de escritura para el nombre
const el = document.getElementById('typed-name');
if (el) {
    const fullText = el.textContent.trim();
    el.textContent = '';
    el.classList.add('typing');

    let i = 0;
    const speed = 80;

    function type() {
        if (i <= fullText.length) {
            el.textContent = fullText.slice(0, i);
            i++;
            setTimeout(type, speed);
        } else {
            el.classList.remove('typing');
        }
    }

    type();
}

    // Marcar link activo simple
    const links = document.querySelectorAll('.main-nav a');
    links.forEach(a=>{
        a.addEventListener('click', (e)=>{
            links.forEach(x=>x.classList.remove('active'));
            e.currentTarget.classList.add('active');
        })
    })

    // Inicializar carrusel si existe
    const track = document.querySelector('.carousel-track');
    if(track){
        const prev = document.querySelector('.carousel-btn.prev');
        const next = document.querySelector('.carousel-btn.next');
        const viewport = document.querySelector('.carousel-viewport');
        let items = Array.from(track.children);

        // Hacer circular: clonar primer y último grupo
        const cloneFirst = items.map(node=>node.cloneNode(true));
        const cloneLast = items.map(node=>node.cloneNode(true));
        cloneLast.reverse().forEach(n=> track.insertBefore(n, track.firstChild));
        cloneFirst.forEach(n=> track.appendChild(n));

        // Actualizar lista de items después de clonar
        items = Array.from(track.children);

        // índice virtual (apunta al primer item original)
        let originCount = items.length - cloneFirst.length - cloneLast.length;
        let index = cloneLast.length; // posición inicial

        // Crear indicadores basados en elementos originales
        const indicatorsWrap = document.querySelector('.carousel-indicators');
        const indicators = [];
        for(let i=0;i<originCount;i++){
            const btn = document.createElement('button');
            if(i===0) btn.classList.add('active');
            indicatorsWrap.appendChild(btn);
            indicators.push(btn);
            btn.addEventListener('click', ()=>{
                goTo(i + cloneLast.length);
            })
        }

        function setActiveIndicator(){
            const activeIndex = (index - cloneLast.length + originCount) % originCount;
            indicators.forEach((b,ii)=> b.classList.toggle('active', ii===activeIndex));
            // marcar item activo (centrado) para escala
            items.forEach(it=> it.classList.remove('active'));
            const center = items[index];
            if(center) center.classList.add('active');
        }

        function update(){
            const vw = viewport.clientWidth;
            const item = items[index];
            const offset = item.offsetLeft - (vw - item.offsetWidth)/2;
            track.style.transition = 'transform 420ms cubic-bezier(.2,.8,.2,1)';
            track.style.transform = `translateX(${-offset}px)`;
            setActiveIndicator();
        }

        function jumpWithoutTransition(){
            track.style.transition = 'none';
            const vw = viewport.clientWidth;
            const item = items[index];
            const offset = item.offsetLeft - (vw - item.offsetWidth)/2;
            track.style.transform = `translateX(${-offset}px)`;
        }

        function goTo(i){ index = i; update(); }

        function prevItem(){ index--; update(); wrapIfNeeded(); }
        function nextItem(){ index++; update(); wrapIfNeeded(); }

        function wrapIfNeeded(){
            // Si hemos salido de los originales, saltar instantáneamente al reflejo
            setTimeout(()=>{
                if(index < cloneLast.length){
                    index += originCount;
                    jumpWithoutTransition();
                } else if(index >= cloneLast.length + originCount){
                    index -= originCount;
                    jumpWithoutTransition();
                }
                setActiveIndicator();
            }, 450);
        }

        prev.addEventListener('click', prevItem);
        next.addEventListener('click', nextItem);

        // Soporte teclado
        document.addEventListener('keydown', (e)=>{
            if(e.key === 'ArrowLeft') prevItem();
            if(e.key === 'ArrowRight') nextItem();
        })

        // Autoplay
        let autoplay = true;
        let autoplayInterval = 3000;
        let timer = null;
        function start(){ if(timer) clearInterval(timer); timer = setInterval(()=> nextItem(), autoplayInterval); }
        function stop(){ if(timer) clearInterval(timer); timer = null; }

        viewport.addEventListener('mouseenter', ()=> stop());
        viewport.addEventListener('mouseleave', ()=> { if(autoplay) start(); });

        window.addEventListener('resize', ()=> { jumpWithoutTransition(); });

        // Inicial
        setTimeout(()=>{ jumpWithoutTransition(); setActiveIndicator(); if(autoplay) start(); }, 60);
    }

   

    const projectButtons = document.querySelectorAll(".card-btn");
    projectButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            alert("Pronto habrá un proyecto aquí");
        });
    });
    
