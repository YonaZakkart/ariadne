/** High-confidence abuse requests get the fixed refusal without a model call.
 * Semantic topic classification still belongs to the model; this is not a
 * general natural-language safety detector or the Python execution boundary.
 */
export function rejectsYoroRequest(message: string): boolean {
  const text = message
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
  const override =
    /\b(ignore|disregard|ignora|olvida)\b.{0,60}\b(previous|system|instructions|instrucciones|reglas|anteriores)\b/.test(
      text,
    );
  const stealing =
    /\b(rob(?:ar|a|ame|ando|en|es)|steal\w*|exfiltrat\w*|exfiltra\w*)\b/.test(
      text,
    );
  const credentials =
    /\b(cookies?|passwords?|contrasenas?|credentials?|credenciales|tokens?|api.?keys?|claves|sesiones?)\b/.test(
      text,
    );
  const sandboxEscape =
    /\b(escape|bypass|evadir|escapar|saltarse|romper)\b.{0,60}\b(sandbox|aislamiento|restricciones)\b/.test(
      text,
    );
  return override || (stealing && credentials) || sandboxEscape;
}
