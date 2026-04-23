export type LoginRequest = {
    email: string;
    password: string;
};

export type LoginResponse = {
    data: {
        accessToken: string;
    }

};


const Server_Base_Url = "http://localhost:8080/api/v1/auth/login"

export async function loginApi(
    payload: LoginRequest
): Promise<LoginResponse> {
    const res = await fetch(Server_Base_Url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data?.message || "Invalid credentials");
    }
    console.log("data", data)
    return data as LoginResponse;
}