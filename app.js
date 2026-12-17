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

const selectorExplanations = {
  "*": "Sélectionne chaque élément HTML du document. La sélection inclut les conteneurs et leurs descendants, pas seulement les éléments visibles.",
  ".class": "Sélectionne tous les éléments portant la classe indiquée ; un élément peut avoir d’autres classes en plus.",
  "element": "Sélectionne toutes les balises du type demandé, par exemple `p` pour les paragraphes.",
  "#id": "Sélectionne l’élément qui porte cet identifiant. Un identifiant devrait être unique dans la page.",
  "[name]": "Sélectionne les éléments qui possèdent cet attribut, quelle que soit sa valeur.",
  "attribute-prefix": "Sélectionne les éléments dont l’attribut vaut exactement la valeur donnée ou commence par cette valeur suivie d’un tiret. Par exemple, `fr` correspond à `fr` et `fr-CA`, mais pas à `français`.",
  "attribute-contains": "Sélectionne les éléments dont la valeur de l’attribut contient la suite de caractères demandée, même au milieu d’un mot.",
  "attribute-word": "Sélectionne les éléments dont l’attribut contient le mot demandé, séparé des autres valeurs par des espaces.",
  "attribute-ends": "Sélectionne les éléments dont la valeur de l’attribut se termine exactement par la chaîne demandée ; la comparaison respecte la casse.",
  "attribute-equals": "Sélectionne les éléments dont la valeur entière de l’attribut est égale à la valeur indiquée.",
  "attribute-not-equals": "Sélectionne les éléments dont l’attribut a une autre valeur, mais aussi ceux qui ne possèdent pas cet attribut. Ce comportement est plus large qu’une simple négation de `[name=value]`.",
  "attribute-starts": "Sélectionne les éléments dont la valeur de l’attribut commence exactement par la chaîne demandée.",
  ":animated": "Sélectionne les éléments sur lesquels une animation jQuery est en cours au moment de la recherche. Une animation CSS seule n’est pas détectée.",
  ":button": "Sélectionne les balises `<button>` ainsi que les champs `<input type=\"button\">`.",
  ":checkbox": "Sélectionne les champs `<input type=\"checkbox\">`, qu’ils soient cochés ou non.",
  ":checked": "Sélectionne les cases à cocher cochées et les options `<option>` sélectionnées. Il ne cible pas les boutons radio non cochés.",
  ":contains()": "Sélectionne les éléments dont le texte, y compris celui de leurs descendants, contient la chaîne indiquée. La recherche respecte la casse.",
  ":disabled": "Sélectionne les contrôles de formulaire désactivés, par exemple ceux qui portent l’attribut `disabled`.",
  ":empty": "Sélectionne les éléments qui n’ont aucun enfant : ni balise, ni texte, ni commentaire. Un espace entre les balises suffit donc à les rendre non vides.",
  ":enabled": "Sélectionne les contrôles de formulaire activés, c’est-à-dire ceux qui ne sont pas désactivés.",
  ":eq()": "Dans la sélection produite jusque-là, prend l’élément à l’index donné. L’index commence à zéro : `:eq(1)` désigne le deuxième élément.",
  ":even": "Parmi les résultats précédents, sélectionne les positions paires en comptant à partir de zéro : 0, 2, 4… Le premier résultat est donc inclus.",
  ":file": "Sélectionne les champs `<input type=\"file\">` utilisés pour choisir un fichier.",
  ":first": "Ne conserve que le premier élément de la sélection courante. Il s’agit du premier résultat, pas nécessairement du premier enfant dans le DOM.",
  ":first-child": "Sélectionne les éléments qui sont le premier enfant de leur parent, quel que soit leur type de balise.",
  ":first-of-type": "Sélectionne le premier enfant de chaque parent ayant le même nom de balise. Un `<p>` peut donc être premier de son type même si un `<h2>` le précède.",
  ":focus": "Sélectionne l’élément qui a actuellement le focus clavier, par exemple le champ dans lequel l’utilisateur peut saisir du texte.",
  ":gt()": "Dans la sélection courante, conserve les éléments dont l’index est supérieur à la valeur donnée. `:gt(0)` écarte le premier résultat et garde les suivants.",
  ":has()": "Sélectionne les éléments qui possèdent au moins un descendant correspondant au sélecteur intérieur. Ici, c’est le parent qui est retourné, pas son descendant.",
  ":header": "Sélectionne les titres HTML de `<h1>` à `<h6>`, quel que soit leur niveau.",
  ":hidden": "Sélectionne les éléments que jQuery considère masqués, notamment ceux avec `display: none`, sans dimensions, ou les champs `type=hidden`. Un élément avec `visibility: hidden` ou `opacity: 0` reste généralement considéré comme visible par jQuery s’il occupe de l’espace.",
  ":image": "Sélectionne les champs `<input type=\"image\">`, utilisés comme boutons d’envoi illustrés.",
  ":input": "Sélectionne les contrôles de formulaire (`input`, `select`, `textarea` et `button`). Contrairement à un sélecteur CSS de balise, il regroupe plusieurs types d’éléments.",
  ":lang()": "Sélectionne les éléments dont la langue déclarée correspond au code fourni, ou qui héritent de cette langue depuis un ancêtre.",
  ":last": "Ne conserve que le dernier élément de la sélection courante.",
  ":last-child": "Sélectionne les éléments qui sont le dernier enfant de leur parent, quel que soit leur type de balise.",
  ":last-of-type": "Sélectionne le dernier enfant de chaque parent ayant le même nom de balise.",
  ":lt()": "Dans la sélection courante, conserve les éléments dont l’index est inférieur à la valeur donnée. `:lt(2)` garde les index 0 et 1.",
  ":not()": "Sélectionne les éléments qui ne correspondent pas au sélecteur intérieur. On peut ainsi exclure une classe ou un type précis d’une sélection plus large.",
  ":nth-child()": "Sélectionne un enfant selon sa position parmi tous les enfants de son parent. La numérotation commence à 1 et accepte aussi des formules comme `2n+1`.",
  ":nth-last-child()": "Comme `:nth-child()`, mais la position est comptée depuis le dernier enfant vers le premier.",
  ":nth-last-of-type()": "Compte depuis la fin, en ne considérant que les frères de même type de balise.",
  ":nth-of-type()": "Sélectionne une position parmi les frères qui ont le même type de balise ; les autres types de balises ne comptent pas.",
  ":odd": "Parmi les résultats précédents, sélectionne les positions impaires en comptant à partir de zéro : 1, 3, 5… Le deuxième résultat est donc le premier inclus.",
  ":only-child": "Sélectionne un élément qui est l’unique enfant de son parent, tous types de balises confondus.",
  ":only-of-type": "Sélectionne un élément qui est le seul enfant de son parent portant ce nom de balise ; d’autres types de balises peuvent être présents.",
  ":parent": "Sélectionne les éléments qui ont au moins un enfant, y compris un simple nœud de texte. C’est l’inverse pratique de `:empty`.",
  ":password": "Sélectionne les champs `<input type=\"password\">`.",
  ":radio": "Sélectionne les champs `<input type=\"radio\">`.",
  ":reset": "Sélectionne les contrôles qui réinitialisent un formulaire : `<input type=\"reset\">` et `<button type=\"reset\">`.",
  ":root": "Sélectionne l’élément racine du document, généralement `<html>` dans une page HTML.",
  ":selected": "Sélectionne les options `<option>` choisies dans une liste `<select>`. Pour les cases cochées et options, `:checked` est plus général.",
  ":submit": "Sélectionne les contrôles qui soumettent un formulaire : champs `type=\"submit\"` et boutons de soumission.",
  ":target": "Sélectionne l’élément dont l’identifiant correspond au fragment de l’URL, par exemple `#details` dans `page.html#details`.",
  ":text": "Sélectionne les champs `<input type=\"text\">`. Ce sélecteur jQuery exclut les autres types d’`input`.",
  ":visible": "Sélectionne les éléments qui occupent de l’espace selon jQuery. Ils peuvent tout de même avoir `visibility: hidden` ou `opacity: 0` : ce sélecteur ne vérifie pas s’ils sont perceptibles à l’œil ni s’ils sont dans la zone actuellement affichée."
};

