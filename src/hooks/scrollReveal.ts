import { useEffect } from "react";

export function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target); // já revelou, não precisa mais observar
          }
        });
      },
      { threshold: 0.15 }
    );

    const observeAll = (root: ParentNode) => {
      root.querySelectorAll(".reveal:not(.active)").forEach((el) => observer.observe(el));
    };

    // Elementos que já estão na página
    observeAll(document);

    // Elementos que aparecem depois (ex.: botão "Ver mais")
    const mutationObserver = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (!(node instanceof Element)) return;
          if (node.matches(".reveal:not(.active)")) observer.observe(node);
          observeAll(node);
        });
      });
    });

    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);
}

// Mantém o nome antigo funcionando nos outros arquivos
export const scrollReveal = useScrollReveal;