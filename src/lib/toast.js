// Simple toast implementation
export const toast = {
  success: (message) => alert(message),
  error: (message) => alert('Error: ' + message),
  info: (message) => alert(message),
};
