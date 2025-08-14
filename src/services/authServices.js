import http from "./httpServices";

export function signupApi(data) {
    return http.post('/auth/signup',data).then((data) => data)
}

export function signinEmailApi(data) {
    return http.post('/auth/emailSignin',data).then((data) => data)
}
export function signinPhoneApi(data) {
    return http.post('/auth/phoneSignin',data).then((data) => data)
}