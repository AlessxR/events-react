export type ApiFieldError = {
    path: string;
    message: string;
};

export type ApiErrorResponse = {
    message: string;
    errors?: ApiFieldError;
};

export type UserPublic = {
    id: string;
    email: string;
    name: string;
};

export type UserProfile = UserPublic & {
    createdAt: string;
    updatedAt: string;
};

export type AuthLoginRequest = {
    email: string;
    password: string;
};

export type AuthResponse = {
    token: string;
    user: UserPublic;
};

export type AuthRegisterRequest = {
    email: string;
    password: string;
    name: string;
};
