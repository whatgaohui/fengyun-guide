const input=document.getElementById('search'),results=document.getElementById('results');
input.addEventListener('input',()=>{results.replaceChildren();const q=input.value.trim().toLocaleLowerCase();if(!q)return;const matches=window.BOOK_SEARCH.filter(s=>s.text.toLocaleLowerCase().includes(q));const info=document.createElement('li');info.textContent=matches.length?'找到 '+matches.length+' 节':'没有找到，试试“礼盒”“银行”或“弓手”';results.append(info);for(const s of matches){const li=document.createElement('li'),a=document.createElement('a'),small=document.createElement('small');a.href=s.url;a.textContent=s.title;small.textContent=s.chapter;a.append(small);li.append(a);results.append(li)}});

const trackCredits = document.querySelector('#tracks');
if (trackCredits) {
    const showCredits = () => {
        if (location.hash === '#tracks') trackCredits.open = true;
    };
    showCredits();
    window.addEventListener('hashchange', showCredits);
}
const player = document.querySelector('#preview-audio');
if (player) {
    const buttons = [...document.querySelectorAll('[data-clip]')];
    const announcement = document.querySelector('#now-playing');
    for (const button of buttons) {
        button.addEventListener('click', async () => {
            const current = button.getAttribute('aria-pressed') === 'true';
            if (current && !player.paused) {
                player.pause();
                return;
            }
            if (!current) {
                for (const other of buttons) other.setAttribute('aria-pressed', String(other === button));
                player.src = button.dataset.clip;
                announcement.textContent = button.dataset.title;
            }
            try {
                await player.play();
            } catch (error) {
                if (error.name !== 'AbortError') announcement.textContent = '无法播放，请检查试听文件。';
            }
        });
    }
}
const menu = document.querySelector('#menu');
const drawer = document.querySelector('aside');
const mobile = window.matchMedia('(max-width:800px)');
function closeDrawer() {
    document.body.classList.remove('drawer-open');
    menu.setAttribute('aria-expanded', String(!mobile.matches && !document.body.classList.contains('nav-collapsed')));
}
menu.addEventListener('click', () => {
    const opened = mobile.matches
        ? document.body.classList.toggle('drawer-open')
        : !document.body.classList.toggle('nav-collapsed');
    menu.setAttribute('aria-expanded', String(opened));
    if (mobile.matches && opened) document.querySelector('#drawer-close').focus();
});
for (const button of document.querySelectorAll('#drawer-shade,#drawer-close')) {
    button.addEventListener('click', () => { closeDrawer(); menu.focus(); });
}
document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
        closeDrawer();
        results.replaceChildren();
        menu.focus();
    }
    if (event.key === 'Tab' && mobile.matches && document.body.classList.contains('drawer-open')) {
        const nodes = [...drawer.querySelectorAll('button,summary,a')].filter(node => node.getClientRects().length);
        if (event.shiftKey && document.activeElement === nodes[0]) { event.preventDefault(); nodes.at(-1).focus(); }
        else if (!event.shiftKey && document.activeElement === nodes.at(-1)) { event.preventDefault(); nodes[0].focus(); }
    }
});
mobile.addEventListener('change', closeDrawer);
closeDrawer();
// Native details retain keyboard and file:// support without a network library.
for (const group of document.querySelectorAll('.tree-group')) {
    const summary = group.querySelector('summary');
    summary.setAttribute('aria-expanded', String(group.open));
    group.addEventListener('toggle', () => summary.setAttribute('aria-expanded', String(group.open)));
}
for (const link of document.querySelectorAll('#tree a')) link.addEventListener('click', closeDrawer);
document.addEventListener('click', event => {
    if (!event.target.closest('.search-area')) results.replaceChildren();
});
