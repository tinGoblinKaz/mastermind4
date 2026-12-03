const images = {
  slime: require('../../assets/images/slime.png'),
  arqueira: require('../../assets/images/arqueira.png'),
  cavaleiro: require('../../assets/images/cavaleiro.png'),
  guerreira: require('../../assets/images/guerreira.png'),
  vampira: require('../../assets/images/vampira.png'),
  espadachim: require('../../assets/images/espadachim.png'),
  necromante: require('../../assets/images/necromante.png'),
};
export const characterImage = key => images[key] ?? images.slime;
