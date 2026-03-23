import katex from "katex";
import React from "react";
import style from "../styles/card.module.css";


const MATH_REGEX = /(\$\$[\s\S]+?\$\$|\$[\s\S]+?\$)/g;



export const formaterTexteMath = (texte) => {
    // si la donnée reçue n'est pas du texte, on l'affiche telle quelle
    if (!texte || typeof texte !== "string") return texte;
  
    // On découpe la phrase en plusieurs morceaux (texte normal vs équations) en fontion du REGEX def 
    const morceauxDeTexte = texte.split(MATH_REGEX).filter(Boolean);
  
    // On analyse et on transforme chaque morceau un par un
    return morceauxDeTexte.map((morceau, index) => {
      
      // On vérifie le type d'équation grâce aux symboles $
      const estEquationCentree = morceau.startsWith("$$") && morceau.endsWith("$$");
      const estEquationDansLeTexte = morceau.startsWith("$") && morceau.endsWith("$");
  
      // si le texte normal (pas de $), on l'affiche directement
      if (!estEquationCentree && !estEquationDansLeTexte) {
        return <React.Fragment key={index}>{morceau}</React.Fragment>;
      }
  
      // si c'est une équation -> On retire les $ pour garder la formule pure
      const debut = estEquationCentree ? 2 : 1
      const fin  = estEquationCentree ? -2 : -1
      const formuleMathematique = morceau.slice(debut, fin).trim();
  
      // On demande à KaTeX de transformer la formule en dessin HTML
      const renduHtml = katex.renderToString(formuleMathematique, {
        throwOnError: false,             // Évite de faire crasher l'application si l'équation a une faute
        displayMode: estEquationCentree, // Ajuste la taille (grosse équation vs petite)
        strict: "ignore",
      });
  
      // On renvoie le code HTML généré pour qu'il s'affiche à l'écran
      return (
        <span
          key={index}
          className={style.math}
          dangerouslySetInnerHTML={{ __html: renduHtml }}
        />
      );
    });
  }
  