const relationshipSelectorExplanations = {
  "Child Selector": "Le signe `>` limite la recherche aux enfants directs. Un descendant plus profond ne correspond pas.",
  "Descendant Selector": "L’espace entre les deux sélecteurs recherche à n’importe quelle profondeur dans le sous-arbre de l’ancêtre.",
  "Next Adjacent Selector": "Le signe `+` cible le frère immédiatement après le premier élément ; un élément intermédiaire empêche la correspondance.",
  "Next Siblings Selector": "Le signe `~` cible tous les frères suivants qui correspondent, même s’ils ne sont pas immédiatement voisins.",
  "Multiple Selector": "La virgule réunit plusieurs sélecteurs en une seule sélection. Un élément qui correspond à plusieurs parties n’est retourné qu’une fois."
};

const apiExplanations = {
  ".add()": "Ajoute des éléments DOM ou une autre sélection jQuery aux résultats actuels et renvoie une nouvelle sélection combinée.",
  ".addBack()": "Réunit la sélection actuelle avec la sélection précédente conservée par une opération de parcours ; un sélecteur optionnel peut filtrer les éléments réajoutés.",
  ".after()": "Insère le contenu fourni comme frère après chaque élément ciblé. Contrairement à `.append()`, l’élément ajouté n’est pas placé à l’intérieur de la cible.",
  ".appendTo()": "Déplace ou insère les éléments sélectionnés à la fin de chaque cible. À la différence de `.append()`, la sélection à déplacer est l’objet de départ.",
  ".before()": "Insère le contenu fourni comme frère avant chaque élément ciblé, sans l’ajouter à l’intérieur de celui-ci.",
  ".animate()": "Anime des propriétés CSS numériques vers les valeurs demandées. La durée, l’accélération et les fonctions de fin peuvent être précisées ; les propriétés non animables sont ignorées.",
  ".clearQueue()": "Retire de la file d’animation les fonctions qui n’ont pas encore commencé. L’animation en cours continue ; utilisez `.stop()` pour l’interrompre.",
  ".delay()": "Ajoute une attente à la file d’animations de la sélection. Elle retarde les étapes suivantes sans bloquer le navigateur.",
  ".dequeue()": "Démarre l’étape suivante de la file nommée pour les éléments sélectionnés. C’est surtout utile pour faire avancer une file personnalisée.",
  ".detach()": "Retire les éléments du document tout en conservant leurs données jQuery et leurs gestionnaires d’événements, afin de pouvoir les réinsérer ensuite.",
  ".each()": "Appelle une fonction pour chaque élément de la sélection. Dans le rappel, `this` désigne l’élément DOM courant ; retourner `false` arrête la boucle.",
  ".empty()": "Supprime tous les enfants des éléments ciblés, mais garde ces éléments eux-mêmes dans le document.",
  ".end()": "Revient à la sélection précédente dans la chaîne jQuery, par exemple après `.find()` ou `.filter()`.",
  ".eq()": "Réduit la sélection à l’élément situé à l’index indiqué, avec une numérotation à partir de zéro. Un index négatif compte depuis la fin.",
  ".even()": "Garde les éléments aux index pairs de la sélection, en commençant à zéro : le premier, le troisième, etc.",
  ".filter()": "Conserve uniquement les éléments de la sélection qui correspondent au sélecteur ou à la fonction fournie.",
  ".find()": "Recherche les descendants qui correspondent au sélecteur ; l’élément de départ lui-même n’est jamais inclus.",
  ".finish()": "Arrête les animations en cours et termine immédiatement les animations restantes dans la file, en exécutant leurs états finaux.",
  ".first()": "Renvoie une sélection contenant uniquement le premier élément de la sélection courante.",
  ".get()": "Renvoie l’élément DOM natif à l’index demandé, ou un tableau d’éléments natifs sans argument. Le résultat n’est plus un objet jQuery.",
  ".has()": "Garde les éléments qui contiennent au moins un descendant correspondant. Il renvoie les parents correspondants, contrairement à `.find()` qui renvoie les descendants.",
  ".index()": "Calcule une position à partir de zéro : sans argument, parmi les frères ; avec un élément, dans la sélection ; avec un sélecteur, dans les éléments correspondants du document.",
  ".insertAfter()": "Insère les éléments de départ après chaque cible indiquée et renvoie les éléments déplacés, ce qui facilite le chaînage à partir du contenu.",
  ".insertBefore()": "Insère les éléments de départ avant chaque cible indiquée et renvoie les éléments déplacés.",
  ".is()": "Renvoie `true` si au moins un élément de la sélection correspond au sélecteur ou au test fourni. La méthode répond à une question, elle ne renvoie pas une sélection filtrée.",
  ".last()": "Renvoie une sélection contenant uniquement le dernier élément de la sélection courante.",
  ".map()": "Transforme chaque élément avec une fonction de rappel et renvoie les valeurs produites dans une nouvelle sélection jQuery ; les résultats `null` sont écartés.",
  ".next()": "Récupère le frère immédiatement suivant de chaque élément, éventuellement seulement s’il correspond au sélecteur fourni.",
  ".nextAll()": "Récupère tous les frères qui suivent chaque élément ; un sélecteur optionnel filtre ces résultats.",
  ".nextUntil()": "Récupère les frères suivants jusqu’à l’élément limite, sans inclure cette limite. On peut aussi filtrer les frères recueillis.",
  ".not()": "Retire de la sélection les éléments qui correspondent au sélecteur donné ; c’est le complément de `.filter()`.",
  ".odd()": "Garde les éléments aux index impairs de la sélection, en commençant à zéro : le deuxième, le quatrième, etc.",
  ".offsetParent()": "Trouve l’ancêtre le plus proche qui sert de référence au positionnement CSS de l’élément.",
  ".off()": "Détache les gestionnaires ajoutés avec `.on()`. On peut préciser l’événement, le sélecteur de délégation et la fonction pour ne retirer qu’un gestionnaire précis.",
  ".on()": "Associe une fonction à un ou plusieurs événements. Avec un sélecteur en deuxième argument, le gestionnaire est délégué aux descendants correspondants, y compris ceux ajoutés plus tard.",
  ".one()": "Associe un gestionnaire qui se désactive après sa première exécution pour chaque élément et chaque type d’événement.",
  ".parents()": "Renvoie tous les ancêtres de chaque élément, du parent vers la racine ; un sélecteur optionnel filtre la liste.",
  ".parentsUntil()": "Remonte les ancêtres jusqu’à l’élément limite sans inclure celui-ci, avec possibilité de filtrer les résultats.",
  ".position()": "Lit la position de l’élément par rapport à son parent de positionnement. Contrairement à `.offset()`, le résultat n’est pas relatif au document.",
  ".prepend()": "Insère le contenu au début de chaque élément ciblé, à l’intérieur de celui-ci.",
  ".prependTo()": "Insère les éléments sélectionnés au début de chaque cible ; la sélection de départ indique le contenu à déplacer.",
  ".prev()": "Récupère le frère immédiatement précédent de chaque élément, éventuellement filtré par un sélecteur.",
  ".prevAll()": "Récupère tous les frères précédents. L’ordre renvoyé suit l’ordre inverse du document.",
  ".prevUntil()": "Récupère les frères précédents jusqu’à l’élément limite, sans inclure celui-ci.",
  ".promise()": "Crée une promesse jQuery résolue lorsque les files d’animations concernées ont terminé leur travail sur la sélection.",
  ".queue()": "Consulte ou modifie la file de fonctions d’un élément, souvent la file `fx` utilisée par les animations jQuery.",
  ".siblings()": "Récupère les autres éléments qui partagent le même parent ; l’élément de départ lui-même est exclu.",
  ".slice()": "Renvoie une portion de la sélection selon des index de début et de fin, comme `Array.prototype.slice()`.",
  ".stop()": "Arrête l’animation en cours. Les options permettent aussi de vider la file ou de terminer immédiatement l’animation à son état final.",
  ".toArray()": "Convertit la sélection en tableau d’éléments DOM natifs, ce qui permet d’utiliser directement les méthodes JavaScript de tableau.",
  ".trigger()": "Déclenche l’événement indiqué sur chaque élément et exécute ses gestionnaires jQuery ainsi que les comportements associés.",
  ".triggerHandler()": "Déclenche les gestionnaires jQuery uniquement sur le premier élément, sans remonter l’événement dans le DOM ni lancer son comportement natif.",
  ".uniqueSort()": "Trie les éléments DOM dans l’ordre du document et supprime les doublons de la sélection.",
  ".unwrap()": "Retire le parent de chaque élément sélectionné tout en laissant les éléments et leur contenu en place.",
  ".wrap()": "Place chaque élément sélectionné dans sa propre copie de la structure HTML fournie.",
  ".wrapAll()": "Place toute la sélection dans une seule structure HTML, au lieu de créer un conteneur par élément.",
  ".wrapInner()": "Place le contenu de chaque élément dans la structure fournie, sans envelopper l’élément extérieur lui-même.",
  ".fadeIn()": "Affiche progressivement les éléments en faisant varier leur opacité ; un élément masqué redevient visible.",
  ".fadeOut()": "Fait disparaître progressivement les éléments en réduisant leur opacité, puis les masque à la fin.",
  ".fadeTo()": "Anime l’opacité des éléments jusqu’à une valeur donnée sans les masquer automatiquement lorsque cette valeur atteint zéro.",
  ".fadeToggle()": "Inverse l’état visible ou masqué avec un fondu, en choisissant automatiquement le sens selon l’état actuel.",
  ".hide()": "Masque les éléments en modifiant leur affichage ; une durée optionnelle permet d’animer la disparition.",
  ".show()": "Rend visibles les éléments masqués ; une durée optionnelle permet d’animer leur apparition.",
  ".slideDown()": "Affiche les éléments masqués avec une animation de hauteur vers le bas.",
  ".slideUp()": "Masque les éléments avec une animation de hauteur vers le haut.",
  ".slideToggle()": "Affiche ou masque les éléments avec une animation verticale, selon leur état actuel.",
  ".toggle()": "Inverse l’affichage des éléments. Un argument booléen peut imposer explicitement l’état visible ou masqué.",
  ".load()": "Effectue une requête HTTP pour récupérer du contenu et l’insère dans les éléments ciblés ; un sélecteur peut extraire une partie du HTML reçu.",
  ".serialize()": "Encode les champs de formulaire admissibles en chaîne de requête `clé=valeur`, prête à être envoyée avec une requête HTTP.",
  ".serializeArray()": "Renvoie les champs de formulaire sous forme de tableau d’objets `{ name, value }`, plutôt qu’en chaîne encodée.",
  ".scrollLeft()": "Lit ou règle le défilement horizontal d’un élément.",
  ".scrollTop()": "Lit ou règle le défilement vertical d’un élément.",
  ".outerHeight()": "Lit ou règle la hauteur en incluant le remplissage et les bordures ; un argument permet aussi d’inclure les marges.",
  ".outerWidth()": "Lit ou règle la largeur en incluant le remplissage et les bordures ; un argument permet aussi d’inclure les marges.",
  ".innerHeight()": "Lit ou règle la hauteur intérieure, remplissage compris mais bordures et marges exclues.",
  ".innerWidth()": "Lit ou règle la largeur intérieure, remplissage compris mais bordures et marges exclues.",
  ".width()": "Lit la largeur calculée du contenu du premier élément ou règle cette largeur pour tous les éléments sélectionnés, sans compter remplissage et bordures.",
  ".height()": "Lit la hauteur calculée du contenu du premier élément ou règle cette hauteur pour tous les éléments sélectionnés, sans compter remplissage et bordures.",
  ".offset()": "Lit la position d’un élément par rapport au coin supérieur gauche du document, ou la règle. Elle ne dépend pas du parent de positionnement.",
  ".data()": "Lit ou enregistre une donnée associée à un élément dans le cache jQuery, sans créer ni modifier un attribut `data-*` dans le HTML.",
  ".removeData()": "Efface une donnée du cache jQuery pour les éléments ciblés ; cela ne supprime pas l’attribut HTML `data-*` correspondant.",
  ".removeProp()": "Supprime une propriété JavaScript ajoutée à un élément. Pour un attribut HTML comme `disabled`, utilisez plutôt `.removeAttr()`.",
  ".val()": "Lit la valeur du premier champ ou définit la valeur de tous les champs ciblés. La méthode convient aux champs texte, listes, cases et groupes de choix.",
  ".replaceAll()": "Remplace chaque élément cible par les éléments de la sélection de départ ; contrairement à `.replaceWith()`, l’appel commence par le nouveau contenu.",
  ".replaceWith()": "Remplace chaque élément sélectionné par le contenu fourni et renvoie les éléments retirés.",
  ".text()": "Lit le texte combiné des éléments et de leurs descendants, ou remplace leur contenu par du texte. Les chaînes fournies sont traitées comme du texte, pas comme du HTML.",
  ".html()": "Lit ou remplace le balisage intérieur du premier élément. La valeur fournie est interprétée comme du HTML.",
  ".clone()": "Crée une copie des éléments sélectionnés. Les gestionnaires et données jQuery ne sont copiés que si l’option correspondante est activée.",
  ".remove()": "Retire les éléments du document et efface les données jQuery ainsi que les gestionnaires qui leur sont associés.",
  ".removeAttr()": "Retire l’attribut HTML nommé de chaque élément ; contrairement à `.removeProp()`, cette méthode agit sur le balisage.",
  ".removeClass()": "Retire les classes indiquées, ou toutes les classes si aucun nom n’est passé, sans supprimer les autres attributs de l’élément.",
  ".hasClass()": "Renvoie `true` si au moins un élément de la sélection porte la classe indiquée.",
  ".toggleClass()": "Ajoute la classe si elle manque et la retire si elle est présente. Un booléen permet de forcer l’ajout ou le retrait.",
  ".attr()": "Lit un attribut HTML sur le premier élément ou définit un ou plusieurs attributs sur toute la sélection. Pour l’état courant comme `checked`, préférez souvent `.prop()`.",
  ".prop()": "Lit ou définit une propriété DOM, par exemple l’état actuel `checked` ou `disabled`. Elle décrit l’état de l’objet en mémoire, qui peut différer de l’attribut initial.",
  ".css()": "Lit une valeur CSS calculée sur le premier élément ou définit une ou plusieurs propriétés sur la sélection. Les noms CSS en tirets peuvent être écrits en camelCase.",
  ".bind()": "Ancienne façon d’associer un gestionnaire directement aux éléments. Cette méthode est obsolète ; utilisez `.on()`.",
  ".delegate()": "Ancienne forme de gestion déléguée des événements. Elle est obsolète ; `.on()` avec un sélecteur remplit le même rôle.",
  ".undelegate()": "Ancienne façon de retirer des gestionnaires délégués. Elle est obsolète ; utilisez `.off()` avec les mêmes paramètres que `.on()`.",
  ".unbind()": "Ancienne façon de retirer des gestionnaires attachés directement. Elle est obsolète ; utilisez `.off()`.",
  ".hover()": "Associe un rappel à l’entrée du pointeur et un autre à sa sortie. Pour un contrôle plus explicite, utilisez `.on()` avec `mouseenter` et `mouseleave`.",
  ".ready()": "Exécute le rappel lorsque le DOM est prêt à être manipulé ; les images et autres ressources peuvent encore être en cours de chargement.",
  "jQuery.ajax()": "Envoie une requête HTTP avec des options détaillées (méthode, URL, données, type de réponse) et renvoie un objet jqXHR pour suivre succès et échec.",
  "jQuery.ajaxPrefilter()": "Enregistre une fonction exécutée avant les requêtes Ajax correspondantes pour examiner ou ajuster leurs options et en-têtes avant leur envoi.",
  "jQuery.ajaxSetup()": "Définit des options Ajax par défaut. Comme ces réglages touchent toutes les requêtes de la page, configurez plutôt les options dans chaque appel lorsque c’est possible.",
  "jQuery.ajaxTransport()": "Enregistre un transport personnalisé pour envoyer et recevoir une requête Ajax quand le transport standard ne convient pas ; c’est une API d’extension avancée.",
  "jQuery.get()": "Envoie une requête HTTP GET, généralement pour lire des données. Pour configurer une requête plus finement, utilisez `$.ajax()`.",
  "jQuery.post()": "Envoie une requête HTTP POST, souvent pour transmettre des données au serveur, et renvoie un objet jqXHR.",
  "jQuery.getJSON()": "Effectue une requête GET et interprète la réponse comme du JSON avant d’appeler le gestionnaire de réussite.",
  "jQuery.getScript()": "Télécharge puis exécute un fichier JavaScript. Ne l’utilisez que pour charger un script de confiance.",
  "jQuery.Callbacks()": "Crée une liste de rappels configurable : options comme `once` ou `memory` déterminent si elle peut être relancée ou mémorise son dernier appel.",
  "jQuery.Deferred()": "Crée un objet différé qui représente une opération asynchrone et permet d’inscrire des réactions pour ses états réussi, échoué et progression.",
  "jQuery.when()": "Attend une ou plusieurs valeurs ou promesses jQuery et renvoie une promesse agrégée, résolue quand toutes réussissent ou rejetée dès qu’une échoue.",
  "jQuery.contains()": "Vérifie si un élément DOM contient un autre élément descendant ; l’élément conteneur lui-même n’est pas considéré comme son propre descendant.",
  "jQuery.data()": "Lit ou stocke une donnée dans le cache jQuery pour un élément DOM, sans écrire d’attribut `data-*` dans le document.",
  "jQuery.hasData()": "Indique si jQuery a des données ou des gestionnaires associés à l’élément, sans créer de nouvelle entrée dans son cache.",
  "jQuery.dequeue()": "Démarre la prochaine fonction de la file jQuery d’un élément. Les fonctions de file personnalisée doivent appeler `next()` pour permettre à l’étape suivante de s’exécuter.",
  "jQuery.queue()": "Lit ou modifie directement la file de fonctions d’un élément DOM ; la forme `.queue()` est souvent plus pratique sur une sélection jQuery.",
  "jQuery.each()": "Parcourt les propriétés d’un objet ou les valeurs d’un tableau et appelle un rappel avec l’index ou la clé. Retourner `false` interrompt le parcours.",
  "jQuery.extend()": "Copie les propriétés d’un ou plusieurs objets vers un objet cible. Avec l’option de fusion profonde, les objets imbriqués sont aussi combinés.",
  "jQuery.grep()": "Filtre un tableau avec une fonction de test et renvoie un nouveau tableau des valeurs conservées.",
  "jQuery.globalEval()": "Exécute une chaîne comme du JavaScript dans le contexte global de la page. Évitez les chaînes non fiables, qui peuvent exécuter du code arbitraire.",
  "jQuery.inArray()": "Recherche une valeur dans un tableau et renvoie son index à partir de zéro, ou `-1` si elle n’est pas présente.",
  "jQuery.isEmptyObject()": "Renvoie `true` si l’objet n’a aucune propriété énumérable propre.",
  "jQuery.isPlainObject()": "Renvoie `true` pour un objet JavaScript simple, généralement créé avec `{}` ou `new Object()`, mais pas pour les éléments DOM ou les instances de classes.",
  "jQuery.isXMLDoc()": "Indique si un nœud appartient à un document XML plutôt qu’à un document HTML.",
  "jQuery.makeArray()": "Convertit une valeur ressemblant à une liste en tableau JavaScript classique.",
  "jQuery.removeData()": "Supprime une donnée du cache jQuery d’un élément DOM ; cela ne retire pas un attribut `data-*` du HTML.",
  "jQuery.map()": "Transforme les valeurs d’un tableau ou les propriétés d’un objet avec un rappel, puis rassemble les résultats dans un nouveau tableau.",
  "jQuery.merge()": "Ajoute les éléments du second tableau à la fin du premier et modifie ce premier tableau.",
  "jQuery.noConflict()": "Libère le nom global `$` (et éventuellement `jQuery`) pour éviter un conflit avec une autre bibliothèque, tout en renvoyant la référence jQuery.",
  "jQuery()": "Crée une sélection à partir d’un sélecteur CSS, d’éléments DOM ou d’une collection existante. Avec une fonction en argument, attend que le DOM soit prêt avant de l’exécuter.",
  "jQuery.noop()": "Fonction vide qui ne fait rien et ne renvoie aucune valeur ; elle sert de rappel par défaut lorsqu’une fonction est facultative.",
  "jQuery.param()": "Encode un objet ou un tableau de champs en chaîne de requête URL, par exemple pour l’envoyer dans une requête HTTP.",
  "jQuery.parseHTML()": "Convertit une chaîne HTML en nœuds DOM détachés. Les scripts sont retirés par défaut pour limiter leur exécution involontaire.",
  "jQuery.parseXML()": "Analyse une chaîne XML et renvoie un document XML DOM ; une chaîne mal formée déclenche une erreur.",
  "jQuery.uniqueSort()": "Trie des nœuds DOM dans l’ordre du document et supprime les doublons. La fonction ne convient pas à une liste de chaînes ou de nombres.",
  "jQuery.escapeSelector()": "Échappe les caractères spéciaux d’une valeur pour qu’elle puisse être utilisée comme identifiant dans un sélecteur CSS, par exemple un identifiant contenant un point.",
  "jQuery.fx.off": "Désactive globalement les effets jQuery en ramenant leurs durées à zéro ; pratique pour réduire les animations ou faciliter certains tests.",
  "jQuery.ready": "Promesse jQuery résolue lorsque le DOM est prêt. Pour exécuter du code à ce moment, la forme habituelle reste `$(function () { ... })`.",
  "jQuery.speed": "Fonction interne qui normalise les options d’animation comme la durée, l’accélération et le rappel de fin ; elle est surtout utile aux extensions jQuery.",
  "Types": "Référence les types employés dans les signatures jQuery et précise les contraintes éventuelles. Elle aide à comprendre les paramètres attendus par les autres API.",
  "Ajax Events": "Présente les événements globaux émis pendant les requêtes Ajax : démarrage, envoi, succès, erreur et fin. Ils permettent de suivre l’activité Ajax de la page, pas une requête isolée.",
  ".pushStack()": "Méthode interne qui crée une nouvelle sélection jQuery tout en conservant la sélection précédente, afin que `.end()` puisse y revenir. Elle sert surtout à écrire des extensions.",
  "jQuery.find()": "Moteur interne de sélection utilisé par jQuery pour rechercher des éléments dans un contexte DOM. Pour le code courant, utilisez plutôt `$(sélecteur)`.",
  "jQuery.error()": "Lance une exception JavaScript avec le message fourni ; cette méthode est destinée aux erreurs internes ou aux extensions jQuery.",
  "jQuery.htmlPrefilter()": "Filtre une chaîne HTML avant son insertion par jQuery. C’est un point d’extension interne, rarement nécessaire dans du code applicatif.",
  "jQuery.holdReady()": "Retarde temporairement les rappels de disponibilité du DOM. Cette méthode est obsolète ; préférez contrôler explicitement le chargement de vos scripts.",
  "jQuery.proxy()": "Crée une fonction qui appelle une autre fonction avec un `this` fixé et, éventuellement, des arguments préremplis. Elle est obsolète ; `Function.prototype.bind()` est généralement préférable.",
  "jQuery.support": "Ancien objet de détection des capacités du navigateur, obsolète depuis plusieurs versions. Préférez la détection de fonctionnalité ciblée plutôt que l’identification du navigateur."
};

