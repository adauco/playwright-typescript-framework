export const validCredentials = {
    username: 'standard_user',
    password: 'secret_sauce',
};

export const invalidCredentials = [
    {
        name: 'Invalid password',
        username: 'standard_user',
        password: 'wrong_password',
        error: 'Username and password do not match',
    },
    {
        name: 'Empty username',
        username: '',
        password: 'secret_sauce',
        error: 'Username is required',
    },
    {
        name: 'Empty password',
        username: 'standard_user',
        password: '',
        error: 'Password is required',
    },
    {
        name: 'Locked user',
        username: 'locked_out_user',
        password: 'secret_sauce',
        error: 'Sorry, this user has been locked out',
    },
];