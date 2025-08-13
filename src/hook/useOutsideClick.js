import { useEffect, useRef } from "react";

export default function useOutsideClick(handler ) {
    const ref = useRef();
    useEffect(() => {
        function outSideClick(e) {
            if (ref.current && !ref.current.contains(e.target)) {
                handler();
            }
        }
        document.addEventListener('click', outSideClick,true);

        return () => document.removeEventListener('click', outSideClick,true)
    }, [handler, ref])

    return ref
}