export const vaidateEmailPassword = (email,password) => {
const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/;
if (!emailRegex.test(email)) return "Email is invalid";
if (!passwordRegex.test(password)) return "Password is invalid";

return null;
}