import { useState } from "react";

import AuthForm from "./AuthForm";

interface AuthContentProps {
  isLogin: boolean;
  onAuthenticate(email: string, password: string): Promise<void>;
}

interface InvalidCredentialsType<B> {
  invalidEmail: B;
  invalidConfirmEmail: B;
  invalidPassword: B;
  invalidConfirmPassword: B;
}

interface CredentialsType<S> {
  email: S;
  confirmEamil: S;
  password: S;
  confirmPassword: S;
}
function AuthContent({ isLogin, onAuthenticate }: AuthContentProps) {
  const [invalidCredentials, setInvalidCredentials] = useState<
    InvalidCredentialsType<boolean>
  >({
    invalidEmail: false,
    invalidConfirmEmail: false,
    invalidPassword: false,
    invalidConfirmPassword: false,
  });
  function submitHandler(credentials: CredentialsType<string>): void {
    const { email, confirmEamil, password, confirmPassword } = credentials;
    const enteredEmail: string = email.trim();
    const enteredPassword: string = password.trim();
    const emailIsValid: boolean = enteredEmail.includes("@");
    const passwordIsValid: boolean = enteredPassword.length > 6;
    const emailAreEqual: boolean = enteredEmail === confirmEamil;
    const passwordAreEqual: boolean = enteredPassword === confirmPassword;
    if (
      !emailIsValid ||
      !passwordIsValid ||
      (!isLogin && (!emailAreEqual || !passwordAreEqual))
    ) {
      setInvalidCredentials({
        invalidEmail: !emailIsValid,
        invalidConfirmEmail: !emailIsValid || !emailAreEqual,
        invalidPassword: !passwordIsValid,
        invalidConfirmPassword: !passwordIsValid || !passwordAreEqual,
      });
      return;
    }
    onAuthenticate(enteredEmail, enteredPassword);
  }

  return (
    <AuthForm
      isLogin={isLogin}
      onSubmit={submitHandler}
      credentialsIsInvalid={invalidCredentials}
    />
  );
}

export default AuthContent;
