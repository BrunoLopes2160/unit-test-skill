// Validação de CPF. Função pura com muitas bordas (formatação, dígitos repetidos, DV).

function isValidCpf(input) {
  if (typeof input !== "string") return false;
  const digits = input.replace(/[.\-\s]/g, "");
  if (!/^\d{11}$/.test(digits)) return false;
  if (/^(\d)\1{10}$/.test(digits)) return false;

  const checkDigit = (len) => {
    let sum = 0;
    for (let i = 0; i < len; i++) sum += Number(digits[i]) * (len + 1 - i);
    const rest = (sum * 10) % 11;
    return rest === 10 ? 0 : rest;
  };

  return checkDigit(9) === Number(digits[9]) && checkDigit(10) === Number(digits[10]);
}

module.exports = { isValidCpf };
