// 1. Привяжите всем инпутам следующее событие - потеря фокуса каждый инпут 
// выводит свое value в параграф с id="test»

// 2. Даны инпуты. Сделайте так,
// чтобы все инпуты потери фокуса проверяли свое содержимое на правильное количество символов.
// Сколько символов должно быть в инпуте, указывается в атрибуте data-length.
// Если вбито правильное количество, то граница инпута становится зеленой, если неправильная - красной.
/*
window.addEventListener('DOMContentLoaded', () => {
    let inputs = document.querySelectorAll('input')
    let p = document.querySelector('#test')
    let dataLength = 3;
    inputs.forEach(element => {
        element.setAttribute('data-length', dataLength)
        element.addEventListener('blur', () => {
            debugger
            p.innerText += element.value;
            if (parseInt(element.getAttribute('data-length')) === element.value.length) {
                element.classList.toggle('green-border')
            } else {
                element.classList.toggle('red-border')
            }
        })
    });


})
    

window.addEventListener('DOMContentLoaded', () => {

    let firstName = document.querySelector('#firstName')
    let lastName = document.querySelector('#lastName')
    let phone = document.querySelector('#phone')
    let email = document.querySelector('#email')
    let submitBtn = document.querySelector('button')
    let patternForNames = /[А-я]/
    let patternForPhone = /\+380\d\d [0-9]{3} [0-9]{2} [0-9]{2} [0-9]{2}/
    let patternForEmail = /[A-z\.\_]@[a-z].[a-z]/

    firstName.addEventListener('blur', () => {
        if (checkPattern(firstName, patternForNames)) {
            document.querySelector('#firstNameIcon').innerText = '✅'
        } else {
            document.querySelector('#firstNameIcon').innerText = '❌'
        }
    })
    lastName.addEventListener('blur', () => {
        if (checkPattern(lastName, patternForNames)) {
            document.querySelector('#lastNameIcon').innerText += '✅'
        } else {
            document.querySelector('#lastNameIcon').innerText += '❌'
        }
    })
    phone.addEventListener('blur', () => {
        if (checkPattern(phone, patternForPhone)) {
            document.querySelector('#phoneIcon').innerText += '✅'
        } else {
            document.querySelector('#phoneIcon').innerText += '❌'
        }
    })
    email.addEventListener('blur', () => {
        if (checkPattern(email, patternForEmail)) {
            document.querySelector('#emailIcon').innerText += '✅'
        } else {
            document.querySelector('#emailIcon').innerText += '❌'
        }
    })

    submitBtn.addEventListener('click', (e) => {
    let inputs = document.querySelectorAll('input');

    for (const el of inputs) {
        if (!checkPattern(el)) {
            e.preventDefault();
            break;
        }
    }
});

    function checkPattern(input) {
        switch (input.getAttribute('id')) {
            case 'firstName':
                return input.value.match(patternForNames);
            case 'lastName':
                return input.value.match(patternForNames);
            case 'phone':
                return input.value.match(patternForPhone);
            case 'email':
                return input.value.match(patternForEmail);
        }
    }


})

*/

window.addEventListener('DOMContentLoaded', () => {
    let input = document.querySelector('.price-widget input')
    input.addEventListener('focus', () => {
        input.classList.toggle('green-border')
    })


    input.addEventListener('blur', () => {
        debugger

        if (parseFloat(input.value) > 0) {
            input.classList.toggle('green-border')
            const span = document.createElement('span')
            span.innerText = input.value
            const delBtn = document.createElement('button')
            delBtn.classList.add("remove-btn")
            delBtn.innerText = 'X'
            delBtn.addEventListener('click', () => {
                let spanToDel = document.querySelector('.price-display span')
                let btnToDel = document.querySelector('.price-display button')
                spanToDel.remove();
                btnToDel.remove();
            })
            const display = document.querySelector('.price-display')
            display.append(span, delBtn)
        } else {
            const spanError = document.querySelector('.error-message span')
            spanError.innerText = 'Please enter correct price'
            input.classList.toggle('red-border');
        }
    })


})