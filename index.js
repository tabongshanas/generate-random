function mapper(surface, length) {
  let result = "";
  for (let i = 0; i < length; i++) {
    result += surface.charAt(Math.floor(Math.random() * surface.length));
  }

  return result;
}

const random = {
  numbers: function (length) {
    const numbers = "1234567890";

    const result = mapper(numbers, length);

    return result;
  },

  letters: function (length) {
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    const result = mapper(letters, length);

    return result;
  },

  mix: function (length) {
    const surface =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz1234567890";

    const result = mapper(surface, length);

    return result;
  },
};


module.exports = random;
