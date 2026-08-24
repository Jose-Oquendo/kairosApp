const hashPasswordNative = async (text) => {
  // Convertir el texto a un Buffer de bytes
  const encoder = new TextEncoder();
  const data = encoder.encode(text);

  // Calcular el hash SHA-256
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);

  // Convertir el buffer a string Hexadecimal
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");

  return hashHex;
};

export default hashPasswordNative;
