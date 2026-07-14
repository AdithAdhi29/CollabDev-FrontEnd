import { useEffect, useState } from "react";

function useDebounceValue(value, delay) {
  const [debounce, setDebounce] = useState("");

  useEffect(() => {
    const timer = setTimeout(setDebounce(value), delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounce;
}
