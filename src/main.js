const display = document.querySelector("input");
const buttons = document.querySelectorAll("button");

let currentValue = "";   // ইনপুট জমা রাখবে
let memoryValue = 0;     // মেমরি ভ্যালু রাখবে

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const value = btn.textContent;

    // ------------------------
    // OFF / ON
    // ------------------------
    if (value === "OFF/ON") {
      if (display.disabled) {
        display.disabled = false;
        display.value = "";
        currentValue = "";
      } else {
        display.disabled = true;
        display.value = "";
        currentValue = "";
      }
    }

    // ------------------------
    // CLEAR
    // ------------------------
    else if (value === "CLEAR") {
      currentValue = "";
      display.value = "";
    }

    // ------------------------
    // EQUAL
    // ------------------------
    else if (value === "=") {
      try {
        currentValue = eval(currentValue).toString();
        display.value = currentValue;
      } catch {
        display.value = "Error";
        currentValue = "";
      }
    }

    // ------------------------
    // SQUARE ROOT
    // ------------------------
    else if (value === "√") {
      try {
        currentValue = Math.sqrt(eval(currentValue)).toString();
        display.value = currentValue;
      } catch {
        display.value = "Error";
        currentValue = "";
      }
    }

    // ------------------------
    // PERCENT
    // ------------------------
    else if (value === "%") {
      try {
        currentValue = (eval(currentValue) / 100).toString();
        display.value = currentValue;
      } catch {
        display.value = "Error";
        currentValue = "";
      }
    }

    // ------------------------
    // MEMORY FUNCTIONS
    // ------------------------
    else if (value === "M+") {
      memoryValue += Number(display.value || 0);
    } 
    else if (value === "M-") {
      memoryValue -= Number(display.value || 0);
    } 
    else if (value === "MC") {
      memoryValue = 0;
    } 
    else if (value === "MR") {
      currentValue = memoryValue.toString();
      display.value = currentValue;
    }

    // ------------------------
    // NORMAL INPUT
    // ------------------------
    else {
      currentValue += value;
      display.value = currentValue;
    }
  });
});