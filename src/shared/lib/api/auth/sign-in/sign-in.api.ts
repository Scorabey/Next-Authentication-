import { BASE_URL, ISignInApi, IUser, SignInDto } from "@/shared"
import axios, { AxiosInstance, AxiosRequestConfig } from "axios"


export class SignInApi
    implements ISignInApi
{
    private readonly http: AxiosInstance
    private readonly url: string

    constructor(
        config?: AxiosRequestConfig
    ) {
        this.url = "/auth/sign-in"
        this.http = axios.create({ 
            baseURL: BASE_URL, 
            withCredentials: true, 
            ...config 
        })
    }

    signIn({ email, password }: SignInDto): Promise<IUser> {
        return this.http.post(this.url, { email, password })
    }
}