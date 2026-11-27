
var display = document.getElementById("display");

function addValue(value) {

    if (display.value == "0") {
        display.value = value;
    }
    else {
        display.value = display.value + value;
    }

}

function clearDisplay() {
    display.value = "0";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);

    if (display.value == "") {
        display.value = "0";
    }
}

function calculate() {

    try {

        if (display.value.includes("/0")) {
            display.value = "Cannot divide by zero";
        }
        else {
            display.value = eval(display.value);
        }

    }
    catch {
        display.value = "Invalid Input";
    }

}
