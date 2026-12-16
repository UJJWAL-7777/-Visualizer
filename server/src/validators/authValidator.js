const EMAIL_REGEX = /^\S+@\S+\.\S+$/;

export function validateRegister(body = {}) {
  const errors = [];
  const { name, email, password } = body;

  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    errors.push({ field: 'name', message: 'Name must be at least 2 characters long.' });
  } else if (name.trim().length > 60) {
    errors.push({ field: 'name', message: 'Name cannot exceed 60 characters.' });
  }

  if (!email || typeof email !== 'string' || !EMAIL_REGEX.test(email.trim())) {
    errors.push({ field: 'email', message: 'Please provide a valid email address.' });
  }

  if (!password || typeof password !== 'string' || password.length < 8) {
    errors.push({ field: 'password', message: 'Password must be at least 8 characters long.' });
  }

  return errors;
}

export function validateLogin(body = {}) {
  const errors = [];
  const { email, password } = body;

  if (!email || typeof email !== 'string' || !EMAIL_REGEX.test(email.trim())) {
    errors.push({ field: 'email', message: 'Please provide a valid email address.' });
  }

  if (!password || typeof password !== 'string' || password.length === 0) {
    errors.push({ field: 'password', message: 'Password is required.' });
  }

  return errors;
}

export function validateProfileUpdate(body = {}) {
  const errors = [];
  const { name, avatar } = body;

  if (name !== undefined) {
    if (typeof name !== 'string' || name.trim().length < 2 || name.trim().length > 60) {
      errors.push({ field: 'name', message: 'Name must be between 2 and 60 characters.' });
    }
  }

  if (avatar !== undefined && typeof avatar !== 'string') {
    errors.push({ field: 'avatar', message: 'Avatar must be a valid string URL.' });
  }

  return errors;
}
