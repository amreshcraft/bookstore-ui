export const getToken = () => localStorage.getItem("accessToken");

export const setToken = (token: string) => {
    localStorage.setItem("accessToken", token);
};

export const removeToken = () => {
    localStorage.removeItem("accessToken");
};

export const isAuthenticated = () => {
    const token = getToken();
    if (!token) return false;

    try {
        const payload = JSON.parse(atob(token.split(".")[1]));

        // exp is in seconds
        const isExpired = payload.exp * 1000 < Date.now();

        return !isExpired;
    } catch {
        return false;
    }
};