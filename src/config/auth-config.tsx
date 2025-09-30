export const authConfig = {
    storageTokenKeyName: 'accessToken',
    userKeyName: 'userData',
    loginEndpoint: `${process.env.NEXT_PUBLIC_API_URL}/auth/signin`,
    meEndpoint: `${process.env.NEXT_PUBLIC_API_URL}/auth/me`
}
