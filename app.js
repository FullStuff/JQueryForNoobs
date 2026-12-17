const curatedExamples = [
  { name: "$() / jQuery()", category: "Core", description: "Sélectionner des éléments de la page ou créer des éléments HTML.", html: `<p class="carte">Une carte à sélectionner</p><p id="resultat"></p>`, code: `$(function () {\n  const $cartes = $(".carte");\n  $("#resultat").text($cartes.length + " carte trouvée.");\n});`, url: "jQuery" },
  { name: ".addClass()", category: "Attributs et styles", description: "Ajouter une ou plusieurs classes CSS aux éléments sélectionnés.", html: `<p id="message">Cette phrase devient importante.</p>`, code: `$(function () {\n  $("#message").addClass("important");\n});`, url: "addClass" },
  { name: ".after()", category: "Manipulation", description: "Insérer du contenu après chaque élément sélectionné.", html: `<p id="texte">Un paragraphe.</p>`, code: `$(function () {\n  $("#texte").after("<p>Le paragraphe ajouté après.</p>");\n});`, url: "after" },
  { name: ".append()", category: "Manipulation", description: "Insérer du contenu à la fin de chaque élément sélectionné.", html: `<ul id="liste"><li>Premier élément</li></ul>`, code: `$(function () {\n  $("#liste").append("<li>Élément ajouté à la fin</li>");\n});`, url: "append" },
  { name: ".attr()", category: "Attributs et styles", description: "Lire ou définir la valeur d’un attribut HTML.", html: `<a id="lien" href="#">Lien avant modification</a>`, code: `$(function () {\n  $("#lien")\n    .attr("href", "https://jquery.com/")\n    .text("Site officiel jQuery");\n});`, url: "attr" },
  { name: ".before()", category: "Manipulation", description: "Insérer du contenu avant chaque élément sélectionné.", html: `<p id="texte">Un paragraphe.</p>`, code: `$(function () {\n  $("#texte").before("<p>Le paragraphe ajouté avant.</p>");\n});`, url: "before" },
  { name: ".children()", category: "Parcours du DOM", description: "Récupérer les enfants directs de chaque élément sélectionné.", html: `<ul id="liste"><li>Premier</li><li>Deuxième</li></ul>`, code: `$(function () {\n  $("#liste").children("li").addClass("selectionne");\n});`, url: "children" },
  { name: ".closest()", category: "Parcours du DOM", description: "Remonter dans le DOM jusqu’au premier ancêtre correspondant au sélecteur.", html: `<article class="carte"><button class="etiquette">Sélectionner la carte</button></article>`, code: `$(function () {\n  $(".etiquette").on("click", function () {\n    $(this).closest(".carte").addClass("selectionne");\n  });\n});`, url: "closest" },
  { name: ".css()", category: "Attributs et styles", description: "Lire ou définir les propriétés CSS des éléments sélectionnés.", html: `<p id="message">Un texte en vert.</p>`, code: `$(function () {\n  $("#message").css({\n    color: "#386b35",\n    fontWeight: "bold"\n  });\n});`, url: "css" },
  { name: ".each()", category: "Parcours du DOM", description: "Exécuter une fonction pour chaque élément de la collection jQuery.", html: `<ul id="fruits"><li>Pomme</li><li>Poire</li><li>Prune</li></ul>`, code: `$(function () {\n  $("#fruits li").each(function (index) {\n    $(this).prepend((index + 1) + ". ");\n  });\n});`, url: "each" },
  { name: ".fadeIn()", category: "Effets", description: "Afficher les éléments sélectionnés avec un fondu entrant.", html: `<button id="afficher">Afficher le message</button><p id="message" hidden>Me voici !</p>`, code: `$(function () {\n  $("#afficher").on("click", function () {\n    $("#message").fadeIn(300);\n  });\n});`, url: "fadeIn" },
  { name: ".filter()", category: "Parcours du DOM", description: "Réduire la sélection aux éléments qui correspondent à un sélecteur ou à une fonction.", html: `<ul><li class="termine">Lire</li><li>Écrire</li><li class="termine">Relire</li></ul>`, code: `$(function () {\n  $("li").filter(".termine").addClass("selectionne");\n});`, url: "filter" },
  { name: ".find()", category: "Parcours du DOM", description: "Chercher les descendants qui correspondent au sélecteur CSS.", html: `<nav id="menu"><a href="#un">Un</a><a href="#deux">Deux</a></nav>`, code: `$(function () {\n  $("#menu").find("a").addClass("selectionne");\n});`, url: "find" },
  { name: ".get()", category: "Parcours du DOM", description: "Récupérer les éléments DOM natifs de la collection jQuery.", html: `<p class="message">Premier message</p><p class="message">Deuxième message</p><p id="resultat"></p>`, code: `$(function () {\n  const premierElement = $(".message").get(0);\n  $("#resultat").text(premierElement.textContent);\n});`, url: "get" },
  { name: ".hasClass()", category: "Attributs et styles", description: "Vérifier si au moins un élément porte une classe donnée.", html: `<p id="message" class="important">Un message important.</p><p id="resultat"></p>`, code: `$(function () {\n  const important = $("#message").hasClass("important");\n  $("#resultat").text("Classe importante : " + important);\n});`, url: "hasClass" },
  { name: ".hide()", category: "Effets", description: "Masquer les éléments sélectionnés.", html: `<button id="masquer">Masquer</button><p id="message">Ce texte va disparaître.</p>`, code: `$(function () {\n  $("#masquer").on("click", function () {\n    $("#message").hide();\n  });\n});`, url: "hide" },
  { name: ".html()", category: "Manipulation", description: "Lire ou remplacer le contenu HTML d’un élément.", html: `<div id="zone">Contenu de départ</div>`, code: `$(function () {\n  $("#zone").html("<strong>Un texte en gras</strong>");\n});`, url: "html" },
  { name: ".on()", category: "Événements", description: "Attacher un ou plusieurs gestionnaires d’événements aux éléments sélectionnés.", html: `<button id="saluer">Cliquez ici</button><p id="message">En attente…</p>`, code: `$(function () {\n  $("#saluer").on("click", function () {\n    $("#message").text("Bonjour !");\n  });\n});`, url: "on" },
  { name: ".off()", category: "Événements", description: "Retirer un gestionnaire d’événement précédemment attaché avec .on().", html: `<button id="saluer">Saluer</button><button id="retirer">Désactiver</button><p id="message">En attente…</p>`, code: `$(function () {\n  function saluer() {\n    $("#message").text("Bonjour !");\n  }\n\n  $("#saluer").on("click", saluer);\n  $("#retirer").on("click", function () {\n    $("#saluer").off("click", saluer);\n    $("#message").text("Le clic est désactivé.");\n  });\n});`, url: "off" },
  { name: ".parent()", category: "Parcours du DOM", description: "Récupérer l’élément parent direct de chaque élément sélectionné.", html: `<div class="boite"><span class="enfant">Un enfant</span></div>`, code: `$(function () {\n  $(".enfant").parent().addClass("selectionne");\n});`, url: "parent" },
  { name: ".prepend()", category: "Manipulation", description: "Insérer du contenu au début de chaque élément sélectionné.", html: `<ul id="liste"><li>Élément existant</li></ul>`, code: `$(function () {\n  $("#liste").prepend("<li>Nouvel élément au début</li>");\n});`, url: "prepend" },
  { name: ".prop()", category: "Attributs et styles", description: "Lire ou définir une propriété d’un élément DOM, comme checked ou disabled.", html: `<label><input id="accord" type="checkbox"> J’accepte</label><p id="resultat"></p>`, code: `$(function () {\n  $("#accord").prop("checked", true);\n  $("#resultat").text("Case cochée : " + $("#accord").prop("checked"));\n});`, url: "prop" },
  { name: ".ready()", category: "Événements", description: "Exécuter une fonction lorsque le document HTML est prêt à être manipulé.", html: `<p id="message">Le document charge…</p>`, code: `$(document).ready(function () {\n  $("#message").text("Le document est prêt.");\n});`, url: "ready" },
  { name: ".remove()", category: "Manipulation", description: "Retirer les éléments sélectionnés et leurs données associées du DOM.", html: `<div class="alerte"><span>Une alerte.</span> <button id="fermer">Fermer</button></div>`, code: `$(function () {\n  $("#fermer").on("click", function () {\n    $(".alerte").remove();\n  });\n});`, url: "remove" },
  { name: ".removeClass()", category: "Attributs et styles", description: "Retirer une ou plusieurs classes CSS des éléments sélectionnés.", html: `<p id="message" class="important">La classe sera retirée.</p>`, code: `$(function () {\n  $("#message").removeClass("important");\n});`, url: "removeClass" },
  { name: ".show()", category: "Effets", description: "Afficher les éléments sélectionnés.", html: `<button id="afficher">Afficher</button><p id="message" style="display:none">Me voici !</p>`, code: `$(function () {\n  $("#afficher").on("click", function () {\n    $("#message").show();\n  });\n});`, url: "show" },
  { name: ".slideToggle()", category: "Effets", description: "Afficher ou masquer les éléments sélectionnés avec une animation verticale.", html: `<button id="basculer">Afficher / masquer</button><p id="details">Un détail qui apparaît et disparaît.</p>`, code: `$(function () {\n  $("#basculer").on("click", function () {\n    $("#details").slideToggle(250);\n  });\n});`, url: "slideToggle" },
  { name: ".text()", category: "Manipulation", description: "Lire ou définir le contenu textuel des éléments sélectionnés.", html: `<p id="message">Texte de départ.</p>`, code: `$(function () {\n  $("#message").text("Le texte a changé.");\n});`, url: "text" },
  { name: ".toggleClass()", category: "Attributs et styles", description: "Ajouter ou retirer une classe CSS selon qu’elle est présente ou non.", html: `<button id="carte">Cliquez pour changer l’apparence</button>`, code: `$(function () {\n  $("#carte").on("click", function () {\n    $(this).toggleClass("ouverte");\n  });\n});`, url: "toggleClass" },
  { name: ".trigger()", category: "Événements", description: "Déclencher un événement sur les éléments sélectionnés.", html: `<p id="message">En attente de l’événement.</p>`, code: `$(function () {\n  $(document).on("salutation", function () {\n    $("#message").text("Événement personnalisé reçu.");\n  });\n\n  $(document).trigger("salutation");\n});`, url: "trigger" },
  { name: ".val()", category: "Formulaires", description: "Lire ou modifier la valeur d’un champ de formulaire.", html: `<label for="prenom">Prénom</label> <input id="prenom" value="Camille"><p id="resultat"></p>`, code: `$(function () {\n  const prenom = $("#prenom").val();\n  $("#resultat").text("Bonjour " + prenom + " !");\n});`, url: "val" },
  { name: "$.ajax()", category: "Ajax", description: "Effectuer une requête HTTP asynchrone et traiter la réponse.", html: `<button id="charger">Charger des articles</button><p id="resultat">Cliquez pour charger des données.</p>`, code: `$(function () {\n  $("#charger").on("click", function () {\n    $.ajax({ url: "https://jsonplaceholder.typicode.com/posts?_limit=3", dataType: "json" })\n      .done(function (articles) {\n        $("#resultat").text(articles.length + " articles reçus.");\n      });\n  });\n});`, url: "jQuery.ajax" },
  { name: "$.get()", category: "Ajax", description: "Effectuer une requête HTTP GET avec une méthode raccourcie.", html: `<button id="charger">Charger des articles</button><p id="resultat">Cliquez pour charger des données.</p>`, code: `$(function () {\n  $("#charger").on("click", function () {\n    $.get("https://jsonplaceholder.typicode.com/posts?_limit=3")\n      .done(function (articles) {\n        $("#resultat").text(articles.length + " articles reçus.");\n      })\n      .fail(function () {\n        $("#resultat").text("La requête a échoué.");\n      });\n  });\n});`, url: "jQuery.get" }
];

