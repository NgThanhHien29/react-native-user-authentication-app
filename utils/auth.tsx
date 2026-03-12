import axios from "axios";

const API_KEY: string = "AIzaSyB04ByxXuGXp8I8QbghRw6pGH8X02V0Mjk";

type SigninMode = "signInWithPassword" | "signUp";

interface AuthResponse {
  idToken: string;
  email: string;
  refreshToken: string;
  expiresIn: string;
  localId: string;
}
async function authenticate(
  mode: SigninMode,
  email: string,
  password: string,
): Promise<string> {
  const response = await axios.post<AuthResponse>(
    `https://identitytoolkit.googleapis.com/v1/accounts:${mode}?key=${API_KEY}`,
    {
      email: email,
      password: password,
      returnSecureToken: true,
    },
  );
  const token = response.data.idToken;
  return token;
}

export function createUser(email: string, password: string): Promise<string> {
  return authenticate("signUp", email, password);
}

export function loginUser(email: string, password: string): Promise<string> {
  return authenticate("signInWithPassword", email, password);
}
