import { BASE_URL, ISignOut } from "@/shared"
import axios, { AxiosInstance, AxiosRequestConfig } from "axios"


export class SignOutApi
    implements ISignOut
{
    private readonly http: AxiosInstance
    private readonly url: string

    constructor(
        config?: AxiosRequestConfig
    ) {
        this.url = "/auth/sign-out"
        this.http = axios.create({ 
            baseURL: BASE_URL, 
            withCredentials: true, 
            ...config 
        })
    }

    async signOut(): Promise<void> {
        await this.http.post(this.url) 
    }
}