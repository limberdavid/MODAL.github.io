const body = document.body;
const modals = document.querySelectorAll('.modal');
const triggers = document.querySelectorAll('[data-modal]');
const toast = document.getElementById('toast');

function showToast(msg){
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(()=>toast.classList.remove('show'),2500);
}

function openModal(id){
    document.getElementById(id).classList.add('active');
    body.classList.add('modal-open');
}

function closeAll(){
    modals.forEach(m => m.classList.remove('active'));
    body.classList.remove('modal-open');
}

triggers.forEach(btn=>{
    btn.onclick = ()=> openModal(btn.dataset.modal);
});

modals.forEach(modal=>{
    modal.querySelector('.overlay').onclick = closeAll;
    modal.querySelector('.close').onclick = closeAll;

    const cancel = modal.querySelector('.close-btn');
    if(cancel) cancel.onclick = closeAll;
});

document.addEventListener('keydown', e=>{
    if(e.key === 'Escape') closeAll();
});

/* BOTONES */
document.getElementById('helpBtn').onclick = ()=> showToast('Centro de ayuda');
document.getElementById('notifyBtn').onclick = ()=> showToast('Sin notificaciones');
document.getElementById('profileBtn').onclick = ()=> showToast('Perfil LIMBER');

/* FORM */
document.getElementById('contactForm').onsubmit = e=>{
    e.preventDefault();
    showToast('Mensaje enviado');
    closeAll();
    e.target.reset();
};

/* CONFIRM */
document.querySelector('.confirm').onclick = ()=>{
    showToast('Acción confirmada');
    closeAll();
};