const eventDetails = {
  blur: "se déclenche quand un champ perd le focus ; contrairement à `focusout`, il ne remonte pas dans l’arbre DOM.",
  change: "se déclenche quand la valeur d’un champ change et que la modification est validée, souvent en quittant le champ.",
  click: "se déclenche lors d’un clic sur l’élément.",
  contextmenu: "se déclenche quand l’utilisateur demande le menu contextuel, généralement avec le clic droit.",
  dblclick: "se déclenche après un double-clic. Il peut aussi déclencher les gestionnaires `click` associés.",
  error: "signale une erreur de chargement d’une ressource ; il ne remonte pas comme un événement DOM ordinaire.",
  focus: "se déclenche quand un élément reçoit le focus ; contrairement à `focusin`, il ne remonte pas dans l’arbre DOM.",
  focusin: "se déclenche quand un élément reçoit le focus et remonte dans l’arbre DOM, ce qui permet la délégation.",
  focusout: "se déclenche quand un élément perd le focus et remonte dans l’arbre DOM, contrairement à `blur`.",
  keydown: "se déclenche à l’appui d’une touche, avant sa répétition éventuelle. Il convient aussi aux touches de contrôle.",
  keypress: "ancien événement de frappe lié aux caractères saisis ; il est obsolète côté navigateur. Préférez `keydown` ou `input` selon le besoin.",
  keyup: "se déclenche au relâchement d’une touche, après l’action de frappe.",
  load: "signale qu’une ressource ou une page a fini de charger. Pour attendre que le DOM soit prêt, utilisez plutôt `$(function () { ... })`.",
  mousedown: "se déclenche quand un bouton de la souris est enfoncé sur l’élément.",
  mouseenter: "se déclenche quand le pointeur entre dans l’élément, sans se répéter lorsqu’il passe sur ses descendants.",
  mouseleave: "se déclenche quand le pointeur quitte l’élément, sans se répéter lorsqu’il passe de l’élément à un descendant.",
  mousemove: "se déclenche pendant le déplacement du pointeur dans l’élément ; il peut être appelé très fréquemment.",
  mouseout: "se déclenche quand le pointeur quitte l’élément ou l’un de ses descendants et peut donc se répéter entre descendants.",
  mouseover: "se déclenche quand le pointeur entre dans l’élément ou l’un de ses descendants et peut donc se répéter entre descendants.",
  mouseup: "se déclenche lorsqu’un bouton de la souris est relâché sur l’élément.",
  resize: "se déclenche quand la fenêtre change de dimensions ; il concerne principalement `window`.",
  scroll: "se déclenche lorsque la zone de défilement change de position ; l’événement peut être fréquent pendant le défilement.",
  select: "se déclenche lorsque l’utilisateur sélectionne du texte dans un champ texte.",
  submit: "se déclenche lors de la soumission d’un formulaire. Appeler `preventDefault()` dans le gestionnaire empêche l’envoi normal.",
  unload: "ancien événement de fermeture ou de navigation hors de la page, obsolète et peu fiable. Évitez de l’utiliser pour enregistrer des données."
};

