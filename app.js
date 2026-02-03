const affichage= document.querySelector('.affichage');
const btns= document.querySelectorAll('button');
const input= document.querySelectorAll('input');
const infoTxt= document.querySelector('.info-txt');

const today= new Date();
const nextweek= new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);

let day=('0' + nextweek.getDate()).slice(-2);
let month=(('0') + (nextweek.getMonth() + 1)).slice(-2);
let year= nextweek.getFullYear();
document.querySelector('input[name="cookieExpire"]').value=`${year}-${month}-${day}`;

btns.forEach(btn =>{
    btn.addEventListener('click',actionBouton);
});

function actionBouton (e){
    e.preventDefault();

    const nom = document.querySelector('input[name="cookieName"]').value.trim();
    const valeur = document.querySelector('input[name="cookieValue"]').value;
    let dateInput = document.querySelector('input[name="cookieExpire"]').valueAsDate;

    if (!dateInput) {
        dateInput = new Date();
        dateInput.setDate(dateInput.getDate() + 7 );
    }
    const action = e.target.dataset.cookie;

    if(action === "creer"){
        creerCookie(nom,valeur,dateInput);
    }else {
        afficherCookies();
    }
}

function creerCookie(nom, valeur, exp){

    if(!nom){
        infoTxt.innerText= "Le nom est obligatoire";
        // dejaFait= false;
        return;
    }

    const data = {
        valeur: valeur,
        expire: exp.toISOString()
    };

    localStorage.setItem(nom, JSON.stringify(data));
    infoTxt.innerText= `Element "${nom}" cree`;
    afficherCookies();
}

function afficherCookies(){
    affichage.innerHTML= "";

    if(localStorage.length === 0){
        infoTxt.innerText = 'La liste de cookies est vide';
        return;
    }

    infoTxt.innerText = "Clique sur un element pour le supprimer";
    
    for (let i=0; i< localStorage.length; i++){
        const key = localStorage.key(i);
        const data = JSON.parse(localStorage.getItem(key));
        const dateExpire = new Date(data.expire);

        const li = document.createElement('li');
        li.textContent =`Nom : ${key} | Valeur : ${data.valeur} | Expire le : ${dateExpire.toLocaleDateString('fr-FR')}`;
        affichage.appendChild(li);

        li.addEventListener('click', () => {
            localStorage.removeItem(key);
            li.remove();
        });
    }
}

