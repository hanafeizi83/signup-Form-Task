import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { signinPhoneApi } from "../../../services/authServices";

export default function usePhoneSignin() {
    const { mutate: phoneSignin, isPending: isLoading } = useMutation({
        mutationFn: signinPhoneApi,
        onSuccess: () => {
            toast.success('Signin successful.')
        },
        onError: () => {
            toast.error('Signin Unsuccessful.')
        }
    })
    return { phoneSignin, isLoading }
}