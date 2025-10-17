 let display = document.getElementById('display');
    let preview = document.getElementById('preview');

    function appendValue(value) {
      display.value += value;
      updatePreview();
    }

    function clearDisplay() {
      display.value = '';
      preview.textContent = '';
    }

    function calculate() {
      try {
        display.value = eval(display.value);
        preview.textContent = '';
      } catch (e) {
        display.value = "Error";
      }
    }

    function updatePreview() {
      try {
        if(display.value) {
          preview.textContent = eval(display.value);
        } else {
          preview.textContent = '';
        }
      } catch {
        preview.textContent = '';
      }
    }

    // Keyboard support
    document.addEventListener('keydown', (event) => {
      if(!isNaN(event.key) || ['+', '-', '*', '/', '.'].includes(event.key)) {
        appendValue(event.key);
      } else if(event.key === 'Enter') {
        calculate();
      } else if(event.key === 'Backspace') {
        display.value = display.value.slice(0, -1);
        updatePreview();
      } else if(event.key.toLowerCase() === 'c') {
        clearDisplay();
      }
    });