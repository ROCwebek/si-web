export type LoginInput = {
  email: string;
  password: string;
};

export type LoginResponse = {
  access_token: string;
  user: {
    user_pk: string;
    user_name: string;
    user_email: string;
  };
};

export type LoginFormState = {
  error: string;
  email: string;
};

export type AuthProfile = {
  userId: string;
};
