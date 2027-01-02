import {getDeviceId} from "./device.ts";

export type Auth = {
    accessToken: string
}

export type User = {
    id: number
    name: string
    email: string
}

export type AuthInfo = {
    ok: boolean,
    auth: Auth | null,
    user: User | null
}

let authRefreshHandler : (info: AuthInfo) => void = () => {};
let auth : AuthInfo = {ok: false, auth: null, user: null}

async function aFetch(input: RequestInfo | URL, init?: RequestInit) : Promise<Response> {
    if (!auth.ok) {
        return new Response(null, {status: 401, statusText: "Unauthorized"})
    }

    const headers = new Headers(init?.headers)
    headers.set('Authorization', `Bearer ${auth.auth?.accessToken}`)
    init = { ...init, headers };
    if (init.credentials != 'include')
        init.credentials = 'omit'

    let response = await fetch (input, init)

    if (response.status == 401) {
        if (!await refreshAuth()) {
            return new Response(null, {status: 401, statusText: "Unauthorized"})
        }

        init.headers.set('Authorization', `Bearer ${auth.accessToken}`)

        response = await fetch (input, init)
    }

    return response
}

export async function refreshAuth() : Promise<boolean> {
    const response = await fetch('/api/auth/refresh', {
        method: 'POST',
        headers: {
            'X-Device-Id': getDeviceId()
        },
        credentials: 'include'
    })

    if (!response.ok) {
        auth = {ok: false, auth: null, user: null}
        authRefreshHandler(auth)
        return false
    }

    const json = await response.json()
    auth = {ok: true, auth: {accessToken: json.accessToken}, user: json.user}
    authRefreshHandler(auth)
    return true
}

export async function loginUser(email: string, password: string) : Promise<Response> {
    if (auth.ok) throw new Error("ERR: login when already authenticated")

    const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-Device-Id': getDeviceId()
        },
        credentials: 'include',
        body: JSON.stringify({ email, password }),
    })

    if (response.ok) {
        const json = await response.json()
        auth = {ok: true, auth: {accessToken: json.accessToken}, user: json.user}
        authRefreshHandler(auth)
    }

    return response
}

export async function signupUser(email: string, name: string, password: string) : Promise<Response> {
    if (auth.ok) throw new Error("ERR: signup when already authenticated")

    const response = await fetch('/api/auth/create', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-Device-Id': getDeviceId()
        },
        credentials: 'include',
        body: JSON.stringify({ email, name, password }),
    })

    if (response.ok) {
        const json = await response.json()
        auth = {ok: true, auth: {accessToken: json.accessToken}, user: json.user}
        authRefreshHandler(auth)
    }

    return response
}

export async function logoutUser() : Promise<Response> {
    const response = await aFetch('/api/auth/logout', {
        method: 'Post',
        credentials: 'include'
    })

    if (response.ok) {
        auth = {ok: false, auth: null, user: null}
        authRefreshHandler(auth)
    }

    return response
}

export async function deleteUser(password: string) : Promise<Response> {
    const response = await aFetch('/api/auth/delete', {
        method: 'POST',
        credentials: 'include',
        headers: {
            'Content-Type': 'application/json',
            'X-Device-Id': getDeviceId()
        },
        body: JSON.stringify({ password })
    })

    if (response.ok) {
        auth = {ok: false, auth: null, user: null}
        authRefreshHandler(auth)
    }

    return response
}

export function setAuthRefreshHandler(handler: (info: AuthInfo) => {}) {
    authRefreshHandler = handler
}