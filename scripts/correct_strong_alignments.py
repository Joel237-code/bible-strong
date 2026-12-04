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
    # Luc 19.42 : καί γε dans les lectures byzantine et du Textus Receptus.
    "Luke.19.42": [
        ([(", au ", []), ("moins", ["G1065"])], [(", ", []), ("au moins", ["G2534"])]),
    ],
    # SBLGNT, Actes 14.10 : ὀρθός, adjectif prédicatif.
    "Acts.14.10": [
        ([("droit", ["G3723"])], [("droit", ["G3717"])]),
    ],
    # SBLGNT, Actes 17.27 : γε reste implicite dans εἰ ἄρα γε.
    # La seconde combinaison καί γε est rendue par « bien que ».
    "Acts.17.27": [
        ([("qu’", ["G1487"]), ("ils s’", []), ("efforçassent", ["G1065"])],
         [("qu’", ["G1487"]), ("", ["G1065"]), ("ils s’efforçassent", [])]),
        ([(", bien ", []), ("qu’", ["G2534"])],
         [(", ", []), ("bien qu’", ["G2534"])]),
    ],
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
    # 2 Chroniques 7.8 : גָּדוֹל מְאֹד qualifie la multitude.
    # Le toponyme ou l’entrée de Hamath est rendu par « environs de Hamath ».
    "2Chr.7.8": [
        ([("grande", ["H3966"]), (" ", []), ("multitude", ["H6951"]),
          (" était ", []), ("venue", ["H1419"])],
         [("grande", ["H1419", "H3966"]), (" ", []), ("multitude", ["H6951"]),
          (" était venue", [])]),
    ],
    # Jérémie 10.22 : בָּאָה au féminin qualifie שְׁמוּעָה.
    "Jer.10.22": [
        ([("Voici, une ", []), ("rumeur", ["H8052"]), (" se ", []),
          ("fait", ["H6963"]), (" ", []), ("entendre", ["H935"]),
          ("\u202f; ", []), ("C’", ["H2009"]), ("est un ", [])],
         [("Voici", ["H2009"]), (", une ", []), ("rumeur", ["H6963", "H8052"]),
          (" ", []), ("se fait entendre", ["H935"]), ("\u202f; C’est un ", [])]),
        ([("vient", ["H776"]), (" du ", []), ("septentrion", ["H6828"])],
         [("vient ", []), ("du septentrion", ["H776", "H6828"])]),
    ],
    # Ésaïe 41.10 : אֲנִי est le sujet. Les deux אַף restent implicites.
    "Isa.41.10": [
        ([("car", ["H3588"]), (" je ", []), ("suis", ["H589"]), (" ", []), ("avec", ["H5973"])],
         [("car", ["H3588"]), (" ", []), ("je", ["H589"]), (" suis ", []), ("avec", ["H5973"])]),
        ([("car", ["H3588"]), (" je ", []), ("suis", ["H589"]), (" ton ", []), ("Dieu", ["H430"])],
         [("car", ["H3588"]), (" ", []), ("je", ["H589"]), (" suis ton ", []), ("Dieu", ["H430"])]),
        ([("viens", ["H637"]), (" à ton ", []), ("secours", ["H5826"]),
          (", ", []), ("Je", ["H637"]), (" te ", []), ("soutiens", ["H8551"])],
         [("", ["H637"]), ("viens à ton secours", ["H5826"]), (", ", []),
          ("", ["H637"]), ("Je te ", []), ("soutiens", ["H8551"])]),
    ],
    # Ésaïe 41.14 : אֲנִי עֲזַרְתִּיךְ, « Je viens à ton secours ».
    "Isa.41.14": [
        ([("\u202f; Je ", []), ("viens", ["H589"]), (" à ton ", []), ("secours", ["H5826"])],
         [("\u202f; ", []), ("Je", ["H589"]), (" ", []), ("viens à ton secours", ["H5826"])]),
    ],
    # Ecclésiaste 2.24 : גַּם זֹה puis הִיא sont rendus par « cela aussi ».
    "Eccl.2.24": [
        ([("et", ["H1571"]), (" à ", []), ("faire", ["H7200"]), (" ", []), ("jouir", ["H7200"])],
         [("et à ", []), ("faire jouir", ["H7200"])]),
        ([("j’", ["H589"]), ("ai vu que ", []), ("cela", ["H2090"]), (" ", []), ("aussi", ["H3588"]),
          (" ", []), ("vient", ["H1931"])],
         [("j’", ["H589"]), ("ai ", []), ("vu", ["H7200"]), (" ", []), ("que", ["H3588"]), (" ", []),
          ("cela", ["H2090", "H1931"]), (" ", []), ("aussi", ["H1571"]), (" vient", [])]),
    ],
    # Juges 16.5–6,15 : בַּמֶּה est l’interrogatif rendu « d’où ».
    "Judg.16.5": [
        ([(" d’où lui ", []), ("vient", ["H4100"])],
         [(" ", []), ("d’où", ["H4100"]), (" lui vient", [])]),
    ],
    "Judg.16.6": [
        ([(", d’où ", []), ("vient", ["H4100"])],
         [(", ", []), ("d’où", ["H4100"]), (" vient", [])]),
    ],
    "Judg.16.15": [
        ([(" d’où ", []), ("vient", ["H4100"])],
         [(" ", []), ("d’où", ["H4100"]), (" vient", [])]),
    ],
    # Ecclésiaste 7.10 : מֶה הָיָה, « D’où vient ».
    "Eccl.7.10": [
        ([("\u00a0: D’où ", []), ("vient", ["H4100"]), (" ", []), ("que", ["H1961"])],
         [("\u00a0: ", []), ("D’où", ["H4100"]), (" ", []), ("vient", ["H1961"]), (" que", [])]),
    ],
    # Genèse 42.14 : le second אמר est le participe discursif implicite.
    "Gen.42.14": [
        ([("viens", ["H559"]), (" ", []), ("de", ["H413"]), (" vous le ", []),
          ("dire", ["H1696"]), (",", ["H834"])],
         [("viens de ", []), ("vous", ["H413"]), (" le ", []), ("dire", ["H1696"]),
          ("", ["H559"]), (",", ["H834"])]),
    ],
    # Zacharie 13.6 : בֵּין יָדֶיךָ, « aux mains » dans la Segond.
    "Zech.13.6": [
        ([(" as aux ", []), ("mains", ["H3027"])],
         [(" as ", []), ("aux", ["H996"]), (" ", []), ("mains", ["H3027"])]),
    ],
    # Genèse 17.20 : אֹתוֹ reprend Ismaël comme objet de « bénirai ».
    # L’intensification מְאֹד מְאֹד est rendue par « à l’infini ».
    "Gen.17.20": [
        ([(", je le ", []), ("bénirai", ["H1288"])],
         [(", je ", []), ("le", ["H853"]), (" ", []), ("bénirai", ["H1288"])]),
        ([(" à ", []), ("l’", ["H853"]), ("infini", ["H3966"]), ("\u202f", []), (";", ["H3966"])],
         [(" ", []), ("à l’infini", ["H3966"]), ("", ["H3966"]), ("\u202f;", [])]),
    ],
    # Genèse 19.8 : בְּעֵינֵיכֶם est rendu par « vous » dans « vous plaira ».
    "Gen.19.8": [
        ([(" ce qu’il vous ", []), ("plaira", ["H2896"]), (".", ["H5869"])],
         [(" ce qu’il ", []), ("vous", ["H5869"]), (" ", []), ("plaira", ["H2896"]), (".", [])]),
    ],
    # Genèse 31.8 : כָל se rapporte chaque fois aux brebis et non aux petits.
    "Gen.31.8": [
        ([(", toutes les ", []), ("brebis", ["H6629"]), (" ", []),
          ("faisaient", ["H3205"]), (" des ", []), ("petits", ["H3605"]), (" ", []), ("tachetés", ["H5348"])],
         [(", ", []), ("toutes", ["H3605"]), (" les ", []), ("brebis", ["H6629"]), (" ", []),
          ("faisaient", ["H3205"]), (" des petits ", []), ("tachetés", ["H5348"])]),
        ([(", toutes les ", []), ("brebis", ["H6629"]), (" ", []),
          ("faisaient", ["H3205"]), (" des ", []), ("petits", ["H3605"]), (" ", []), ("rayés", ["H6124"])],
         [(", ", []), ("toutes", ["H3605"]), (" les ", []), ("brebis", ["H6629"]), (" ", []),
          ("faisaient", ["H3205"]), (" des petits ", []), ("rayés", ["H6124"])]),
    ],
    # Genèse 41.11 : אֲנִי וָהוּא, « l’un et l’autre ».
    "Gen.41.11": [
        ([(" l’un et l’autre un ", [])],
         [(" ", []), ("l’un et l’autre", ["H589", "H1931"]), (" un ", [])]),
        ([("\u202f", []), (";", ["H589"]), (" ", []), ("et", ["H1931"])],
         [("\u202f; et", [])]),
    ],
    # Genèse 41.46 : יצא מלפני, « quitta », littéralement « sortit de devant ».
    "Gen.41.46": [
        ([("quitta", ["H3318"]), (" ", []), ("Pharaon", ["H6547"]), (",", ["H6440"])],
         [("quitta", ["H3318", "H6440"]), (" ", []), ("Pharaon", ["H6547"]), (",", [])]),
    ],
    # Genèse 42.4 : אֶת־אֶחָיו, « avec eux », désigne les frères de Benjamin.
    "Gen.42.4": [
        ([(" eux ", []), ("Benjamin", ["H1144"]), (",", ["H251"]), (" ", []), ("frère", ["H251"])],
         [(" ", []), ("eux", ["H251"]), (" ", []), ("Benjamin", ["H1144"]), (", ", []), ("frère", ["H251"])]),
    ],
    # Genèse 44.33 : וְעַתָּה introduit la demande et correspond à « donc ».
    "Gen.44.33": [
        ([("Permets donc, je te ", []), ("prie", ["H4994"]), (",", ["H6258"])],
         [("Permets ", []), ("donc", ["H6258"]), (", je te ", []), ("prie", ["H4994"]), (",", [])]),
    ],
    # Genèse 45.5 : יִחַר בְּעֵינֵיכֶם constitue l’expression traduite « fâchés ».
    "Gen.45.5": [
        ([("fâchés", ["H2734"]), (" de ", []), ("m’", ["H853"]), ("avoir ", []),
          ("vendu", ["H4376"]), (" pour être conduit ", []), ("ici", ["H2008"]), (",", ["H5869"])],
         [("fâchés", ["H2734", "H5869"]), (" de ", []), ("m’", ["H853"]), ("avoir ", []),
          ("vendu", ["H4376"]), (" pour être conduit ", []), ("ici", ["H2008"]), (",", [])]),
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
    # Romains 2.29 : ἐξ ἀνθρώπων, « des hommes ».
    "Rom.2.29": [
        ([("vient", ["G1537"]), (" ", []), ("pas", ["G3756"]), (" des ", [])],
         [("vient ", []), ("pas", ["G3756"]), (" ", []), ("des", ["G1537"]), (" ", [])]),
    ],
    # Galates 6.1 : le premier καί a une nuance concessive implicite.
    "Gal.6.1": [
        ([("vient", ["G2532"]), (" à être ", []), ("surpris", ["G4301"])],
         [("", ["G2532"]), ("vient à être surpris", ["G4301"])]),
    ],
    # Luc.15.8 : la seconde δραχμή est reprise par le pronom partitif.
    "Luke.15.8": [
        ([(", et qu’elle en ", []), ("perde", ["G622"]), (" ", []), ("une", ["G1520"]), (",", ["G1406"])],
         [(", et qu’elle ", []), ("en", ["G1406"]), (" ", []), ("perde", ["G622"]), (" ", []), ("une", ["G1520"]), (",", [])]),
    ],
    # Marc.5.40 : ἀνακείμενον est attesté dans le texte byzantin et le
    # Textus Receptus, sans équivalent dans la Segond.
    # https://biblehub.com/text/mark/5-40.htm
    "Mark.5.40": [
        ([("enfant", ["G3813"]), (".", ["G345"])],
         [("enfant", ["G3813"]), ("", ["G345"]), (".", [])]),
    ],
    # Jean.1.27 : αὐτοῦ se rapporte à la sandale, rendue au pluriel.
    "John.1.27": [
        ([("la", ["G846"]), (" ", []), ("courroie", ["G2438"]), (" de ", []), ("ses", ["G3588"])],
         [("la", ["G3588"]), (" ", []), ("courroie", ["G2438"]), (" de ", []), ("ses", ["G3588", "G846"])]),
    ],
    # Jean.19.29 : le second ὄξος est repris par le pronom partitif.
    "John.19.29": [
        ([(" Les soldats en ", []), ("remplirent", ["G4130"]), (" une ", []), ("éponge", ["G4699"]), (",", ["G3690"])],
         [(" Les soldats ", []), ("en", ["G3690"]), (" ", []), ("remplirent", ["G4130"]), (" une ", []), ("éponge", ["G4699"]), (",", [])]),
    ],
    # Actes.1.25 : ἴδιον détermine τόπον, « son lieu ».
    "Acts.1.25": [
        ([(" son ", []), ("lieu", ["G5117"]), (".", ["G2398"])],
         [(" ", []), ("son", ["G2398"]), (" ", []), ("lieu", ["G5117"]), (".", [])]),
    ],
    # Actes.22.2 : μᾶλλον παρέσχον correspond à « redoublèrent ».
    "Acts.22.2": [
        ([(",", ["G3123"]), (" ils ", []), ("redoublèrent", ["G3930"])],
         [(", ils ", []), ("redoublèrent", ["G3930", "G3123"])]),
    ],
    # Actes.24.25 : τὸ νῦν ἔχον est une expression temporelle.
    "Acts.24.25": [
        ([("\u00a0: Pour le ", []), ("moment", ["G3568"]), (" ", []), ("retire", ["G4198"]), ("-", ["G2192"])],
         [("\u00a0: ", []), ("Pour le moment", ["G3568", "G2192"]), (" ", []), ("retire", ["G4198"]), ("-", [])]),
    ],
    # Actes.26.9 : ἐγώ et ἐμαυτῷ sont rendus par la construction « Pour moi ».
    "Acts.26.9": [
        ([("moi", ["G1473"]), ("", ["G3767"]), (",", ["G1683"])],
         [("moi", ["G1473", "G1683"]), ("", ["G3767"]), (",", [])]),
    ],
    # Actes.26.14 : le second με est le complément de διώκεις.
    "Acts.26.14": [
        ([(" me ", []), ("persécutes", ["G1377"]), ("-", ["G3165"])],
         [(" ", []), ("me", ["G3165"]), (" ", []), ("persécutes", ["G1377"]), ("-", [])]),
    ],
    # Rom.7.18 : τοῦτ’ ἔστιν se rend ici par « c’est-à-dire ».
    "Rom.7.18": [
        ([(",", ["G5124"]), (" c’", []), ("est-à-dire", ["G1510"])],
         [(", ", []), ("c’est-à-dire", ["G5124", "G1510"])]),
    ],
    # Rom.8.13 : μέλλετε ἀποθνῄσκειν rend une conséquence à venir.
    "Rom.8.13": [
        ([(",", ["G3195"]), (" vous ", []), ("mourrez", ["G599"])],
         [(", vous ", []), ("mourrez", ["G599", "G3195"])]),
    ],
    # Rom.14.4 : ἰδίῳ (« son propre ») détermine κυρίῳ.
    "Rom.14.4": [
        ([(",", ["G2398"]), (" ", []), ("ou", ["G2228"]), (" s’il ", []),
          ("tombe", ["G4098"]), (", cela regarde son ", []), ("maître", ["G2962"])],
         [(", ", []), ("ou", ["G2228"]), (" s’il ", []), ("tombe", ["G4098"]),
          (", cela regarde ", []), ("son", ["G2398"]), (" ", []), ("maître", ["G2962"])]),
    ],
    # 1 Cor.7.10 : οὐκ ἐγώ, « non pas moi ».
    "1Cor.7.10": [
        ([(" pas moi", []), (",", ["G1473"]), (" ", [])],
         [(" pas ", []), ("moi", ["G1473"]), (", ", [])]),
    ],
    # 1 Cor.15.23 : le possessif « son » exprime τῷ ἰδίῳ devant τάγματι.
    "1Cor.15.23": [
        ([("son", ["G3588"]), (" ", []), ("rang", ["G5001"]), (".", ["G2398"])],
         [("son", ["G3588", "G2398"]), (" ", []), ("rang", ["G5001"]), (".", [])]),
    ],
    # Col.3.16 : πλουσίως porte sur ἐνοικείτω.
    "Col.3.16": [
        ([(" abondamment\u202f; ", []), ("instruisez", ["G1321"]), ("-vous ", []), ("et", ["G2532"]),
          (" ", []), ("exhortez", ["G3560"]), ("-", ["G4146"])],
         [(" ", []), ("abondamment", ["G4146"]), ("\u202f; ", []), ("instruisez", ["G1321"]),
          ("-vous ", []), ("et", ["G2532"]), (" ", []), ("exhortez", ["G3560"]), ("-", [])]),
    ],
    # Le numéro G1489 correspond à l’expression entière εἴ γε.
    "2Cor.5.3": [
        ([("si", ["G1489"]), (" du moins nous sommes ", [])],
         [("si du moins", ["G1489"]), (" nous sommes ", [])]),
    ],
    "Eph.3.2": [
        ([("si du ", []), ("moins", ["G1489"])], [("si du moins", ["G1489"])]),
    ],
    "Eph.4.21": [
        ([("si du ", []), ("moins", ["G1489"])], [("si du moins", ["G1489"])]),
    ],
    "Col.1.23": [
        ([("si du ", []), ("moins", ["G1489"])], [("si du moins", ["G1489"])]),
    ],
    # Héb.7.27 : τοῦτο γὰρ ἐποίησεν, « car ceci, il l’a fait ».
    "Heb.7.27": [
        ([(",", ["G5124"]), (" -car ceci, il ", []), ("l’", ["G1063"])],
         [(", -", []), ("car", ["G1063"]), (" ", []), ("ceci", ["G5124"]), (", il l’", [])]),
    ],
    # Apoc.12.5 : ἄρσεν qualifie υἱόν, sans adjectif distinct en français.
    "Rev.12.5": [
        ([("fils", ["G5207"]), (",", ["G730"]), (" ", [])],
         [("fils", ["G5207", "G730"]), (", ", [])]),
    ],
    # Apoc.18.6 : la reprise française de αὐτῇ est « lui », pas « au ».
    "Rev.18.6": [
        ([("rendez", ["G1363"]), ("-lui ", []), ("au", ["G846"]), (" ", []), ("double", ["G1362"])],
         [("rendez", ["G1363"]), ("-", []), ("lui", ["G846"]), (" au ", []), ("double", ["G1362"])]),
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
