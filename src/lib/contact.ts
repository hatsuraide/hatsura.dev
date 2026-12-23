// Shared by the contact form and the server.
export const MIN_SUBJECT_LENGTH = 3;
export const MIN_MESSAGE_LENGTH = 10;

export const isValidEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
