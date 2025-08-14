import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { signinEmailApi } from "../../../services/authServices";

export default function useEmailSignin() {
    const { mutate: emailSignin, isPending: isLoading } = useMutation({
        mutationFn: signinEmailApi,
        onSuccess: () => {
            toast.success('Signin successful.')
        },
        onError: () => {
            toast.error('Signin Unsuccessful.')
        }
    })
    return { emailSignin, isLoading }
}