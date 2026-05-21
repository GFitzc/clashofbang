var age = 18
function changeAge(n){
    age += n
    if(age < 1) age = 1
    if(age > 120) age = 120
    document.getElementById('age-display').textContent = age
    setError('age', '')
    document.getElementById('age-ctrl').classList.remove('err')
}

function validateName(value){
    var trimmed = value.trim()
    if(trimmed.length === 0){
        return 'Name is required.'
    }
    if(trimmed.length < 3){
        return 'Name must be at least 3 characters.'
    }
    for(var i = 0; i < trimmed.length; i++){
        var code = trimmed.charCodeAt(i)
        var isUppercase = code >= 65 && code <= 90;
        var isLowercase = code >= 97 && code <= 122;
        var isSpace = trimmed[i] === ' '
        if(!isUppercase && !isLowercase && !isSpace){
        return 'Name must contain letters only.'
        }
    }
    return ''
}

function validateAge(val){
    if(val < 18){
        return 'You must atleast 18 years old to join.'
    }
    if(val > 100) {
        return 'Please enter a valid age.'
    }
    return '';
}

function validateEmail(value){
    var trimmed = value.trim()
    if(trimmed.length === 0){
        return 'Email is required.'
    }
    var atIndex = trimmed.indexOf('@');
    if(atIndex < 1){
        return 'Email must have characters before "@".'
    }
    var afterAt = trimmed.slice(atIndex + 1)
    if(afterAt.length === 0){
        return 'Email must have a domain after "@".'
    }
    return '';
}

function validateTroop(value){
    if(!value || value === '' || value === 'Favourite Troop'){
        return 'Please select your favourite troop.'
    }
    return ''
}
 
function validateGender(){
    var radios = document.querySelectorAll('input[name="gender"]')
    for(var i = 0; i < radios.length; i++){
        if (radios[i].checked){
        return '';
        }
    }
    return 'Please select your gender.'
}
 
function validateReason(value){
    var trimmed = value.trim()
    if(trimmed.length === 0){
        return 'Please share your reason for joining.'
    }
    if(trimmed.length < 7){
        return 'Reason must atleast 5 characters.'
    }
    return ''
}

function setError(fieldId, message){
    var errEl = document.getElementById('err-' + fieldId)
    if(errEl){
        errEl.textContent = message
    }
    
    if(fieldId !== 'age' && fieldId !== 'gender') {
        var inputEl = document.getElementById(fieldId)
        if (inputEl) {
        if(message.length > 0){
            inputEl.classList.add('err')
        }else{
            inputEl.classList.remove('err')
        }
        }
    }

    if(fieldId === 'age'){
        var ageCtrl = document.getElementById('age-ctrl');
        if(ageCtrl){
        if(message.length > 0){
            ageCtrl.classList.add('err');
        }else{
            ageCtrl.classList.remove('err');
        }
        }
    }
}

function submitForm(e){
    e.preventDefault()
    var name= document.getElementById('name').value;
    var email = document.getElementById('email').value;
    var troop = document.getElementById('troop').value;
    var reason = document.getElementById('reason').value;
    
    var nameErr = validateName(name);
    var ageErr = validateAge(age);
    var emailErr = validateEmail(email);
    var troopErr = validateTroop(troop);
    var genderErr = validateGender();
    var reasonErr = validateReason(reason);
    
    setError('name', nameErr);
    setError('age', ageErr);
    setError('email', emailErr);
    setError('troop', troopErr);
    setError('gender', genderErr);
    setError('reason', reasonErr);
    
    var hasError = nameErr || ageErr || emailErr || troopErr || genderErr || reasonErr;

    if(!hasError){
        alert('Registration successful! Welcome to the community!');
        name.value = ''
        age.value = ''
        email.value = ''
        troop.value = 'Favourite Troop'
        reason.value = ''
    }
}

document.addEventListener('DOMContentLoaded', function(){
    var form = document.getElementById('reg-form');
    if(form) form.addEventListener('submit', submitForm);
    var fields = ['name', 'email', 'troop', 'reason'];
    fields.forEach(function(id){
        var el = document.getElementById(id);
        if(el){
        el.addEventListener('input', function(){
            setError(id, '');
        });
        }
    });
 
    var radios = document.querySelectorAll('input[name="gender"]');
    radios.forEach(function(r){
        r.addEventListener('change', function() {
        setError('gender', '');
        });
    });
});

const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile');

hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
});