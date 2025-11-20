export const fetchJSON = async <T>(url: string, options?:RequestInit): Promise<T> => {
    const res = await fetch(url, {
        headers: {
            "Content-Type": "application/json",
            ...options?.headers,
        },
        ...options,
    })

    if(!res.ok){
        throw new Error(`Failed to fetch ${url} with status code ${res.status}`);
    }

    return await res.json()
}