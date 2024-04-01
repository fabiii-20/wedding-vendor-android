export const emailIsValid = (email) => {
  const validEmailRegex =
    /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;

  return email.match(validEmailRegex);
};

export const passwordIsValid = (password) => {
  const passwordRegex = new RegExp(
    "^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.{7,})"
  );

  return password.match(passwordRegex);
};

export const confirmPasswordIsValid = (confirmPassword, password) => {
  return confirmPassword === password;
};

export const notEmptyIsValid = (...inputs) => {
  for (let input of inputs) {
    if (
      input === null ||
      input === undefined ||
      typeof input !== "string" ||
      input.trim() === ""
    ) {
      return false; // If input is null, undefined, not a string, or empty after trimming, return false
    }
  }
  return true; // All inputs are valid
};
