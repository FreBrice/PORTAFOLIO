import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// F8: scroll automático a la sección del hash (/#about, /#skills…).
// Antes la nav hacía querySelector('#about') desde cualquier ruta: fuera de
// Home el elemento era null y el clic no hacía nada (fallo silencioso).
// Con Link + este efecto, la URL siempre refleja la sección y la navegación
// funciona aunque el visitante esté en /proyecto/:id u otra página.
export default function ScrollToHash() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const element = document.querySelector(hash);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  }, [pathname, hash]);

  return null;
}
