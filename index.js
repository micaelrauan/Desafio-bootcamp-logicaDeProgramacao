const readline = require("readline");

const lerheroi = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// heroi
const heroi = {
  nome: "",
  xp: 0,
  classe: "",
  nivel: 0,
};

const Classes = [
  { nivel: 1, name: "Ferro" },
  { nivel: 2, name: "Bronze" },
  { nivel: 3, name: "Prata" },
  { nivel: 4, name: "Ouro" },
  { nivel: 5, name: "platina" },
  { nivel: 6, name: "Ascedente" },
  { nivel: 7, name: "Imortal" },
  { nivel: 8, name: "Radiante" },
];

lerheroi.question("Qual o nome do heroi? ", (resposta) => {
  heroi.nome = resposta;
  lerheroi.question("Qual o xp do heroi? ", (resposta) => {
    heroi.xp = resposta;

    calcularnivel();
  });
});

function calcularnivel() {
  if (heroi.xp <= 1000) {
    heroi.classe = Classes[0].name; // Classe ferro - nivel 1
    heroi.nivel = Classes[0].nivel;
  } else if (heroi.xp >= 1001 && heroi.xp <= 2000) {
    heroi.classe = Classes[1].name; // Classe bronze - nivel 2
    heroi.nivel = Classes[1].nivel;
  } else if (heroi.xp >= 2001 && heroi.xp <= 5000) {
    heroi.classe = Classes[2].name; // Classe prata - nivel 3
    heroi.nivel = Classes[2].nivel;
  } else if (heroi.xp >= 5001 && heroi.xp <= 7000) {
    heroi.classe = Classes[3].name; // Classe ouro - nivel 4
    heroi.nivel = Classes[3].nivel;
  } else if (heroi.xp >= 7001 && heroi.xp <= 8000) {
    heroi.classe = Classes[4].name; // Classe platina - nivel 5
    heroi.nivel = Classes[4].nivel;
  } else if (heroi.xp >= 8001 && heroi.xp <= 9000) {
    heroi.classe = Classes[5].name; // Classe ascendente - nivel 6
    heroi.nivel = Classes[5].nivel;
  } else if (heroi.xp >= 9001 && heroi.xp <= 10000) {
    heroi.classe = Classes[6].name; // Classe imortal - nivel 7
    heroi.nivel = Classes[6].nivel;
  } else if (heroi.xp >= 10001) {
    heroi.classe = Classes[7].name; // Classe radiante - nivel 8
    heroi.nivel = Classes[7].nivel;
  }

  console.log(
    `O heroi ${heroi.nome} tem ${heroi.xp} xp e pertence a classe ${heroi.classe} com nivel ${heroi.nivel}`
  );
}