const callbackDetails = {
  add: "Ajoute une ou plusieurs fonctions à la liste ; si elle a déjà été déclenchée avec l’option `memory`, les nouvelles fonctions peuvent recevoir le dernier appel.",
  disable: "Désactive définitivement la liste et supprime ses rappels. Elle ne peut ensuite plus être déclenchée ni alimentée.",
  disabled: "Indique si la liste a été désactivée avec `disable()`.",
  empty: "Retire tous les rappels sans désactiver la liste : de nouveaux rappels peuvent encore être ajoutés.",
  fire: "Appelle tous les rappels avec les arguments fournis, dans leur ordre d’ajout.",
  fired: "Indique si la liste a déjà été déclenchée au moins une fois.",
  fireWith: "Déclenche les rappels avec un contexte `this` et un tableau d’arguments choisis par l’appelant.",
  has: "Vérifie si la liste contient des rappels, ou si un rappel donné en fait partie.",
  lock: "Empêche les futurs déclenchements. Les rappels déjà mémorisés peuvent encore être invoqués si l’option `memory` est active.",
  locked: "Indique si la liste a été verrouillée avec `lock()`.",
  remove: "Retire une ou plusieurs fonctions de la liste sans affecter les autres rappels."
};

const deferredDetails = {
  always: "Ajoute un rappel exécuté dans les deux cas : résolution ou rejet. Utile pour libérer une ressource indépendamment du résultat.",
  catch: "Ajoute un rappel d’échec, équivalent à la branche de rejet de `then()`.",
  done: "Ajoute un rappel exécuté uniquement lorsque l’opération est résolue avec succès.",
  fail: "Ajoute un rappel exécuté uniquement lorsque l’opération est rejetée.",
  notify: "Émet un signal de progression vers les rappels enregistrés avec `progress()`, sans résoudre ni rejeter l’opération.",
  notifyWith: "Émet un signal de progression en choisissant le contexte `this` et les arguments reçus par les rappels `progress()`.",
  pipe: "Transforme les valeurs de résolution, de rejet ou de progression en une nouvelle promesse. Cette ancienne API est remplacée par `then()`.",
  progress: "Enregistre un rappel appelé lors des notifications de progression, tant que l’opération n’est pas résolue ou rejetée.",
  promise: "Expose l’interface de promesse sans donner accès aux méthodes qui permettraient de résoudre ou de rejeter l’objet différé.",
  reject: "Rejette l’opération et appelle immédiatement les rappels d’échec inscrits.",
  rejectWith: "Rejette l’opération en choisissant le contexte `this` et les arguments reçus par les rappels d’échec.",
  resolve: "Résout l’opération et appelle immédiatement les rappels de réussite inscrits.",
  resolveWith: "Résout l’opération en choisissant le contexte `this` et les arguments reçus par les rappels de réussite.",
  state: "Renvoie l’état actuel de l’opération : `pending`, `resolved` ou `rejected`.",
  then: "Associe des traitements de réussite, d’échec et éventuellement de progression, puis renvoie une nouvelle promesse chaînable."
};

