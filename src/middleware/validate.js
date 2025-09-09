import { NAME_REGEX, USERNAME_REGEX, PHONE_REGEX, EMAIL_REGEX } from '../utils/regex.js';

export function validateRegisterBody(body) {
  const errors = [];

  const name = (body.name || '').trim();
  const firstName = (body.firstName || '').trim();
  const secondName = (body.secondName || '').trim();
  const phone = (body.phone || '').trim();
  const email = (body.email || '').trim();
  const userName = (body.userName || '').trim();
  const password = (body.password || '');

  if (!name) errors.push('name es obligatorio');
  if (!firstName) errors.push('firstName es obligatorio');
  if (!phone) errors.push('phone es obligatorio');
  if (!userName) errors.push('userName es obligatorio');
  if (!password) errors.push('password es obligatorio');

  if (name && (!NAME_REGEX.test(name))) errors.push('name: only letters/spaces, máx 40');
  if (firstName && (!NAME_REGEX.test(firstName))) errors.push('firstName: only letters/spaces, máx 40');
  if (secondName && secondName.length > 0 && (!NAME_REGEX.test(secondName))) errors.push('secondName: only letters/spaces, máx 40');

  if (phone && !PHONE_REGEX.test(phone)) errors.push('phone: exactly 10 digits');

  if (email) {
    if (email.length > 40) errors.push('email: máx 40');
    if (!EMAIL_REGEX.test(email)) errors.push('email: invalid format');
  }

  if (userName && (!USERNAME_REGEX.test(userName) || userName.length > 30)) errors.push('userName: alphanumeric without specials,máx 30');

  if (password && (password.length < 6 || password.length > 20)) errors.push('password: between 6 and 20 characters');

  return { ok: errors.length === 0, errors, data: { name, firstName, secondName, phone, email, userName, password } };
}

export function validateLoginBody(body) {
  const errors = [];
  const userName = (body.userName || '').trim();
  const phone = (body.phone || '').trim();
  const password = (body.password || '');

  if (!userName && !phone) errors.push('Provides userName o phone');
  if (!password) errors.push('password it is obligatory');

  if (phone && !/^\d{10}$/.test(phone)) errors.push('phone: exactly 10 digits');
  if (userName && (!/^[A-Za-z0-9]{1,30}$/.test(userName))) errors.push('userName inválid');

  return { ok: errors.length === 0, errors, data: { userName, phone, password } };
}
