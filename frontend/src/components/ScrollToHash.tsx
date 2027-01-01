import { useLocation } from "react-router";
import { useEffect } from "react";

function ScrollToHash() {
    const { hash } = useLocation();

    useEffect(() => {
        if (!hash) return;

        const element = document.getElementById(
            decodeURIComponent(hash.slice(1))
        );

        element?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    }, [hash]);

    return null;
}

export default ScrollToHash