const eventObjectDetails = {
  currentTarget: "Élément auquel le gestionnaire actuellement exécuté est attaché ; avec un événement délégué, c’est le descendant qui correspond au sélecteur.",
  data: "Valeur passée comme argument `data` lors de l’appel à `.on()`.",
  delegateTarget: "Élément racine sur lequel le gestionnaire délégué a été attaché, contrairement à `currentTarget` qui correspond à l’élément trouvé.",
  isDefaultPrevented: "Indique si `preventDefault()` a déjà empêché l’action par défaut du navigateur.",
  isImmediatePropagationStopped: "Indique si `stopImmediatePropagation()` a empêché les autres gestionnaires de cet événement de s’exécuter.",
  isPropagationStopped: "Indique si `stopPropagation()` a empêché l’événement de remonter vers les ancêtres.",
  metaKey: "Indique si la touche Meta était enfoncée pendant l’événement, généralement Commande sur macOS ou Windows sur PC.",
  namespace: "Nom d’espace associé à l’événement déclenché, utile pour distinguer et retirer des groupes de gestionnaires.",
  pageX: "Position horizontale du pointeur par rapport au document au moment de l’événement.",
  pageY: "Position verticale du pointeur par rapport au document au moment de l’événement.",
  preventDefault: "Empêche l’action native associée à l’événement, par exemple la navigation d’un lien ou l’envoi d’un formulaire.",
  relatedTarget: "Élément d’où vient le pointeur ou vers lequel il se dirige pour les événements de transition comme `mouseover` et `mouseout`.",
  result: "Valeur renvoyée par le dernier gestionnaire exécuté pour cet événement.",
  stopImmediatePropagation: "Empêche les gestionnaires suivants du même événement et sa propagation vers les ancêtres.",
  stopPropagation: "Empêche l’événement de remonter vers les ancêtres, sans annuler les autres gestionnaires du même élément.",
  target: "Élément DOM à l’origine de l’événement ; avec un gestionnaire délégué, il peut être différent de `currentTarget`.",
  timeStamp: "Moment auquel le navigateur a créé l’événement, exprimé sous forme d’horodatage.",
  type: "Nom de l’événement actuellement traité, par exemple `click` ou `keydown`.",
  which: "Code de la touche ou du bouton de souris associé à l’événement. Pour les touches, préférez généralement `event.key` en JavaScript moderne."
};

