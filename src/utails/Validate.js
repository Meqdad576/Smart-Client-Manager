// utils/validate.js

export const validateClient = (client) => {
  const errors = {};

  if (!client.name || client.name.trim() === '') {
    errors.name = 'Name is required';
  }

  if (!client.email || client.email.trim() === '') {
    errors.email = 'Email is required';
  } else if (!/^\S+@\S+\.\S+$/.test(client.email)) {
    errors.email = 'Invalid email format';
  }

  if (!client.phone || client.phone.trim() === '') {
    errors.phone = 'Phone number is required';
  } else if (!/^\d{10,15}$/.test(client.phone)) {
    errors.phone = 'Phone number must be 10-15 digits';
  }

  if (!client.company || client.company.trim() === '') {
    errors.company = 'Company name is required';
  }

  return errors;
};
