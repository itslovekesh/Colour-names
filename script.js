const buttons = document.querySelectorAll('.button');
const body = document.querySelector('body');
const currentColorText = document.getElementById('current-color');

buttons.forEach(function (button) {
  button.addEventListener('click', function (e) {
    const color = e.target.id;
      body.style.backgroundColor = 'white';
    
      body.style.backgroundColor = color;
     currentColorText.textContent = 'Current Color: ' + color;
  });
});

