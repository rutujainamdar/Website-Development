function getHistory() {
  return document.getElementById("history-value").innerText;
}

function printHistory(num) {
  document.getElementById("history-value").innerText = num;
}

function getOutput() {
  return document.getElementById("output-value").innerText;
}

function printOutput(num) {
  if (num == "") {
    document.getElementById("output-value").innerText = num;
  } else {
    document.getElementById("output-value").innerText = getFormattedNumber(num);
  }
}

//format the number with commas and return it as a string 10000 => 10,000
function getFormattedNumber(num) {
  if (num == "-") {
    return "";
  }
  //convert number to string and format it with commas
  var n = Number(num);

  //toLocaleString() method converts a number into a string, using local language format.
  // In this case, we are using "en" for English.
  var value = n.toLocaleString("en");
  return value;
}

//remove commas from the number string and convert it back to a number
function reverseNumberFormat(num) {
  return Number(num.replace(/,/g, ""));
}

//add event listeners to the operator buttons
var operator = document.getElementsByClassName("operator");

for (var i = 0; i < operator.length; i++) {
  operator[i].addEventListener("click", function () {
    if (this.id == "clear") {
      printHistory("");
      printOutput("");
    } else if (this.id == "backspace") {
      //get the current output value, remove the last character, and print the new output value
      var output = reverseNumberFormat(getOutput()).toString();

      if (output) {
        //remove the last character from the output string because the backspace button was clicked
        output = output.substr(0, output.length - 1);
        printOutput(output);
      }
    } else {
      //if any other operator button is clicked, get the current output and history values
      var output = getOutput();
      var history = getHistory();
      //if output is empty and history is not empty, remove the last character from history
      if (output == "" && history != "") {
        if (isNaN(history[history.length - 1])) {
          history = history.substr(0, history.length - 1);
        }
      }

      //if output is not empty or history is not empty, evaluate the expression and print the result
      if (output != "" || history != "") {
        //if output is not empty, remove commas from the output string and convert it back to a number
        output = output == "" ? output : reverseNumberFormat(output);
        history = history + output;

        //if the equals button is clicked, evaluate the expression and print the result
        if (this.id == "=") {
          var result = eval(history);
          printOutput(result);
          printHistory("");
        } else {
          //if the operator button is clicked, add the operator to the history string and print it
          history = history + this.id;
          printHistory(history);
          printOutput("");
        }
      }
    }
  });
}
var number = document.getElementsByClassName("number");
for (var i = 0; i < number.length; i++) {
  number[i].addEventListener("click", function () {
    var output = reverseNumberFormat(getOutput());
    if (output != NaN) {
      //if output is a number
      output = output + this.id;
      printOutput(output);
    }
  });
}
