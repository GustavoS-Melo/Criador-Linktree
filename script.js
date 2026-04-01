// pegando os elementos do documento
const inputName = document.querySelector('#input-name');
const inputBio = document.querySelector('#input-bio');
const inputBgColor = document.querySelector('#input-bg-color');
const btnLink = document.querySelector('#add-link');

const phonePreview = document.querySelector('#phone-preview');

const previewName = document.querySelector('#preview-name');
const previewBio = document.querySelector('#preview-bio');
const previewLinks = document.querySelector('#preview-links');

inputName.addEventListener('input', () =>{
    if (inputName.value === ''){
        previewName.textContent = 'Seu nome'
        return;
    }
    previewName.textContent = inputName.value;
});

inputBio.addEventListener('input', () =>{
    if (inputBio.value === ''){
        previewBio.textContent = 'Sua bio aparecerá aqui ...'
        return;
    }
    previewBio.textContent = inputBio.value;
});

inputBgColor.addEventListener('input', () =>{
    phonePreview.style.backgroundColor = inputBgColor.value;
});

btnLink.addEventListener('click', () =>{
    const newLink = document.createElement('a');
    newLink.classList.add('link-button')
    newLink.textContent = 'Link criado';
    previewLinks.appendChild(newLink);

});