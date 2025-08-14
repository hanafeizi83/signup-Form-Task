import { useMutation } from "@tanstack/react-query";
import { signupApi } from "../../../services/authServices";
import toast from "react-hot-toast";

export default function useSignup() {
    const { mutate: signup, isPending: isLoading } = useMutation({
        mutationFn: signupApi,
        onSuccess: () => {
            toast.success('Registration was successful.')
        },
        onError: () => {
            toast.error('Registration was Unsuccessful.')
        }
    })
    return { signup, isLoading }
}