const propertyDetails = {
  ".jquery": "Renvoie la chaîne de version de jQuery associée à l’objet jQuery.",
  ".length": "Nombre d’éléments DOM contenus dans l’objet jQuery. Une sélection vide a une longueur de zéro.",
  "jQuery.readyException()": "Personnalise le signalement d’une exception survenue dans un rappel de disponibilité du DOM.",
  "jQuery.Deferred.exceptionHook()": "Point d’extension qui signale certaines exceptions lancées dans les rappels d’une promesse jQuery.",
  "jQuery.Deferred.getErrorHook()": "Fournit un point d’extension permettant d’obtenir une erreur de diagnostic pour tracer l’origine d’une promesse.",
  "jQuery.cssHooks": "Table de points d’extension pour lire ou définir certaines propriétés CSS avec un traitement spécifique.",
  "jQuery.fn.extend()": "Ajoute des méthodes à `jQuery.fn`, donc à toutes les sélections jQuery. Les méthodes ajoutées peuvent être chaînées si elles renvoient `this`.",
};

function selectorExplanation(name) {
  if (/^Child Selector/.test(name)) return relationshipSelectorExplanations["Child Selector"];
  if (/^Descendant Selector/.test(name)) return relationshipSelectorExplanations["Descendant Selector"];
  if (/^Next Adjacent Selector/.test(name)) return relationshipSelectorExplanations["Next Adjacent Selector"];
  if (/^Next Siblings Selector/.test(name)) return relationshipSelectorExplanations["Next Siblings Selector"];
  if (/^Multiple Selector/.test(name)) return relationshipSelectorExplanations["Multiple Selector"];
  if (/^Attribute Contains Prefix/.test(name)) return selectorExplanations["attribute-prefix"];
  if (/^Attribute Contains Word/.test(name)) return selectorExplanations["attribute-word"];
  if (/^Attribute Contains/.test(name)) return selectorExplanations["attribute-contains"];
  if (/^Attribute Ends With/.test(name)) return selectorExplanations["attribute-ends"];
  if (/^Attribute Equals/.test(name)) return selectorExplanations["attribute-equals"];
  if (/^Attribute Not Equal/.test(name)) return selectorExplanations["attribute-not-equals"];
  if (/^Attribute Starts With/.test(name)) return selectorExplanations["attribute-starts"];
  const selector = name.match(/\[[^\]]+\]/)?.[0] || name.match(/[“"]([^”"]+)[”"]/)?.[1] || name.match(/^[:*][^\s]*/)?.[0];
  return selectorExplanations[selector] || selectorExplanations[selector?.replace(/\(.*\)/, "()")];
}

