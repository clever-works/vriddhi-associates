/**
 * Validation rules for the contact form.
 *
 * Each check returns an error message to show under the field,
 * or an empty string when the value is fine.
 */

/**
 * Turns any common way of writing an Indian mobile number into its 10 digits.
 * Accepts e.g. "9840197891", "98401 97891", "+91 98401-97891", "09840197891".
 * Returns "" if it is not a valid Indian mobile number.
 */
export function toIndianMobileDigits(value: string): string {
  let digits = value.replace(/[\s\-().]/g, "");
  if (digits.startsWith("+91")) digits = digits.slice(3);
  else if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);

  // Indian mobile numbers are 10 digits and start with 6, 7, 8 or 9
  return /^[6-9]\d{9}$/.test(digits) ? digits : "";
}

/** "9840197891" → "+91 98401 97891" (the format used in the enquiry email). */
export function formatIndianMobile(digits: string): string {
  return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
}

export function checkName(value: string): string {
  const name = value.trim();
  if (!name) return "Please enter your name.";
  if (name.length < 2) return "Name must be at least 2 letters.";
  if (!/^[A-Za-z][A-Za-z .'-]*$/.test(name)) {
    return "Name can only contain letters, spaces, dots and hyphens.";
  }
  return "";
}

export function checkMobile(value: string): string {
  if (!value.trim()) return "Please enter your mobile number.";
  if (!toIndianMobileDigits(value)) {
    return "Enter a valid 10-digit Indian mobile number starting with 6, 7, 8 or 9.";
  }
  return "";
}

export function checkEmail(value: string): string {
  const email = value.trim();
  if (!email) return "Please enter your email address.";
  if (!/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(email)) {
    return "Enter a valid email address, like name@example.com.";
  }
  return "";
}

export function checkService(value: string): string {
  return value ? "" : "Please choose the service you need.";
}

export function checkMessage(value: string): string {
  const message = value.trim();
  if (!message) return "Please tell us a little about what you need.";
  if (message.length < 10) return "Please write at least 10 characters.";
  return "";
}
