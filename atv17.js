function somaDivisivel(){
    var n1=Number(prompt("Digite o primeiro numero:"));
    var n2=Number(prompt("Digite o segundo numero:"));
    var n3=Number(prompt("Digite o terceiro numero:"));
    var soma=n1+n2+n3;
    document.writeln("Soma:" + soma + "<br>"); 
    if (soma %5 ===0){
        document.writeln("a soma é divisível por 5.");
    }
    else{
        document.writeln("a soma não é divisível por 5.");
    }

}
somaDivisivel();