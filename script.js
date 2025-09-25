let Display = document.getElementById("Display")

function AddToDisplay (input) {
    Display.value += input;
}

function Clear() {
    Display.value = "";
}

function calculate() {
 try{   Display.value = eval(Display.value)
}
 catch(error) {
    Display.value = "Error"
 }
}


(function($) {
    $.fn.HighlightMe = function(Options) {
        var Settings = $.extend ({
            Background: "White",
            opacity: "20px",
            Text_align: "center"
        },Options)
 return this.each (
 function(){
    $(this).css({
        "Backgroundcolor": Settings.BackgroundColor,
        "Opacity": Settings.Opacity,
        "Text-align": Settings.BackgroundColor

    });
 });
}}) (Jquery);
