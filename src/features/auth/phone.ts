/** Normalize Australian local numbers or an explicit international number to E.164. */
export function normalizePhone(input: string): string {
  const compact = input.replace(/[\s().-]/g, "");
  let value: string;
  if (compact.startsWith("+")) value = compact;
  else if (compact.startsWith("0")) value = `+61${compact.slice(1)}`;
  else if (compact.startsWith("61")) value = `+${compact}`;
  else throw new Error("Enter an Australian number or include its country code.");
  if (value.startsWith("+610")) value = `+61${value.slice(4)}`;
  if (!/^\+[1-9]\d{7,14}$/.test(value)) {
    throw new Error("Enter a valid phone number with its country code.");
  }
  return value;
}