const jqueryVersion = "4.1.0";
const $ = window.jQuery;
const curatedBySlug = new Map(curatedExamples.map(example => [example.url.toLocaleLowerCase(), example]));
const methods = (window.jqueryApiCatalog || []).map(entry => {
  const slug = new URL(entry.url).pathname.replace(/^\/+|\/+$/g, "").toLocaleLowerCase();
  const curated = curatedBySlug.get(slug);
  return { ...entry, category: curated?.category || entry.category.split(" / ")[0], officialCategory: entry.category, explanation: curated?.description || "", officialDescription: entry.description, html: curated?.html, code: curated?.code };
});
const state = { selected: null, page: "" };

function escapeHtml(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

function colorizeToken(value, type) {
  return `<span class="tok-${type}">${escapeHtml(value)}</span>`;
}

function highlightHtmlToken(token) {
  if (/^<!--/.test(token)) return colorizeToken(token, "comment");
  if (/^<!doctype/i.test(token)) return colorizeToken(token, "doctype");
  const tag = token.match(/^<(\/?)(([a-z][\w:-]*))([\s\S]*?)(\/?)>$/i);
  if (!tag) return escapeHtml(token);
  const [, closing, , name, attributes, selfClosing] = tag;
  const renderedAttributes = attributes.replace(/([^\s=/>]+)(\s*=\s*)("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|[^\s>]+)/g,
    (match, attribute, equals, value) => `${colorizeToken(attribute, "attribute")}${escapeHtml(equals)}${colorizeToken(value, "string")}`);
  return `${colorizeToken(`<${closing}`, "punctuation")}${colorizeToken(name, "tag")}${renderedAttributes}${colorizeToken(`${selfClosing}>`, "punctuation")}`;
}

function highlightHtml(source) {
  return source.replace(/<!--[\s\S]*?-->|<!doctype[^>]*>|<\/?[a-z][^>]*>/gi, token => highlightHtmlToken(token));
}

function highlightJavaScript(source) {
  const tokens = /(\/\*[\s\S]*?\*\/|\/\/[^\n]*|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`|\b(?:const|let|var|function|return|if|else|new|true|false|null|undefined|this|document|window|throw|try|catch|async|await)\b|\b\d+(?:\.\d+)?\b|[$A-Za-z_][\w$]*)/g;
  let output = "";
  let cursor = 0;
  for (const match of source.matchAll(tokens)) {
    output += escapeHtml(source.slice(cursor, match.index));
    const token = match[0];
    const before = source.slice(0, match.index).trimEnd();
    let type = "plain";
    if (/^(\/\/|\/\*)/.test(token)) type = "comment";
    else if (/^["'`]/.test(token)) type = "string";
    else if (/^(const|let|var|function|return|if|else|new|true|false|null|undefined|this|document|window|throw|try|catch|async|await)$/.test(token)) type = "keyword";
    else if (/^\d/.test(token)) type = "number";
    else if (/^(?:[$A-Za-z_][\w$]*)$/.test(token) && /^\(/.test(source.slice(match.index + token.length).trimStart())) type = before.endsWith(".") ? "method" : "function";
    else if (/^[A-Z]/.test(token)) type = "type";
    output += type === "plain" ? escapeHtml(token) : colorizeToken(token, type);
    cursor = match.index + token.length;
  }
  return output + escapeHtml(source.slice(cursor));
}

function highlightCss(source) {
  const tokens = /(\/\*[\s\S]*?\*\/|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|#[\da-fA-F]{3,8}\b|\b(?:color|background(?:-color)?|font-weight|font-size|font-family|display|margin|padding|border(?:-radius)?|width|height|opacity)\b(?=\s*:)|[.#:][\w-]+|\b\d+(?:\.\d+)?(?:px|em|rem|%)?\b|\b(?:bold|normal|inherit|none|block|flex)\b)/g;
  let output = "";
  let cursor = 0;
  for (const match of source.matchAll(tokens)) {
    output += escapeHtml(source.slice(cursor, match.index));
    const token = match[0];
    const type = token.startsWith("/*") ? "comment" : token.startsWith("\"") || token.startsWith("'") ? "string"
      : /^(?:#[\da-fA-F]{3,8})$/.test(token) ? "number"
        : /^(?:color|background|background-color|font-weight|font-size|font-family|display|margin|padding|border|border-radius|width|height|opacity)$/.test(token) ? "property"
          : /^[.#:]/.test(token) ? "selector" : "value";
    output += colorizeToken(token, type);
    cursor = match.index + token.length;
  }
  return output + escapeHtml(source.slice(cursor));
}

function highlightPageCode(source) {
  const codeTags = /<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi;
  let output = "";
  let cursor = 0;
  for (const match of source.matchAll(codeTags)) {
    output += highlightHtml(source.slice(cursor, match.index));
    const block = match[0];
    const openingEnd = block.indexOf(">") + 1;
    const closingStart = block.toLowerCase().lastIndexOf(`</${match[1].toLowerCase()}`);
    output += highlightHtml(block.slice(0, openingEnd));
    output += match[1].toLowerCase() === "script"
      ? highlightJavaScript(block.slice(openingEnd, closingStart))
      : highlightCss(block.slice(openingEnd, closingStart));
    output += highlightHtml(block.slice(closingStart));
    cursor = match.index + block.length;
  }
  return output + highlightHtml(source.slice(cursor));
}

function makeGenericExample(entry) {
  if (entry.html && entry.code) return { html: entry.html, code: entry.code };

  const name = entry.name;
  const baseHtml = `<p id="cible">Texte de démonstration</p>
<p id="resultat"></p>`;

  const selectorMatch = name.match(/\[[^\]]+\]/);
  const quotedSelector = name.match(/[“"]([^”"]+)[”"]/);
  const isSelector = /\bSelector\b/i.test(name) || /^[:*]/.test(name);
  if (isSelector) {
    const namedExamples = {
      "Child Selector": ["#parent > .child", `<div id="parent"><p class="child">Enfant direct</p></div>`],
      "Descendant Selector": ["#ancestor .descendant", `<div id="ancestor"><p class="descendant">Descendant</p></div>`],
      "Next Adjacent Selector": ["#precedent + .suivant", `<p id="precedent">Précédent</p><p class="suivant">Frère suivant</p>`],
      "Next Siblings Selector": ["#precedent ~ .frere", `<p id="precedent">Précédent</p><p class="frere">Frère</p>`],
      "Multiple Selector": ["#un, #deux", `<p id="un">Premier</p><p id="deux">Deuxième</p>`]
    };
    const namedExample = Object.entries(namedExamples).find(([title]) => name.startsWith(title));
    if (namedExample) {
      const [selector, sample] = namedExample[1];
      return { html: `${sample}\n<p id="resultat"></p>`, code: `$(function () {\n  const selection = $(${JSON.stringify(selector)});\n  $("#resultat").text(selection.length + " élément(s) correspondent.");\n});` };
    }
    let selector = selectorMatch?.[0] || quotedSelector?.[1] || name.match(/^[:*][^\s]*/)?.[0];
    if (!selector) selector = "li";
    selector = selector.replace(/[“”″]/g, '"');
    const title = name.replace(/\s*Selector.*$/i, "");
    const parameterized = {
      ":contains()": ['p:contains("cible")', `<p>Texte cible</p>`], ":has()": ["p:has(strong)", `<p><strong>Contenu enfant</strong></p>`],
      ":eq()": ["li:eq(1)", `<ul><li>Premier</li><li>Deuxième</li></ul>`], ":gt()": ["li:gt(0)", `<ul><li>Premier</li><li>Deuxième</li></ul>`], ":lt()": ["li:lt(2)", `<ul><li>Premier</li><li>Deuxième</li></ul>`],
      ":not()": ["li:not(.ignore)", `<ul><li>Élément conservé</li><li class="ignore">Élément exclu</li></ul>`],
      ":nth-child()": ["li:nth-child(2)", `<ul><li>Premier</li><li>Deuxième</li></ul>`], ":nth-last-child()": ["li:nth-last-child(2)", `<ul><li>Premier</li><li>Deuxième</li></ul>`],
      ":nth-of-type()": ["p:nth-of-type(2)", `<div><p>Premier</p><p>Deuxième</p></div>`], ":nth-last-of-type()": ["p:nth-last-of-type(2)", `<div><p>Premier</p><p>Deuxième</p></div>`], ":lang()": ["p[lang=fr]:lang(fr)", `<p lang="fr">Bonjour</p>`]
    };
    if (parameterized[title]) {
      selector = parameterized[title][0];
      return { html: `${parameterized[title][1]}\n<p id="resultat"></p>`, code: `$(function () {\n  const selection = $(${JSON.stringify(selector)});\n  $("#resultat").text(selection.length + " élément(s) correspondent à " + ${JSON.stringify(selector)} + ".");\n});` };
    }
    const multiAttribute = name.match(/(\[[^\]]+\]){2,}/)?.[0];
    if (multiAttribute) {
      selector = multiAttribute.replace(/[“”″]/g, '"');
      const attributes = [...selector.matchAll(/\[([\w-]+)(?:=["']?([^\]"']+)["']?)?\]/g)];
      const sample = `<input ${attributes.map(([, key, value]) => value === undefined ? key : `${key}="${value}"`).join(" ")}>`;
      return { html: `${sample}\n<p id="resultat"></p>`, code: `$(function () {\n  const selection = $(${JSON.stringify(selector)});\n  $("#resultat").text(selection.length + " élément(s) correspondent.");\n});` };
    }
    const specials = {
      ":animated": [":animated", `<p id="cible">Animation en cours</p>`, `$("#cible").animate({ opacity: 0.5 }, 1000);\n  `],
      ":disabled": [":disabled", `<input disabled>`], ":enabled": [":enabled", `<input>`], ":empty": ["span:empty", `<span></span>`], ":header": [":header", `<h2>Titre</h2>`],
      ":focus": [":focus", `<button id="action">Tester le focus</button>`, `$("#action").on("click", function () {\n    const selection = $(":focus");\n    $("#resultat").text(selection.length + " élément(s) correspondent à :focus.");\n  });\n  `], ":image": [":image", `<input type="image" alt="Envoyer">`],
      ":only-child": ["div > p:only-child", `<div><p>Enfant unique</p></div>`], ":only-of-type": ["div > p:only-of-type", `<div><p>Seul paragraphe</p><span>Autre type</span></div>`],
      ":parent": ["div:parent", `<div>Contenu enfant</div>`], ":reset": [":reset", `<input type="reset" value="Réinitialiser">`], ":root": [":root", `<p>La racine est l’élément html</p>`],
      ":hidden": ["p:hidden", `<p hidden>Élément masqué</p>`], ":visible": ["button:visible", `<button>Élément visible</button>`],
      ":submit": [":submit", `<button type="submit">Envoyer</button>`], ":target": [":target", `<p id="cible">Cible du fragment</p>`, `window.location.hash = "cible";\n  `]
    };
    if (specials[selector]) {
      const [resolved, sample, setup = ""] = specials[selector];
      selector = resolved;
      if (selector === ":focus") return { html: `${sample}\n<p id="resultat">Cliquez sur le bouton pour voir l’élément qui a le focus.</p>`, code: `$(function () {\n  ${setup.trim()}\n});` };
      const statements = [setup.trim(), `const selection = $(${JSON.stringify(selector)});`, `$("#resultat").text(selection.length + " élément(s) correspondent à " + ${JSON.stringify(selector)} + ".");`].filter(Boolean).join("\n  ");
      return { html: `${sample}\n<p id="resultat"></p>`, code: `$(function () {\n  ${statements}\n});` };
    }
    let sample;
    if (/^#[\w-]+$/.test(selector)) sample = `<p id="${selector.slice(1)}">Élément ciblé</p>`;
    else if (/^\.[\w-]+$/.test(selector)) sample = `<p class="${selector.slice(1)}">Élément ciblé</p>`;
    else if (/^\[[\w-]+\]$/.test(selector)) sample = `<input ${selector.slice(1, -1)}="exemple">`;
    else if (/^\[[\w-]+(?:[!~|^$*]?=)[^\]]+\]$/.test(selector)) {
      const attribute = selector.slice(1, -1).replace(/[“”]/g, '"');
      const [, attributeName, operator, rawValue] = attribute.match(/^([\w-]+)([!~|^$*]?=)(.*)$/) || [];
      const attributeValue = rawValue?.replaceAll('"', "") || "exemple";
      const value = operator === "!=" ? "autre" : operator === "|=" ? `${attributeValue}-fr` : operator === "*=" ? `mon${attributeValue}` : operator === "~=" ? `un ${attributeValue} deux` : operator === "$=" ? `mon${attributeValue}` : operator === "^=" ? `${attributeValue}-suite` : attributeValue;
      sample = `<input ${attributeName}="${value}">`;
    } else if (selector === ":checkbox" || selector === ":checked") sample = `<input type="checkbox" checked>`;
    else if (selector === ":hidden") sample = `<p hidden>Élément masqué</p>`;
    else if (selector === ":visible") sample = `<p>Élément visible</p>`;
    else if (selector === ":selected") sample = `<select><option selected>Choix</option></select>`;
    else if (selector === ":button") sample = `<button>Bouton</button>`;
    else if (selector === ":input" || selector === ":text" || selector === ":password" || selector === ":radio" || selector === ":file") {
      const type = selector.slice(1) === "input" ? "text" : selector.slice(1);
      sample = `<input type="${type}">`;
    } else if ([":first", ":last", ":even", ":odd", ":first-child", ":last-child", ":first-of-type", ":last-of-type"].includes(selector)) {
      if ([":first", ":last", ":even", ":odd"].includes(selector)) selector = `li${selector}`;
      else if ([":first-of-type", ":last-of-type"].includes(selector)) selector = `div > p${selector}`;
      else selector = `div > p${selector}`;
      sample = `<ul><li>Premier</li><li>Deuxième</li><li>Troisième</li></ul><div><p>Paragraphe</p></div>`;
    } else if (/^[a-z][a-z\d-]*$/i.test(selector)) sample = `<${selector}>Élément ciblé</${selector}>`;
    else sample = `<ul><li>Premier élément</li><li>Deuxième élément</li></ul>`;
    return {
      html: `${sample}\n<p id="resultat"></p>`,
      code: `$(function () {\n  const selection = $(${JSON.stringify(selector)});\n  $("#resultat").text(selection.length + " élément(s) correspondent à " + ${JSON.stringify(selector)} + ".");\n});`
    };
  }

  const eventMatch = name.match(/^(.+?)\s+event$/i);
  if (eventMatch) {
    const eventName = eventMatch[1];
    if (/^ajax/i.test(eventName)) {
      return {
        html: `<button id="action">Lancer une requête</button><p id="resultat">Événement Ajax en attente.</p>`,
        code: `$(function () {\n  $(document).on(${JSON.stringify(eventName)}, function () {\n    $("#resultat").text("Événement ${eventName} déclenché.");\n  });\n\n  $("#action").on("click", function () {\n    $.get("https://jsonplaceholder.typicode.com/posts?_limit=1");\n  });\n});`
      };
    }
    const target = /^(change|input|select|focus|blur|keydown|keypress|keyup)$/i.test(eventName)
      ? `<input id="action" value="Essayez cet événement">`
      : eventName.toLowerCase() === "submit"
        ? `<form id="formulaire"><button>Envoyer le formulaire</button></form>`
        : `<button id="action">Déclencher ${escapeHtml(eventName)}</button>`;
    const code = eventName.toLowerCase() === "submit"
      ? `$(function () {\n  $("#formulaire").on("submit", function (event) {\n    event.preventDefault();\n    $("#resultat").text("Formulaire intercepté par l’événement submit.");\n  });\n});`
      : `$(function () {\n  $("#action").on(${JSON.stringify(eventName)}, function (event) {\n    $("#resultat").text("Événement reçu : " + event.type);\n  });\n});`;
    return { html: `${target}<p id="resultat">Interagissez avec le contrôle.</p>`, code };
  }

  const instanceMethod = name.match(/^\.([\w$]+)\s*\(/);
  const staticMethod = name.match(/^(?:jQuery|\$)\.([\w$]+)\s*\(/);
  const objectMethod = name.match(/^(callbacks|deferred)\.([\w$]+)\s*\(/i);
  if (objectMethod && objectMethod[1].toLowerCase() === "callbacks") {
    const method = objectMethod[2];
    const call = method === "add" ? `callbacks.add(function (message) { $("#resultat").text(message); });\n  callbacks.fire("La liste de callbacks a été appelée.");` : `callbacks.add(function () { $("#resultat").text("Callback exécuté."); });\n  callbacks.fire();\n  callbacks.${method}();`;
    return { html: `<p>Exemple d’une liste de callbacks.</p><p id="resultat"></p>`, code: `$(function () {\n  const callbacks = $.Callbacks();\n  ${call.replaceAll("\n", "\n  ")}\n});` };
  }
  if (objectMethod && objectMethod[1].toLowerCase() === "deferred") {
    const method = objectMethod[2];
    let action;
    if (["done", "always", "catch", "then"].includes(method)) {
      action = `operation.${method}(function (message) {\n    $("#resultat").text(message || "Callback appelé.");\n  });\n  operation.resolve("Opération terminée.");`;
    } else if (method === "fail") {
      action = `operation.fail(function (message) {\n    $("#resultat").text(message);\n  });\n  operation.reject("Opération refusée.");`;
    } else if (method === "progress") {
      action = `operation.progress(function (message) {\n    $("#resultat").text(message);\n  });\n  operation.notify("Progression en cours.");`;
    } else if (method === "notify" || method === "notifyWith") {
      action = `operation.progress(function (message) {\n    $("#resultat").text(message);\n  });\n  operation.${method}(operation, ["Progression en cours."]);`;
    } else if (method === "resolveWith" || method === "rejectWith") {
      action = `operation.done(function (message) {\n    $("#resultat").text(message);\n  });\n  operation.${method}(operation, ["Opération terminée."]);`;
    } else if (method === "state") {
      action = `operation.resolve();\n  $("#resultat").text("État : " + operation.state());`;
    } else if (method === "promise") {
      action = `const promesse = operation.promise();\n  promesse.done(function () { $("#resultat").text("Promesse résolue."); });\n  operation.resolve();`;
    } else if (method === "resolve") {
      action = `operation.done(function (message) { $("#resultat").text(message); });\n  operation.resolve("Opération terminée.");`;
    } else if (method === "reject") {
      action = `operation.fail(function (message) { $("#resultat").text(message); });\n  operation.reject("Opération refusée.");`;
    } else {
      action = `operation.${method}();\n  $("#resultat").text("Méthode ${method} appelée.");`;
    }
    return { html: `<p>Exemple d’une opération différée.</p><p id="resultat">En attente…</p>`, code: `$(function () {\n  const operation = $.Deferred();\n  ${action.replaceAll("\n", "\n  ")}\n});` };
  }
  if (instanceMethod) {
    const method = instanceMethod[1];
    const args = {
      add: `"#second"`, addBack: "", appendTo: `"#resultat"`, attr: `"title", "Titre ajouté"`,
      before: `"<strong>Avant</strong>"`, after: `"<strong>Après</strong>"`, children: `"li"`,
      closest: `"div"`, data: `"exemple", "valeur"`, find: `"li"`, filter: `".actif"`,
      has: `"li"`, hasClass: `"carte"`, is: `"h2"`, not: `".actif"`, prop: `"disabled", true`,
      removeAttr: `"title"`, removeClass: `"carte"`, toggleClass: `"ouverte"`, text: `"Texte modifié."`,
      html: `"<strong>HTML modifié</strong>"`, val: `"Grace"`, css: `"color", "#386b35"`,
      fadeTo: "300, 0.35", load: `"https://jsonplaceholder.typicode.com/posts/1"`,
      insertAfter: `"#cible"`, insertBefore: `"#cible"`, replaceAll: `"#cible"`, removeProp: `"disabled"`,
      slice: "0, 2", map: `function (index) { return $(this).text(); }`,
      on: `"click", function () { $("#resultat").text("Clic reçu."); }`,
      one: `"click", function () { $("#resultat").text("Ce gestionnaire ne s’exécute qu’une fois."); }`,
      blur: `function () { $("#resultat").text("Événement blur reçu."); }`,
      change: `function () { $("#resultat").text("Événement change reçu."); }`,
      click: `function () { $("#resultat").text("Événement click reçu."); }`,
      contextmenu: `function () { $("#resultat").text("Événement contextmenu reçu."); }`,
      dblclick: `function () { $("#resultat").text("Événement dblclick reçu."); }`,
      error: `function () { $("#resultat").text("Événement error reçu."); }`,
      focus: `function () { $("#resultat").text("Événement focus reçu."); }`,
      focusin: `function () { $("#resultat").text("Événement focusin reçu."); }`,
      focusout: `function () { $("#resultat").text("Événement focusout reçu."); }`,
      keydown: `function () { $("#resultat").text("Événement keydown reçu."); }`,
      keypress: `function () { $("#resultat").text("Événement keypress reçu."); }`,
      keyup: `function () { $("#resultat").text("Événement keyup reçu."); }`,
      mousedown: `function () { $("#resultat").text("Événement mousedown reçu."); }`,
      mouseenter: `function () { $("#resultat").text("Événement mouseenter reçu."); }`,
      mouseleave: `function () { $("#resultat").text("Événement mouseleave reçu."); }`,
      mousemove: `function () { $("#resultat").text("Événement mousemove reçu."); }`,
      mouseout: `function () { $("#resultat").text("Événement mouseout reçu."); }`,
      mouseover: `function () { $("#resultat").text("Événement mouseover reçu."); }`,
      mouseup: `function () { $("#resultat").text("Événement mouseup reçu."); }`,
      resize: `function () { $("#resultat").text("Événement resize reçu."); }`,
      scroll: `function () { $("#resultat").text("Événement scroll reçu."); }`,
      select: `function () { $("#resultat").text("Événement select reçu."); }`,
      submit: `function (event) { event.preventDefault(); $("#resultat").text("Événement submit reçu."); }`,
      hover: `function () { $("#resultat").text("Pointeur entré."); }, function () { $("#resultat").text("Pointeur sorti."); }`,
      ajaxComplete: `function () { $("#resultat").text("Requête Ajax terminée."); }`,
      ajaxError: `function () { $("#resultat").text("Requête Ajax en erreur."); }`,
      ajaxSend: `function () { $("#resultat").text("Requête Ajax envoyée."); }`,
      ajaxStart: `function () { $("#resultat").text("Une requête Ajax a commencé."); }`,
      ajaxStop: `function () { $("#resultat").text("Toutes les requêtes Ajax sont terminées."); }`,
      ajaxSuccess: `function () { $("#resultat").text("Requête Ajax réussie."); }`,
      wrap: `"<div class='boite'></div>"`, wrapAll: `"<div class='boite'></div>"`,
      wrapInner: `"<strong></strong>"`, append: `"<span>Élément ajouté</span>"`, prepend: `"<span>Élément ajouté</span>"`,
      eq: "0", get: "0", index: "", replaceWith: `"<p>Contenu remplacé.</p>`,
      animate: `{ opacity: 0.5 }`, delay: "100", trigger: `"click"`, triggerHandler: `"click"`
    }[method] ?? "";
    const receiver = /^ajax/.test(method) ? `$(document)` : `$("#cible")`;
    const invocation = `${receiver}.${method}(${args})`;
    const methodHtml = ["find", "children", "has", "parent", "parents", "closest", "siblings"].includes(method)
      ? `<div><ul id="cible"><li>Premier</li><li>Deuxième</li></ul></div>\n<p id="resultat"></p>`
      : ["val", "serialize", "serializeArray"].includes(method)
        ? `<form id="cible"><input name="prenom" value="Ada"></form>\n<p id="resultat"></p>`
        : method === "attr"
          ? `<a id="cible" href="#">Un lien</a>\n<p id="resultat"></p>`
          : method === "prop"
            ? `<input id="cible" type="checkbox">\n<p id="resultat"></p>`
            : method === "removeProp"
              ? `<button id="cible" disabled>Valider</button>\n<p id="resultat"></p>`
          : ["appendTo", "insertAfter", "insertBefore", "replaceAll"].includes(method)
            ? `<p id="cible">Texte à déplacer</p>\n<div id="resultat"></div>`
            : ["add"].includes(method)
              ? `<p id="cible">Premier élément</p>\n<p id="second">Deuxième élément</p>\n<p id="resultat"></p>`
              : method === "hasClass"
                ? `<p id="cible" class="carte">Élément avec classe</p>\n<p id="resultat"></p>`
                : ["filter", "not"].includes(method)
                  ? `<p id="cible" class="actif">Élément actif</p>\n<p id="resultat"></p>`
                : baseHtml;
    return {
      html: methodHtml,
      code: `$(function () {\n  const resultat = ${invocation};\n  const nombre = resultat && resultat.jquery ? resultat.length : resultat;\n  $("#resultat").text(nombre === undefined ? "API ${method} exécutée." : "Résultat : " + nombre);\n});`
    };
  }
  if (staticMethod) {
    const method = staticMethod[1];
    const specialCalls = {
      Callbacks: `const callbacks = $.Callbacks();\n  callbacks.add(function (message) { $("#resultat").text(message); });\n  callbacks.fire("Callback exécuté.");`,
      contains: `const resultat = $.contains($("#cible").get(0), $("#cible li").get(0));\n  $("#resultat").text("Élément enfant trouvé : " + resultat);`,
      data: `$.data($("#cible").get(0), "couleur", "vert");\n  $("#resultat").text($.data($("#cible").get(0), "couleur"));`,
      dequeue: `const element = $("#cible");\n  $.queue(element.get(0), function (next) {\n    $("#resultat").text("Fonction de la file exécutée.");\n    next();\n  });\n  $.dequeue(element.get(0));`,
      error: `try {\n    $.error("Exemple d’erreur jQuery");\n  } catch (erreur) {\n    $("#resultat").text(erreur.message);\n  }`,
      find: `const resultat = $.find("li", $("#cible").get(0));\n  $("#resultat").text(resultat.length + " éléments trouvés.");`,
      each: `$.each(["un", "deux"], function (index, valeur) {\n    $("#resultat").append(index + ": " + valeur + " ");\n  });`,
      map: `const resultat = $.map([1, 2, 3], function (valeur) { return valeur * 2; });\n  $("#resultat").text(resultat.join(", "));`,
      grep: `const resultat = $.grep([1, 2, 3, 4], function (valeur) { return valeur % 2 === 0; });\n  $("#resultat").text(resultat.join(", "));`,
      extend: `const resultat = $.extend({}, { prenom: "Ada" }, { langage: "JavaScript" });\n  $("#resultat").text(JSON.stringify(resultat));`,
      globalEval: `$.globalEval("document.querySelector('#resultat').textContent = 'Code exécuté.';");`,
      hasData: `const resultat = $.hasData($("#cible").get(0));\n  $("#resultat").text("Données jQuery présentes : " + resultat);`,
      inArray: `const resultat = $.inArray("poire", ["pomme", "poire", "prune"]);\n  $("#resultat").text("Index trouvé : " + resultat);`,
      isEmptyObject: `const resultat = $.isEmptyObject({});\n  $("#resultat").text("Objet vide : " + resultat);`,
      isPlainObject: `const resultat = $.isPlainObject({ prenom: "Ada" });\n  $("#resultat").text("Objet simple : " + resultat);`,
      isXMLDoc: `const resultat = $.isXMLDoc(document);\n  $("#resultat").text("Document XML : " + resultat);`,
      makeArray: `const resultat = $.makeArray(document.querySelectorAll("#cible li"));\n  $("#resultat").text("Éléments convertis : " + resultat.length);`,
      getJSON: `$.getJSON("https://jsonplaceholder.typicode.com/posts/1")\n    .done(function (article) { $("#resultat").text(article.title); })\n    .fail(function () { $("#resultat").text("Requête impossible."); });`,
      getScript: `$.getScript("https://code.jquery.com/jquery-${jqueryVersion}.min.js")\n    .done(function () { $("#resultat").text("Script chargé."); })\n    .fail(function () { $("#resultat").text("Chargement impossible."); });`,
      param: `const resultat = $.param({ recherche: "jQuery", page: 2 });\n  $("#resultat").text(resultat);`,
      parseHTML: `const resultat = $.parseHTML("<strong>Un élément créé</strong>");\n  $("#resultat").append(resultat);`,
      parseXML: `const resultat = $.parseXML("<note><texte>Bonjour</texte></note>");\n  $("#resultat").text(resultat.querySelector("texte").textContent);`,
      htmlPrefilter: `const resultat = $.htmlPrefilter("<p>Un paragraphe</p>");\n  $("#resultat").text(resultat);`,
      merge: `const resultat = $.merge(["pomme"], ["poire", "prune"]);\n  $("#resultat").text(resultat.join(", "));`,
      noConflict: `const jq = $.noConflict();\n  jq("#resultat").text("jQuery reste accessible sous le nom jq.");`,
      noop: `$.noop();\n  $("#resultat").text("La fonction vide a été appelée.");`,
      proxy: `function saluer() {\n    $("#resultat").text("Bonjour " + this.prenom + " !");\n  }\n  const saluerAda = $.proxy(saluer, { prenom: "Ada" });\n  saluerAda();`,
      post: `$.post("https://jsonplaceholder.typicode.com/posts", { title: "Bonjour", body: "Exemple", userId: 1 })\n    .done(function (article) { $("#resultat").text("Article créé : " + article.id); })\n    .fail(function () { $("#resultat").text("Requête impossible."); });`,
      queue: `const element = $("#cible").get(0);\n  $.queue(element, function (next) {\n    $("#resultat").text("Fonction ajoutée à la file exécutée.");\n    next();\n  });\n  $.dequeue(element);`,
      removeData: `$.data($("#cible").get(0), "exemple", "valeur");\n  $.removeData($("#cible").get(0), "exemple");\n  $("#resultat").text("Donnée retirée : " + !$.hasData($("#cible").get(0)));`,
      uniqueSort: `const resultat = $.uniqueSort([$("#cible li").get(0), $("#cible li").get(0), $("#cible li").get(1)]);\n  $("#resultat").text("Éléments uniques : " + resultat.length);`
    };
    const call = specialCalls[method] || `const resultat = $.${method}();\n  $("#resultat").text(resultat === undefined ? "API ${method} exécutée." : String(resultat));`;
    const listHtml = `<ul id="cible"><li>Un</li><li>Deux</li></ul>\n<p id="resultat"></p>`;
    const needsList = ["contains", "find", "makeArray", "uniqueSort"].includes(method);
    return { html: needsList ? listHtml : baseHtml, code: `$(function () {\n  ${call.replaceAll("\n", "\n  ")}\n});` };
  }

  if (/^event\./i.test(name)) {
    const property = name.split(".")[1].replace(/\(.*$/, "");
    const value = /\(\)$/.test(name) ? `event.${property}()` : `event.${property}`;
    return { html: `<button id="action">Cliquez ici</button><p id="resultat"></p>`, code: `$(function () {\n  $("#action").on("click", function (event) {\n    $("#resultat").text("event.${property} = " + ${value});\n  });\n});` };
  }

  if (name === "jQuery.fn.extend()") {
    return { html: baseHtml, code: `$(function () {\n  $.fn.saluer = function () {\n    return this.each(function () {\n      $(this).text("Bonjour depuis une méthode ajoutée.");\n    });\n  };\n\n  $("#titre").saluer();\n});` };
  }

  const instanceProperty = name.match(/^\.([\w$]+)$/);
  if (instanceProperty) {
    const property = instanceProperty[1];
    return { html: baseHtml, code: `$(function () {\n  const resultat = $("#titre").${property};\n  $("#resultat").text("${property} = " + resultat);\n});` };
  }
  const staticProperty = name.match(/^jQuery\.(.+)$/);
  if (staticProperty) {
    const property = staticProperty[1];
    return { html: baseHtml, code: `$(function () {\n  const resultat = $.${property};\n  $("#resultat").text("${property} = " + resultat);\n});` };
  }

  return { html: baseHtml, code: `$(function () {\n  $("#resultat").text(${JSON.stringify(entry.officialDescription)});\n});` };
}

function formatMarkup(markup) {
  const tokens = markup.match(/<([a-z][\w:-]*)(?:\s[^>]*)?>[^<]*<\/\1\s*>|<\/?[a-z][^>]*>|[^<]+/gi) || [];
  const voidTags = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"]);
  let depth = 0;
  const lines = [];
  for (const rawToken of tokens) {
    const token = rawToken.trim();
    if (!token) continue;
    const closing = token.match(/^<\/([a-z][\w:-]*)/i);
    const compactPair = token.match(/^<([a-z][\w:-]*)\b[^>]*>[^<]*<\/\1\s*>$/i);
    if (closing) depth = Math.max(0, depth - 1);
    lines.push(`${"  ".repeat(depth)}${token}`);
    const opening = token.match(/^<([a-z][\w:-]*)\b/i);
    if (opening && !closing && !compactPair && !voidTags.has(opening[1].toLowerCase()) && !token.endsWith("/>")) depth++;
  }
  return lines.join("\n");
}

function indentLines(text, spaces) {
  return text.split("\n").map(line => `${" ".repeat(spaces)}${line}`).join("\n");
}

function conciseScript(code) {
  if (!code.startsWith("$(function () {\n") || !code.endsWith("\n});")) return code;
  return code.slice("$(function () {\n".length, -"\n});".length)
    .split("\n")
    .map(line => line.startsWith("  ") ? line.slice(2) : line)
    .join("\n");
}

function makeFullPage(entry) {
  const example = makeGenericExample(entry);
  const code = conciseScript(example.code);
  let html = example.html;
  if (code.includes("#resultat") && !html.includes('id="resultat"')) html += `\n<p id="resultat"></p>`;
  const styles = [];
  if (/"important"/.test(code)) styles.push(".important { color: #8b352d; font-weight: bold; }");
  if (/"ouverte"/.test(code)) styles.push(".ouverte { background: #e8f0df; }");
  if (/"selectionne"/.test(code)) styles.push(".selectionne { background: #e8f0df; }");
  const styleBlock = styles.length ? `  <style>\n${indentLines(styles.join("\n"), 4)}\n  </style>\n` : "";
  return `<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="color-scheme" content="dark">
  <title>${escapeHtml(entry.name)}</title>
${styleBlock}  <script src="https://code.jquery.com/jquery-${jqueryVersion}.min.js"></script>
</head>
<body>
${indentLines(formatMarkup(html), 2)}
  <script>
${indentLines(code, 4)}
  </script>
</body>
</html>`;
}

function apiGroup(item) {
  const categories = `${item.category} ${item.officialCategory || ""}`.toLowerCase();
  const name = item.name.toLowerCase();
  if (/\bselector\b/.test(name) || /^[:*]/.test(name) || /selectors/.test(categories)) return "Sélecteurs";
  if (/callbacks/.test(categories) || name.startsWith("callbacks.")) return "Callbacks";
  if (/deferred/.test(categories) || name.startsWith("deferred.") || name === "jQuery.when()") return "Deferred";
  if (/\bajax\b/.test(categories) || name.includes("ajax")) return "Ajax";
  if (/\battributes?\b/.test(categories) || categories.includes("attributs et styles")) return "Attributs";
  if (/\bcss\b|\boffset\b/.test(categories)) return "CSS et dimensions";
  if (/\bmanipulation\b/.test(categories)) return "Manipulation du DOM";
  if (/\btraversing\b|\bparcours du dom\b/.test(categories)) return "Parcours du DOM";
  if (/\bevents?\b|\bevent object\b|\bévénements\b/.test(categories) || /\bevent$/i.test(item.name) || /^event\./i.test(item.name)) return "Événements";
  if (/\beffects?\b|\beffets\b/.test(categories)) return "Effets";
  if (/\bforms?\b|\bformulaires\b/.test(categories)) return "Formulaires";
  if (/\bdata\b|\bdonnées\b/.test(categories)) return "Données";
  if (/\butilities\b|\butility\b|\bfonctions utilitaires\b/.test(categories)) return "Fonctions utilitaires";
  if (/\bproperties\b|\bpropriétés\b/.test(categories) || /^\.?(length|jquery)$/.test(name)) return "Propriétés";
  if (/\binternals\b/.test(categories)) return "Internes";
  if (/\bcore\b|\bcoeur jQuery\b/.test(categories)) return "Cœur de jQuery";
  if (/\bmiscellaneous\b|\bautres\b/.test(categories)) return "Divers";
  return "Autres API";
}

const apiGroupOrder = ["Sélecteurs", "Attributs", "CSS et dimensions", "Manipulation du DOM", "Parcours du DOM", "Événements", "Effets", "Formulaires", "Ajax", "Callbacks", "Deferred", "Données", "Fonctions utilitaires", "Propriétés", "Cœur de jQuery", "Internes", "Divers", "Autres API"];
const apiSortName = name => name.replace(/^[^a-z\d]+/i, "");
const compareApiNames = (a, b) => apiSortName(a.name).localeCompare(apiSortName(b.name), "fr", { sensitivity: "base" });

function renderList(search = "") {
  const query = search.trim().toLocaleLowerCase("fr");
  const matching = methods
    .filter(item => `${item.name} ${apiGroup(item)} ${item.category} ${item.explanation} ${item.officialDescription}`.toLocaleLowerCase("fr").includes(query))
    .sort(compareApiNames);
  $("#api-count").text(`${matching.length} / ${methods.length}`);
  if (!matching.length) {
    $("#api-list").html(`<p class="no-results">Aucune API ne correspond.</p>`);
    return;
  }

  const groups = new Map();
  matching.forEach(item => {
    const group = apiGroup(item);
    if (!groups.has(group)) groups.set(group, []);
    groups.get(group).push(item);
  });
  const orderedGroups = [...groups.keys()].sort((a, b) => apiGroupOrder.indexOf(a) - apiGroupOrder.indexOf(b));
  const items = orderedGroups.map(group => {
    let previousLetter = "";
    const entries = groups.get(group).map(item => {
      const sortableName = item.name.replace(/^[^a-z\d]+/i, "");
      const letter = (sortableName.charAt(0) || "#").toLocaleUpperCase("fr");
      const letterHeading = letter !== previousLetter ? `<h3 class="letter-heading">${escapeHtml(letter)}</h3>` : "";
      previousLetter = letter;
      const active = state.selected?.url === item.url ? " active" : "";
      const deprecated = /Deprecated/i.test(item.officialCategory || item.category) ? ` <span class="deprecated-tag">Obsolète</span>` : "";
      return `${letterHeading}<button type="button" class="api-link${active}" data-url="${escapeHtml(item.url)}">${escapeHtml(item.name)}${deprecated}</button>`;
    }).join("");
    return `<section class="api-group"><h2 class="group-heading">${escapeHtml(group)}</h2>${entries}</section>`;
  }).join("");
  $("#api-list").html(items);
}

function explainEntry(item) {
  if (item.explanation) return item.explanation;
  const name = item.name;
  const category = item.category.toLowerCase();
  let explanation;

  if (/\bselector\b/i.test(name) || /^[:*]/.test(name)) {
    const selector = name.match(/\[[^\]]+\]/)?.[0] || name.match(/[“"]([^”"]+)[”"]/)?.[1] || name.match(/^[:*][^\s]*/)?.[0] || name.replace(/\s+Selector.*$/i, "");
    explanation = `Le sélecteur « ${selector} » retrouve les éléments correspondants dans la page. L’exemple montre combien d’éléments sont sélectionnés.`;
  } else if (/\bevent$/i.test(name)) {
    const eventName = name.replace(/\s+event$/i, "");
    explanation = `Cette entrée décrit l’événement « ${eventName} ». L’exemple y attache un gestionnaire avec .on() pour réagir quand l’événement se produit.`;
  } else if (/^event\./i.test(name)) {
    explanation = `Cette propriété ou méthode de l’objet event donne accès aux détails de l’événement reçu par le gestionnaire.`;
  } else if (/callbacks\.|Callbacks Object/i.test(name)) {
    explanation = `Cette API gère une liste de fonctions de rappel : on peut l’alimenter, la déclencher ou modifier son état.`;
  } else if (/deferred\.|Deferred Object|jQuery\.when/i.test(name)) {
    explanation = `Cette API sert à suivre une opération asynchrone et à réagir quand elle réussit, échoue ou progresse.`;
  } else if (/ajax/i.test(category) || /jQuery\.(ajax|get|post)/i.test(name)) {
    explanation = `Cette API concerne les requêtes Ajax : elle permet d’envoyer ou de suivre une requête sans recharger la page.`;
  } else if (/effect/i.test(category)) {
    explanation = `Cette méthode affiche, masque ou anime les éléments sélectionnés. Les paramètres contrôlent l’effet ou sa durée.`;
  } else if (/event/i.test(category)) {
    explanation = `Cette méthode permet d’écouter, de retirer ou de déclencher un événement sur un élément de la page.`;
  } else if (/travers/i.test(category)) {
    explanation = `Cette méthode parcourt une sélection ou les éléments voisins dans le DOM pour retrouver les éléments utiles.`;
  } else if (/manipulation/i.test(category)) {
    explanation = `Cette méthode lit, ajoute, remplace ou retire du contenu dans la structure HTML de la page.`;
  } else if (/attribute|css|style/i.test(category)) {
    explanation = `Cette méthode lit ou modifie une classe, un attribut, une propriété ou un style d’un élément HTML.`;
  } else if (/form/i.test(category)) {
    explanation = `Cette API aide à lire ou à traiter les valeurs et les événements d’un formulaire.`;
  } else if (/selector/i.test(category)) {
    explanation = `Cette entrée décrit une règle de sélection jQuery qui permet de cibler une partie précise du document.`;
  } else if (/property/i.test(category)) {
    explanation = `Cette propriété expose une information sur jQuery, un élément sélectionné ou un événement.`;
  } else if (/core/i.test(category)) {
    explanation = `Cette fonction appartient au cœur de jQuery et sert à créer ou à compléter une sélection jQuery.`;
  } else if (/utility|utilities|data/i.test(category)) {
    explanation = `Cette fonction utilitaire facilite une opération courante en JavaScript ou sur les données associées aux éléments.`;
  } else {
    explanation = `Cette entrée documente ${name} dans jQuery Core. L’exemple montre son usage de base ; la fiche officielle donne les signatures et les cas particuliers.`;
  }

  explanation = `${name} — ${explanation}`;
  if (/deprecated/i.test(item.category)) explanation += " La documentation la marque comme dépréciée ; préférez l’API de remplacement lorsqu’elle est indiquée.";
  return explanation;
}

function renderExample(item) {
  state.selected = item;
  state.page = makeFullPage(item);
  $("#api-list .api-link").removeClass("active").filter(`[data-url="${CSS.escape(item.url)}"]`).addClass("active");
  $("#api-category").text(item.category);
  $("#api-title").text(item.name);
  $("#api-explanation").text(explainEntry(item));
  $("#api-description").text(item.officialDescription);
  $("#page-code").html(highlightPageCode(state.page));
  $("#api-doc-link").attr("href", `${item.url}?version=4`);
  $("#example-note").text(/Ajax/i.test(item.category)
    ? "La requête Ajax a besoin d’une connexion Internet. L’aperçu utilise jQuery 4.1.0."
    : "L’aperçu exécute cette page avec jQuery 4.1.0.");
  refreshPreview();
}

function refreshPreview() {
  if (!state.page) return;
  document.getElementById("result-frame").srcdoc = state.page;
}

$(function () {
  renderList();
  const firstExample = methods.slice().sort((a, b) => apiGroupOrder.indexOf(apiGroup(a)) - apiGroupOrder.indexOf(apiGroup(b)) || compareApiNames(a, b))[0];
  if (firstExample) renderExample(firstExample);
  $("#api-search").on("input", function () { renderList($(this).val()); });
  $("#api-list").on("click", ".api-link", function () {
    const item = methods.find(entry => entry.url === $(this).data("url"));
    if (item) renderExample(item);
  });
  $("#run-example").on("click", refreshPreview);
  $(".copy-button").on("click", async function () {
    try {
      await navigator.clipboard.writeText(state.page);
      $(this).text("Copié !");
      const button = this;
      setTimeout(() => $(button).text("Copier la page"), 1200);
    } catch {
      $(this).text("Copie indisponible");
    }
  });
});