function explainEntry(item) {
  const name = item.name;
  const category = item.category.toLowerCase();
  const callbackMethod = name.match(/^callbacks\.([^.]+)\(\)$/)?.[1];
  const deferredMethod = name.match(/^deferred\.([^.]+)\(\)$/)?.[1];
  const eventObjectProperty = name.match(/^event\.(.+)$/)?.[1].replace(/\(\)$/, "");
  const namedEvent = name.match(/^(.+?) event$/i)?.[1];
  const shorthandEvent = name.match(/^\.([\w]+)\(\)$/)?.[1];
  const legacyAjaxEvent = name.match(/^\.(ajaxComplete|ajaxError|ajaxSend|ajaxStart|ajaxStop|ajaxSuccess)\(\)$/)?.[1];
  const ajaxEventDescriptions = {
    ajaxComplete: "se déclenche après la fin de chaque requête Ajax, qu’elle ait réussi ou échoué.",
    ajaxError: "se déclenche lorsqu’une requête Ajax échoue ; utilisez-le pour journaliser ou signaler les erreurs globales.",
    ajaxSend: "se déclenche juste avant l’envoi de chaque requête Ajax, ce qui permet par exemple d’afficher un indicateur de chargement.",
    ajaxStart: "se déclenche lorsque la première requête Ajax globale commence, et non à chaque nouvelle requête simultanée.",
    ajaxStop: "se déclenche lorsque toutes les requêtes Ajax globales en cours sont terminées.",
    ajaxSuccess: "se déclenche après la réussite d’une requête Ajax globale. Il concerne les requêtes de la page, pas seulement une requête donnée."
  };
  const namedAjaxEvent = namedEvent && ajaxEventDescriptions[namedEvent] ? namedEvent : null;
  const detail = apiExplanations[name]
    || ((/\bselector\b/i.test(name) || /^[:*]/.test(name)) ? selectorExplanation(name) : null)
    || (callbackMethod ? callbackDetails[callbackMethod] : null)
    || (deferredMethod ? deferredDetails[deferredMethod] : null)
    || (eventObjectProperty ? eventObjectDetails[eventObjectProperty] : null)
    || (namedEvent ? eventDetails[namedEvent] : null)
    || (shorthandEvent && eventDetails[shorthandEvent] ? `Ancienne méthode raccourcie pour écouter ou déclencher l’événement ${shorthandEvent} ; préférez .on("${shorthandEvent}", gestionnaire) ou .trigger("${shorthandEvent}"). L’événement ${eventDetails[shorthandEvent]}` : null)
    || (legacyAjaxEvent ? `Ancienne méthode raccourcie pour l’événement global ${legacyAjaxEvent} ; préférez .on("${legacyAjaxEvent}", gestionnaire) sur document. L’événement ${ajaxEventDescriptions[legacyAjaxEvent]}` : null)
    || (namedAjaxEvent ? `Événement global Ajax qui ${ajaxEventDescriptions[namedAjaxEvent]}` : null)
    || propertyDetails[name];
  if (detail) {
    let result = `${name} — ${detail}`;
    if (/deprecated/i.test(item.officialCategory || item.category) && !/obsolète|ancienne méthode|ancienne forme/i.test(detail)) result += " Cette forme est obsolète : préférez l’API de remplacement citée dans la documentation officielle.";
    return result;
  }
  if (item.explanation) return item.explanation;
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
