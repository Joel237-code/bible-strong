#!/usr/bin/env python3
"""Applique les corrections d’alignement de la Segond 1910."""

import json
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "docs" / "data"

# Les segments français restent identiques après concaténation.
CORRECTIONS = {
    # Texte hébreu du Westminster Leningrad Codex, numéros vérifiés dans l’interlinéaire.
    # https://openbible.com/text/exodus/22-23.htm
    "Exod.22.23": [
        ([("tu", ["H6031"])], [("tu", [])]),
        ([("qu’", ["H3588"]), ("ils", ["H518"])], [("qu’", ["H3588", "H518"]), ("ils", [])]),
        ([("viennent", ["H6817"]), (" à", []), ("", ["H6817"]), (" ", []), ("moi", ["H413"])],
         [("viennent ", []), ("à moi", ["H413"])]),
        ([(",", ["H8085"])], [(",", [])]),
    ],
    # https://biblehub.com/text/proverbs/4-23.htm
    "Prov.4.23": [
        ([("Garde", ["H4929"])], [("Garde", ["H5341"])]),
        ([(" de ", []), ("lui", ["H4480"]), (" ", []), ("viennent", ["H5341"])],
         [(" ", []), ("de lui", ["H4480"]), (" viennent", [])]),
    ],
    # https://biblehub.com/text/jeremiah/31-36.htm
    "Jer.31.36": [
        ([("Si ", [])], [("Si", ["H518"]), (" ", [])]),
        ([("viennent", ["H518"]), (" à ", []), ("cesser", ["H4185"])],
         [("viennent à cesser", ["H4185"])]),
        ([(" pour ", []), ("toujours", ["H3117"])],
         [(" ", []), ("pour toujours", ["H3605", "H3117"])]),
        ([("une", ["H3605"])], [("une", [])]),
    ],
    # https://openbible.com/text/zechariah/13-6.htm
    "Zech.13.6": [
        ([("\u00a0: D’où ", []), ("viennent", ["H4100"])],
         [("\u00a0: ", []), ("D’où", ["H4100"]), (" viennent", [])]),
        ([("tu", ["H996"])], [("tu", [])]),
    ],
    # https://openbible.com/text/job/6-17.htm
    "Job.6.17": [
        ([("Viennent", ["H6256"]), (" les ", []), ("chaleurs", ["H2215"])],
         [("Viennent les chaleurs", ["H6256", "H2215"])]),
    ],
    # https://biblehub.com/text/job/5-5.htm
    "Job.5.5": [
        ([("viennent", ["H3947"]), (" l’enlever ", [])],
         [("viennent ", []), ("l’enlever", ["H3947"]), (" ", [])]),
    ],
    # MorphGNT/SBLGNT, révision aaed91e57c8e4a8dc9a2383e129ca5e75fe6393d.
    # Matt.16.13 : αὐτοῦ est possessif, λέγουσιν a pour sujet οἱ ἄνθρωποι.
    "Matt.16.13": [
        ([("à", ["G846"]), (" ses ", [])],
         [("à ", []), ("ses", ["G846"]), (" ", [])]),
        ([(":", ["G3004"]), (" ", []), ("Qui", ["G5101"]), (" dit-on", []), ("", ["G444"])],
         [("", ["G3004"]), (": ", []), ("Qui", ["G5101"]), (" ", []),
          ("dit", ["G3004"]), ("-", []), ("on", ["G444"])]),
    ],
    # Matt.18.33 : κἀγώ réunit καί et ἐγώ.
    "Matt.18.33": [
        ([(",", ["G2532"]), (" ", []), ("comme", ["G5613"]), (" ", []), ("j’", ["G1473"])],
         [(", ", []), ("comme", ["G5613"]), (" ", []), ("j’", ["G1473", "G2532"])]),
    ],
    # Matt.21.24 : la seconde crase κἀγώ donne le sujet de ἐρῶ.
    "Matt.21.24": [
        ([(",", ["G2504"]), (" je ", [])],
         [(", ", []), ("je", ["G2504"]), (" ", [])]),
    ],
    # Marc.4.10 : οἱ est substantivé. Chaque αὐτόν correspond à un « l’ ».
    "Mark.4.10": [
        ([(",", ["G846"]), (" ", []), ("ceux", ["G846"]), (" qui l’", [])],
         [(", ", []), ("ceux", ["G3588"]), (" qui ", []), ("l’", ["G846"])]),
        ([("douze", ["G1427"]), (" l’", []), ("interrogèrent", ["G2065"])],
         [("douze", ["G1427"]), (" ", []), ("l’", ["G846"]), ("interrogèrent", ["G2065"])]),
    ],
    # 1 Thess.2.6 : ἐξ ἀνθρώπων, puis ἀπ’ ἄλλων.
    "1Thess.2.6": [
        ([("vient", ["G1537"]), (" des ", []), ("hommes", ["G444"])],
         [("vient ", []), ("des", ["G1537"]), (" ", []), ("hommes", ["G444"])]),
    ],
}


def load(name):
    return json.loads((DATA / f"{name}.json").read_text(encoding="utf-8"))


def save(name, value):
    (DATA / f"{name}.json").write_text(
        json.dumps(value, ensure_ascii=False, separators=(",", ":")), encoding="utf-8"
    )


def positions(tokens, segment):
    return [i for i in range(len(tokens)) if tokens[i:i + len(segment)] == segment]


def main():
    books = {}
    corrected = {}
    for ref, changes in CORRECTIONS.items():
        book = ref.split(".")[0]
        if book not in books:
            books[book] = load(book)
        verse = next(item for item in books[book] if item["ref"] == ref)
        tokens = [(item["text"], item["strong"]) for item in verse["tokens"]]
        for before, after in changes:
            matches = positions(tokens, before)
            if not matches and len(positions(tokens, after)) == 1:
                continue
            if len(matches) != 1:
                raise ValueError(f"{ref}: segment de départ absent ou ambigu: {before!r}")
            i = matches[0]
            tokens[i:i + len(before)] = after
        if "".join(text for text, _ in tokens) != verse["text"]:
            raise ValueError(f"{ref}: le texte biblique a changé")
        verse["tokens"] = [{"text": text, "strong": ids} for text, ids in tokens]
        corrected[ref] = {strong for _, ids in tokens for strong in ids}

    index = load("concordance")
    book_order = {item["id"]: i for i, item in enumerate(load("books"))}

    def order(ref):
        book, chapter, verse = ref.split(".")
        return book_order[book], int(chapter), int(verse)

    for ref, expected in corrected.items():
        for strong, refs in index.items():
            if ref in refs and strong not in expected:
                refs.remove(ref)
        for strong in expected:
            refs = index.setdefault(strong, [])
            if ref not in refs:
                refs.append(ref)
                refs.sort(key=order)

    for book, verses in books.items():
        save(book, verses)
    save("concordance", index)
    subprocess.run([sys.executable, str(ROOT / "scripts/build_renderings_fr.py")], check=True)
    print(f"{len(corrected)} versets vérifiés, concordance et fréquences actualisées")


if __name__ == "__main__":
    main()
