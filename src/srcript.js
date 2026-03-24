const aluno1 = {
    nome: 'Zayn Malik',
    idade: 33,
    curso: 'Música',
    nota: 10
};

const aluno2 = {
    nome: 'Daniel Paz',
    idade: 28,
    curso: 'Gastronomia',
    nota: 6.5
};

const aluno3 = {
    nome:'Natasha Romanoff',
    idade: 26,
    curso: 'Relações Internacionais',
    nota: 9.5
}

const botao1 = document.querySelector('.zayn')
botao1.onclick = function(){
    if(aluno1.nota >= 7){
        alert("Parabéns!! " + "O aluno " + aluno1.nome + " do curso de " + aluno1.curso + " com a nota " + aluno1.nota + " está APROVADO :D" )
    } else{
       alert("Infelizmente " + "o aluno " + aluno1.nome + " do curso de " + aluno1.curso + " com a nota "+ aluno1.nota + " está REPROVADO :(")
    }
};

const botao2 = document.querySelector('.daniel')
botao2.onclick = function(){
    if(aluno2.nota >= 7){
        alert("Parabéns!! " + "O aluno " + aluno2.nome + " do curso de " + aluno2.curso + " com a nota " + aluno2.nota + " está APROVADO :D" )
    } else{
        alert("Infelizmente " + "o aluno " + aluno2.nome + " do curso de " + aluno2.curso + " com a nota "+ aluno2.nota + " está REPROVADO :(")
    }
};

const botao3 = document.querySelector('.natasha')
botao3.onclick = function(){
    if(aluno3.nota >= 7){
        alert("Parabéns!! " + "A aluna " + aluno3.nome + " do curso de " + aluno3.curso + " com a nota " + aluno3.nota + " está APROVADA :D" )
    } else{
        alert("Infelizmente " + "a aluna " + aluno3.nome + " do curso de " + aluno3.curso + " com a nota "+ aluno3.nota + " está REPROVADO :(")
    }
};

