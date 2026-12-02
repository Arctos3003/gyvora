/* GYVORA – Lebensmittel (eigene Zusammenstellung, Richtwerte pro 100 g bzw. 100 ml)
   Zeile: Name | Aliase (;) | Kategorie | Einheit (g/ml) | kcal | Eiweiß | Kohlenhydrate | Fett | Portionen (Name:Gramm;…)
   Verpackte Produkte kommen per Barcode/Suche aus Open Food Facts (ODbL). */
'use strict';
window.GV_FOOD_RAW = `
Apfel|Äpfel;Apple|obst|g|52|0.3|11.4|0.2|Stück:150
Banane|Bananen|obst|g|93|1.2|20|0.2|Stück:120
Birne|Birnen|obst|g|55|0.5|12.4|0.3|Stück:160
Orange|Orangen;Apfelsine|obst|g|47|1|9.2|0.2|Stück:150
Mandarine|Mandarinen;Clementine;Clementinen|obst|g|50|0.7|10.1|0.3|Stück:70
Erdbeeren|Erdbeere|obst|g|33|0.7|5.5|0.4|Handvoll:80;Schale:250
Heidelbeeren|Blaubeeren;Heidelbeere|obst|g|42|0.6|7.4|0.6|Handvoll:60;Schale:125
Himbeeren|Himbeere|obst|g|36|1.3|4.8|0.3|Handvoll:60;Schale:125
Weintrauben|Trauben;Weintraube|obst|g|70|0.7|15.6|0.3|Handvoll:80
Kiwi|Kiwis|obst|g|51|1|9.1|0.6|Stück:75
Ananas||obst|g|55|0.5|12.4|0.2|Scheibe:80
Mango|Mangos|obst|g|62|0.6|12.8|0.5|Stück:300;Hälfte:150
Wassermelone|Melone|obst|g|30|0.6|7.5|0.2|Scheibe:250
Honigmelone|Galiamelone;Zuckermelone|obst|g|36|0.9|8.3|0.1|Scheibe:200
Pfirsich|Nektarine;Pfirsiche|obst|g|42|0.8|9|0.1|Stück:150
Kirschen|Kirsche|obst|g|62|0.9|13.3|0.3|Handvoll:80
Pflaumen|Zwetschgen;Pflaume;Zwetschken|obst|g|47|0.6|10.2|0.2|Stück:35
Grapefruit||obst|g|38|0.6|7.4|0.1|Hälfte:150
Avocado|Avocados|obst|g|160|2|3.6|14.7|Stück:150;Hälfte:75
Datteln (getrocknet)|Datteln;Dattel|obst|g|282|2.5|65|0.4|Stück:8
Rosinen||obst|g|299|3.1|71|0.5|Handvoll:30
Apfelmus|Apfelmark|obst|g|68|0.3|16|0.1|Portion:100
Granatapfelkerne|Granatapfel|obst|g|83|1.7|14.7|1.2|Portion:100
Zitrone|Zitronen|obst|g|29|1.1|6.5|0.3|Stück:100
Limette|Limetten|obst|g|30|0.7|7.7|0.2|Stück:60
Aprikose|Aprikosen;Marille;Marillen|obst|g|48|1.4|9.4|0.4|Stück:40
Feigen (frisch)|Feige;Feigen|obst|g|74|0.8|16.3|0.3|Stück:50
Feigen (getrocknet)|Getrocknete Feigen;Trockenfeigen|obst|g|249|3.3|54|0.9|Stück:20
Aprikosen (getrocknet)|Getrocknete Aprikosen;Trockenaprikosen;Marillen getrocknet|obst|g|241|3.4|55|0.5|Stück:8
Trockenpflaumen|Backpflaumen;Dörrpflaumen;Pflaumen getrocknet;Dörrzwetschken|obst|g|240|2.2|57|0.4|Stück:10
Cranberries (getrocknet)|Cranberries;Getrocknete Cranberries|obst|g|325|0.1|78|1.4|Handvoll:30
Goji-Beeren|Gojibeeren;Goji|obst|g|349|14|64|0.4|EL:10
Mango (getrocknet)|Getrocknete Mango;Trockenmango|obst|g|320|2.5|75|1|Stück:10;Handvoll:30
Apfelchips|Getrocknete Äpfel;Apfelringe getrocknet|obst|g|243|0.9|57|0.3|Handvoll:20
Bananenchips|Bananen-Chips|obst|g|519|2.3|58|33.6|Handvoll:30
Brombeeren|Brombeere|obst|g|43|1.4|5.1|1|Handvoll:60;Schale:125
Johannisbeeren|Johannisbeere;Ribisel;Rote Johannisbeeren|obst|g|43|1.1|7.3|0.2|Handvoll:60
Stachelbeeren|Stachelbeere|obst|g|44|0.9|8.5|0.6|Handvoll:60
Beerenmischung (TK)|Beerenmischung;TK-Beeren;Waldbeeren;Tiefkühlbeeren;Frozen Berries|obst|g|40|0.9|6.6|0.4|Portion:125
Sauerkirschen|Sauerkirsche;Weichseln;Weichsel|obst|g|50|1|10.5|0.3|Handvoll:80
Kirschen (Glas)|Schattenmorellen;Sauerkirschen Glas|obst|g|72|0.6|16.5|0.1|Portion:125
Mirabellen|Mirabelle;Ringlotten|obst|g|66|0.7|14|0.2|Handvoll:80
Papaya|Papayas|obst|g|43|0.5|10.8|0.3|Stück:400;Hälfte:200
Maracuja|Passionsfrucht|obst|g|97|2.2|13.4|0.7|Stück:30
Litschi|Litschis;Lychee|obst|g|66|0.8|16.5|0.4|Stück:10
Kaki|Kakis;Sharonfrucht|obst|g|70|0.6|18.6|0.2|Stück:200
Physalis|Kapstachelbeere|obst|g|53|1.9|11.2|0.7|Handvoll:40
Drachenfrucht|Pitahaya;Pitaya|obst|g|60|1.2|13|0.1|Stück:350
Nashi-Birne|Nashi|obst|g|42|0.5|10.7|0.2|Stück:200
Pomelo|Pampelmuse|obst|g|38|0.8|8.6|0.1|Portion:150
Quitte|Quitten|obst|g|57|0.4|15.3|0.1|Stück:250
Rhabarber||obst|g|21|0.9|4.5|0.2|Stange:100
Jackfruit|Jackfrucht|obst|g|95|1.7|21|0.6|Portion:150
Kokosnuss|Kokosnussfleisch;Kokos frisch|obst|g|354|3.3|6.2|33.5|Portion:30
Kokosraspeln|Kokosflocken;Kokosraspel|obst|g|660|6.9|6.4|65|EL:6
Obstsalat|Fruchtsalat|obst|g|55|0.6|12.5|0.2|Schüssel:200
Pfirsiche (Dose)|Dosenpfirsiche;Pfirsich Dose|obst|g|65|0.5|15|0.1|Portion:125
Ananas (Dose)|Ananasstücke;Ananas Dose|obst|g|60|0.4|14.5|0.1|Portion:125
Mandarinen (Dose)|Mandarin-Orangen;Mandarinen Dose|obst|g|65|0.6|15|0.1|Portion:125
Quetschie|Fruchtmus;Quetschbeutel;Fruchtpüree|obst|g|65|0.4|14.5|0.2|Beutel:90
Kiwi Gold|Gelbe Kiwi;Goldkiwi|obst|g|63|1.1|14|0.3|Stück:85
Datteln (frisch)|Frische Datteln;Medjool;Medjool-Datteln|obst|g|277|1.8|66|0.2|Stück:24
Holunderbeeren|Holler;Hollerbeeren|obst|g|73|0.7|16|0.5|Handvoll:50
Brokkoli|Broccoli|gemuese|g|34|2.8|4|0.4|Portion:200
Blumenkohl|Karfiol|gemuese|g|25|1.9|3|0.3|Portion:200
Karotten|Karotte;Möhren;Möhre;Mohrrüben|gemuese|g|36|0.9|6.8|0.2|Stück:80
Gurke|Salatgurke;Gurken|gemuese|g|14|0.6|2.2|0.1|Stück:400
Tomate|Tomaten;Paradeiser;Paradeisa|gemuese|g|18|0.9|2.6|0.2|Stück:100
Cherrytomaten|Kirschtomaten;Cocktailtomaten|gemuese|g|20|0.9|3|0.2|Handvoll:80
Paprika|Paprikaschote;Paprika rot;Paprika gelb;Paprika grün|gemuese|g|31|1|4.2|0.3|Stück:150
Zucchini||gemuese|g|17|1.2|2.1|0.3|Stück:250
Spinat|Blattspinat|gemuese|g|23|2.9|1.4|0.4|Portion:150
Blattsalat|Salat;Kopfsalat;Eisbergsalat;Römersalat|gemuese|g|15|1.2|1.7|0.2|Portion:80
Rucola|Rauke|gemuese|g|25|2.6|2|0.7|Handvoll:30
Champignons|Pilze;Champignon;Schwammerl|gemuese|g|22|3.1|0.6|0.3|Portion:150
Zwiebel|Zwiebeln;Rote Zwiebel|gemuese|g|40|1.1|7.6|0.1|Stück:80
Knoblauch||gemuese|g|149|6.4|30|0.5|Zehe:4
Mais (Dose)|Mais;Zuckermais|gemuese|g|80|2.9|15|1.2|Portion:100
Erbsen|Erbsen TK;Grüne Erbsen|gemuese|g|79|5.4|10|0.4|Portion:150
Grüne Bohnen|Brechbohnen;Bohnen grün;Prinzessbohnen;Fisolen;Wachsbohnen|gemuese|g|31|1.8|4.3|0.2|Portion:150
Süßkartoffel|Süßkartoffeln|gemuese|g|86|1.6|17|0.1|Stück:250
Aubergine|Auberginen;Melanzani|gemuese|g|24|1|2.9|0.2|Stück:300
Kohlrabi||gemuese|g|27|1.7|3.7|0.1|Stück:300
Rotkohl|Blaukraut;Rotkraut|gemuese|g|29|1.4|5|0.2|Portion:150
Sauerkraut||gemuese|g|20|1.5|0.8|0.3|Portion:150
Spargel|Spargel weiß;Spargel grün|gemuese|g|20|2.2|2|0.1|Stange:20;Portion:250
Rote Bete|Rote Beete;Rote Rübe|gemuese|g|43|1.6|7|0.2|Knolle:100
Lauch|Porree|gemuese|g|31|1.5|5|0.3|Stange:200
Staudensellerie|Sellerie;Stangensellerie|gemuese|g|16|0.7|1.4|0.2|Stange:40
Edamame|Sojabohnen grün|gemuese|g|121|11.9|3.7|5.2|Portion:100
Gemüsemischung|Mischgemüse;Gemüse gemischt;Pfannengemüse|gemuese|g|45|2.5|6.5|0.5|Portion:200
Oliven|Olive;Oliven grün;Oliven schwarz|gemuese|g|145|1|0.5|15|Stück:4
Kürbis|Hokkaido;Hokkaido-Kürbis|gemuese|g|63|1.7|12.6|0.6|Portion:200
Frühlingszwiebeln|Lauchzwiebeln;Frühlingszwiebel;Jungzwiebel|gemuese|g|32|1.8|5|0.2|Stange:15
Schalotten|Schalotte|gemuese|g|72|2.5|14|0.1|Stück:25
Weißkohl|Weißkraut;Kraut;Kohl|gemuese|g|25|1.3|4.2|0.2|Portion:150
Wirsing|Wirsingkohl;Kohl Wirsing;Kohl (Wirsing)|gemuese|g|27|2.9|2.4|0.4|Portion:150
Grünkohl|Braunkohl;Kale|gemuese|g|37|4.3|2.5|0.9|Portion:200
Rosenkohl|Kohlsprossen|gemuese|g|36|4.5|3.3|0.3|Portion:150
Chinakohl|Pak Choi;Pak-Choi|gemuese|g|13|1.2|1.2|0.2|Portion:150
Fenchel|Fenchelknolle|gemuese|g|24|2.4|2.8|0.3|Knolle:250
Knollensellerie|Sellerieknolle;Zeller|gemuese|g|20|1.6|2.3|0.3|Portion:150
Pastinaken|Pastinake|gemuese|g|58|1.3|12|0.4|Stück:150
Petersilienwurzel||gemuese|g|40|2.3|5.7|0.5|Stück:100
Radieschen||gemuese|g|15|1|2.1|0.1|Stück:10;Bund:150
Rettich|Radi|gemuese|g|14|1|2.4|0.2|Stück:300
Feldsalat|Vogerlsalat;Rapunzel;Nüsslisalat|gemuese|g|14|1.8|0.7|0.4|Portion:60
Chicorée|Chicoree;Radicchio;Endivie|gemuese|g|17|1.3|2.3|0.2|Stück:150
Mangold||gemuese|g|20|2.1|1.5|0.3|Portion:200
Romanesco||gemuese|g|30|3|3|0.3|Portion:200
Butternut-Kürbis|Butternut;Butternusskürbis|gemuese|g|45|1|10.5|0.1|Portion:200
Spitzpaprika|Spitzpaprika rot|gemuese|g|32|1|5|0.3|Stück:100
Kaiserschoten|Zuckerschoten;Zuckererbsen|gemuese|g|42|2.8|7.6|0.2|Portion:100
Dicke Bohnen|Saubohnen;Ackerbohnen;Fava-Bohnen|gemuese|g|88|7.6|11.7|0.4|Portion:150
Erbsen und Karotten|Erbsen-Möhren;Erbsen mit Karotten;Erbsen und Möhren|gemuese|g|55|3.3|7.5|0.4|Portion:150
Maiskolben|Maiskolben gekocht;Kukuruz|gemuese|g|96|3.4|19|1.5|Stück:150
Sojasprossen|Mungobohnensprossen;Sprossen|gemuese|g|30|3|4.2|0.2|Portion:100
Tomaten (Dose)|Dosentomaten;Gehackte Tomaten;Pizzatomaten;Geschälte Tomaten;Paradeiser Dose|gemuese|g|22|1.2|3.5|0.2|Dose:400;Portion:200
Getrocknete Tomaten|Tomaten getrocknet;Getrocknete Tomaten in Öl|gemuese|g|210|4.5|14|14|Stück:8
Rahmspinat|Cremespinat;Spinat mit Rahm|gemuese|g|65|2.8|3.5|4.3|Portion:200
Artischocken (Glas)|Artischocken;Artischockenherzen|gemuese|g|45|2|5|1.5|Portion:80
Ingwer|Ingwerwurzel|gemuese|g|80|1.8|15.8|0.8|Stück:10
Chilischote|Chili frisch;Chilischoten;Peperoncino|gemuese|g|40|1.9|7.3|0.4|Stück:10
Peperoni (Glas)|Pfefferoni;Peperoni|gemuese|g|25|1|3.5|0.3|Stück:10
Jalapeños|Jalapeno;Jalapenos|gemuese|g|28|0.9|4|0.4|Portion:20
Gewürzgurken|Essiggurken;Saure Gurken;Cornichons;Salzgurken;Gurkerl;Essiggurkerl|gemuese|g|20|0.5|3|0.1|Stück:30
Kapern||gemuese|g|23|2.4|1.7|0.9|TL:5
Steinpilze|Steinpilz;Herrenpilze|gemuese|g|26|3.6|1|0.4|Portion:100
Pfifferlinge|Eierschwammerl;Pfifferling;Eierschwammal|gemuese|g|17|1.5|0.2|0.5|Portion:100
Austernpilze|Kräuterseitlinge;Kräuterseitling;Shiitake;Austernpilz|gemuese|g|33|3.3|4.3|0.4|Portion:100
Champignons (Dose)|Pilze Dose;Champignons Glas|gemuese|g|20|2.1|1|0.4|Portion:100
Kimchi||gemuese|g|20|1.6|2.4|0.5|Portion:100
Petersilie|Petersilie frisch|gemuese|g|36|3|6.3|0.8|EL:4
Schnittlauch|Schnittlauch frisch|gemuese|g|30|3.3|4.4|0.7|EL:3
Basilikum|Basilikum frisch;Koriander;Kräuter frisch|gemuese|g|23|3.2|2.7|0.6|Handvoll:10
Bärlauch||gemuese|g|19|1.8|2|0.3|Handvoll:20
Rotkraut (Glas)|Apfelrotkohl;Rotkohl Glas;Rotkraut fertig|gemuese|g|60|1.2|11|1.2|Portion:150
Okra|Okraschoten|gemuese|g|33|1.9|4.3|0.2|Portion:100
Bambussprossen||gemuese|g|20|1.5|2|0.3|Portion:100
Topinambur||gemuese|g|73|2|16|0.1|Portion:150
Schwarzwurzeln|Schwarzwurzel|gemuese|g|57|1.4|11|0.4|Portion:150
Steckrübe|Kohlrübe;Wruke|gemuese|g|37|1.1|7.6|0.2|Portion:200
Grillpaprika (Glas)|Paprika gegrillt;Geröstete Paprika|gemuese|g|30|1|5|0.3|Portion:80
Vollkornbrot|Vollkorn-Brot;Körnerbrot|brot|g|215|7.3|39|1.2|Scheibe:50
Mischbrot|Graubrot;Brot;Bauernbrot|brot|g|225|6.5|45|1.1|Scheibe:45
Toastbrot|Toast;Weißbrot;Sandwichtoast|brot|g|265|8|48|3.5|Scheibe:25
Vollkorntoast|Vollkorn-Toast|brot|g|250|9|42|4|Scheibe:28
Brötchen|Semmel;Weizenbrötchen;Schrippe;Weckle;Kaisersemmel;Weckerl;Kaiser|brot|g|265|8.5|52|1.5|Stück:55
Vollkornbrötchen|Körnerbrötchen;Mehrkornbrötchen|brot|g|240|9|42|2.5|Stück:65
Laugenbrezel|Brezel;Breze;Brezn|brot|g|265|8|52|2|Stück:85
Laugenbrötchen|Laugenstange;Laugensemmel|brot|g|270|8.5|52|2.5|Stück:70
Croissant|Croissants;Buttercroissant;Kipferl|brot|g|406|8|43|21|Stück:60
Baguette||brot|g|255|8.5|51|1.5|Scheibe:30;Stück:250
Knäckebrot||brot|g|350|10|65|1.7|Scheibe:10
Haferflocken|Hafer;Oats;Haferflocken zart;Haferflocken kernig|brot|g|370|13.5|58.7|7|Portion:50;EL:10
Müsli|Müsli ungesüßt;Früchtemüsli|brot|g|360|10|60|6.5|Portion:60
Knuspermüsli|Crunchy;Granola;Knusper-Müsli|brot|g|450|9|62|17|Portion:50
Cornflakes|Corn Flakes|brot|g|375|7|83|0.8|Portion:40
Reiswaffeln|Reiswaffel|brot|g|387|8|81|2.8|Stück:8
Wraps|Wrap;Tortilla;Weizentortilla|brot|g|310|8.5|51|7.5|Stück:60
Bagel|Bagels|brot|g|260|10|50|1.6|Stück:85
Pumpernickel||brot|g|190|5|36|0.9|Scheibe:50
Dinkelbrot|Dinkelvollkornbrot|brot|g|230|8|42|2|Scheibe:50
Roggenbrot|Roggenmischbrot;Schwarzbrot|brot|g|210|6|41|1.2|Scheibe:50
Sauerteigbrot|Sauerteig|brot|g|240|8|47|1.5|Scheibe:45
Ciabatta||brot|g|260|8.5|50|3|Scheibe:30;Stück:80
Fladenbrot|Türkisches Brot;Fladen;Turkish Bread|brot|g|265|8.5|52|1.8|Viertel:100
Naan|Naan-Brot;Naanbrot|brot|g|290|9|50|6|Stück:90
Pita|Pitabrot;Pita-Tasche|brot|g|275|9|55|1.2|Stück:60
Burger-Brötchen|Burger Buns;Hamburgerbrötchen;Bun;Buns|brot|g|280|9|49|5|Stück:60
Hotdog-Brötchen|Hot Dog Brötchen|brot|g|275|8.5|50|4.5|Stück:55
Mohnbrötchen|Mohnsemmel;Mohnweckerl|brot|g|285|9.5|49|5|Stück:60
Kürbiskernbrötchen|Kürbiskernweckerl;Kürbiskernsemmel|brot|g|290|11|40|9|Stück:75
Roggenbrötchen|Roggensemmel;Roggenweckerl|brot|g|245|7.5|46|1.8|Stück:60
Dinkelbrötchen|Dinkelweckerl;Dinkelsemmel|brot|g|255|9|46|2.8|Stück:65
Eiweißbrot|Proteinbrot;Low Carb Brot;Eiweiß-Brot|brot|g|255|22|8|14|Scheibe:50
Brioche|Hefezopf;Zopf;Briochebrötchen;Striezel|brot|g|350|8.5|50|12|Scheibe:40
Milchbrötchen|Milchweckerl;Milchbrot|brot|g|340|9|52|10|Stück:35
Rosinenbrötchen|Rosinenweckerl;Rosinensemmel|brot|g|290|7.5|52|5|Stück:70
Laugencroissant|Laugenhörnchen;Laugenkipferl|brot|g|380|8|42|19|Stück:70
Schokocroissant|Pain au Chocolat;Schoko-Croissant;Schokokipferl|brot|g|420|7|47|22|Stück:70
Zwieback||brot|g|395|10|73|6|Stück:10
Grissini|Brotstangen|brot|g|410|12|68|9|Stück:5
Cracker|Crackers;Salzcracker|brot|g|480|8|62|21|Stück:5
Maiswaffeln|Maiswaffel|brot|g|385|8|80|2.5|Stück:8
Vollkorn-Wraps|Vollkornwrap;Vollkorn-Tortilla|brot|g|300|9|46|7.5|Stück:60
Taco-Schalen|Taco Shells;Tacoschalen|brot|g|480|6.5|62|22|Stück:12
English Muffin|Toasty Muffin;Englische Muffins|brot|g|235|8|44|2|Stück:65
Blätterteig||brot|g|390|5.5|35|25|Portion:50
Dinkelflocken||brot|g|355|13|63|2.7|Portion:50
Haferkleie|Kleie|brot|g|350|17|50|7|EL:8
Schokomüsli|Schoko-Müsli;Schoko Crunchy;Schokomüsli Knusper|brot|g|440|9|63|16|Portion:50
Cerealien (gezuckert)|Frühstücksflocken;Smacks;Frosties;Chocapic;Zimt-Cerealien;Cini Minis;Choco Krispies|brot|g|400|7|78|5.5|Portion:30
Puffreis|Gepuffter Reis|brot|g|380|7|84|1|Portion:20
Amaranth (gepufft)|Amaranth;Amaranth gepoppt|brot|g|375|14|65|7|Portion:20
Weizenmehl|Mehl;Mehl Type 405;Glattes Mehl;Griffiges Mehl;Universalmehl|brot|g|345|10|72|1|EL:10;Tasse:120
Vollkornmehl|Weizenvollkornmehl;Dinkelvollkornmehl|brot|g|335|12|60|2.4|EL:10
Dinkelmehl|Dinkelmehl 630|brot|g|345|12|69|1.8|EL:10
Speisestärke|Maisstärke;Mondamin;Stärke|brot|g|360|0.3|88|0.1|EL:10
Paniermehl|Semmelbrösel;Brösel|brot|g|360|11|71|2.5|EL:10
Grieß|Hartweizengrieß;Weichweizengrieß|brot|g|340|10.5|69|1|EL:12
Kornspitz|Kornweckerl|brot|g|265|10|43|5|Stück:65
Salzstangerl|Kümmelstangerl;Salzstange Gebäck|brot|g|270|8.5|53|2|Stück:65
Vinschgerl|Vinschgauer;Vintschgerl|brot|g|230|7|44|1.5|Stück:80
Focaccia||brot|g|290|7|42|10|Stück:100
Proteinbrötchen|Eiweißbrötchen;Low Carb Brötchen|brot|g|260|22|9|14|Stück:70
Protein-Wrap|Protein Wraps;Low Carb Wrap|brot|g|255|22|20|9|Stück:50
Nudeln (roh)|Nudeln;Pasta;Spaghetti;Penne;Fusilli;Makkaroni|beilage|g|355|12.5|71|1.5|Portion:100
Nudeln (gekocht)|Pasta gekocht;Spaghetti gekocht|beilage|g|150|5.2|30|0.6|Portion:250
Vollkornnudeln (roh)|Vollkornnudeln;Vollkornpasta|beilage|g|345|13|63|2.5|Portion:100
Reis (roh)|Reis;Basmatireis;Basmati;Jasminreis;Langkornreis|beilage|g|350|7|78|0.6|Portion:80
Reis (gekocht)|Reis gekocht;Basmati gekocht|beilage|g|130|2.7|28.5|0.3|Portion:200
Vollkornreis (roh)|Naturreis;Brauner Reis;Vollkornreis|beilage|g|350|7.5|74|2.5|Portion:80
Kartoffeln|Kartoffel;Salzkartoffeln;Pellkartoffeln;Kartoffeln gekocht;Erdäpfel;Erdapfel|beilage|g|75|2|15.5|0.1|Stück:80;Portion:250
Pommes frites|Pommes;Fritten;French Fries|beilage|g|290|3.4|36|14.5|Portion:150
Ofenpommes|Backofen-Pommes;Ofen-Pommes|beilage|g|200|3|28|8|Portion:150
Kartoffelpüree|Püree;Kartoffelbrei|beilage|g|90|2|12.5|3.5|Portion:200
Bratkartoffeln||beilage|g|140|2.4|17|6.5|Portion:200
Couscous||beilage|g|360|12.5|72|1.5|Portion:70
Bulgur||beilage|g|340|12|69|1.4|Portion:70
Quinoa||beilage|g|360|14|58|6|Portion:70
Gnocchi||beilage|g|150|3.5|32|0.5|Portion:200
Spätzle|Eierspätzle;Nockerl|beilage|g|155|5.5|28|2.3|Portion:200
Reisnudeln (roh)|Reisnudeln;Glasnudeln|beilage|g|360|6|82|0.6|Portion:70
Tortellini|Tortellini frisch|beilage|g|300|12|45|7.5|Portion:125
Wildreis|Wildreis roh|beilage|g|357|15|75|1.1|Portion:80
Risottoreis|Arborio;Rundkornreis|beilage|g|350|7|78|0.6|Portion:80
Sushireis|Sushi-Reis|beilage|g|350|6.5|79|0.6|Portion:80
Express-Reis|Mikrowellenreis;Reis Mikrowelle;Reis im Beutel;Fertigreis|beilage|g|155|3.3|32|1.5|Beutel:250
Vollkornreis (gekocht)|Naturreis gekocht;Brauner Reis gekocht|beilage|g|125|2.6|25.5|1|Portion:200
Vollkornnudeln (gekocht)|Vollkornpasta gekocht|beilage|g|140|6|26|1.5|Portion:250
Couscous (gekocht)|Couscous gekocht|beilage|g|112|3.8|23|0.2|Portion:200
Quinoa (gekocht)|Quinoa gekocht|beilage|g|120|4.4|21|1.9|Portion:200
Bulgur (gekocht)|Bulgur gekocht|beilage|g|83|3.1|15|0.2|Portion:200
Eiernudeln|Bandnudeln;Tagliatelle;Eiernudeln roh;Fleckerl|beilage|g|365|14|68|3|Portion:100
Lasagneplatten|Lasagneblätter|beilage|g|355|12.5|71|1.5|Platte:20
Ravioli|Ravioli frisch|beilage|g|240|10|35|6.5|Portion:125
Mie-Nudeln|Mienudeln;Asianudeln;Eiernudeln asiatisch|beilage|g|375|12|70|3.5|Nest:60
Udon-Nudeln|Udon|beilage|g|130|3.5|26|0.5|Portion:200
Soba|Buchweizennudeln|beilage|g|335|14|65|1|Portion:80
Linsennudeln|Linsenpasta;Kichererbsennudeln;Proteinnudeln;Hülsenfrüchte-Nudeln;Erbsennudeln|beilage|g|340|25|48|2|Portion:80
Hirse|Goldhirse|beilage|g|355|10.6|69|3.9|Portion:70
Buchweizen||beilage|g|345|12|70|1.7|Portion:70
Graupen|Perlgraupen;Gerste;Rollgerste|beilage|g|350|10|71|1.4|Portion:70
Polenta|Maisgrieß|beilage|g|360|8.5|74|1.5|Portion:60
Ofenkartoffel|Backkartoffel;Folienkartoffel;Ofenerdäpfel|beilage|g|95|2.5|19|0.2|Stück:250
Kartoffelwedges|Wedges;Potato Wedges;Kartoffelspalten;Erdäpfelspalten|beilage|g|170|2.7|24|7|Portion:150
Süßkartoffel-Pommes|Süßkartoffelpommes;Sweet Potato Fries|beilage|g|230|2|30|11|Portion:150
Kroketten|Kartoffelkroketten|beilage|g|195|3|25|9|Stück:20
Semmelknödel|Serviettenknödel;Knödel;Brezenknödel|beilage|g|190|7|30|4.5|Stück:120
Kartoffelknödel|Kartoffelklöße;Klöße;Erdäpfelknödel|beilage|g|115|2.5|24|0.6|Stück:100
Schupfnudeln|Fingernudeln;Bubaspitzle|beilage|g|160|4|31|1.5|Portion:200
Hähnchenbrust|Hühnerbrust;Hähnchenbrustfilet;Chicken;Hähnchen;Hühnchen;Hühnerfleisch;Hühnerbrustfilet|fleisch|g|105|23.5|0|1.2|Stück:180
Hähnchenbrust (gebraten)|Hähnchen gebraten;Hühnerbrust gebraten|fleisch|g|160|31|0|3.5|Stück:130
Hähnchenschenkel|Hähnchenkeule;Hühnerschenkel|fleisch|g|190|18|0|13|Stück:150
Putenbrust|Truthahn;Pute;Putenbrustfilet;Putenschnitzel|fleisch|g|105|24|0|1|Stück:150
Rinderhack|Hackfleisch Rind;Rinderhackfleisch;Rindergehacktes;Rinderfaschiertes;Faschiertes Rind|fleisch|g|215|19|0|15.5|Portion:125
Hackfleisch gemischt|Hack gemischt;Gemischtes Hack;Hackfleisch;Halb und halb;Faschiertes;Faschiertes gemischt|fleisch|g|260|18|0|21|Portion:125
Rindersteak|Steak;Rumpsteak;Hüftsteak;Rinderfilet|fleisch|g|130|22|0|4.5|Stück:200
Schweinefilet|Schweinelende;Schweinemedaillons|fleisch|g|105|21.5|0|2|Portion:150
Schweineschnitzel|Schnitzel roh;Schweinefleisch|fleisch|g|106|22|0|2|Stück:150
Gyros|Gyrosfleisch|fleisch|g|220|19|2|15|Portion:200
Kochschinken|Schinken;Schinken gekocht;Hinterschinken|fleisch|g|115|19|1|4|Scheibe:20
Putenaufschnitt|Putenbrust Aufschnitt;Hähnchenbrust Aufschnitt;Geflügelaufschnitt|fleisch|g|105|21|1|1.8|Scheibe:20
Salami|Salamischeiben|fleisch|g|370|22|1|31|Scheibe:8
Rohschinken|Serranoschinken;Parmaschinken;Schwarzwälder Schinken|fleisch|g|250|26|0|16|Scheibe:15
Bacon|Speck;Frühstücksspeck|fleisch|g|400|13|1|38.5|Scheibe:10
Wiener Würstchen|Wiener;Würstchen;Frankfurter;Wienerle;Frankfurter Würstel;Würstel|fleisch|g|280|13|1|25|Stück:50
Bratwurst|Rostbratwurst;Grillwurst|fleisch|g|295|14|1|26|Stück:100
Leberkäse|Fleischkäse;Leberkäs|fleisch|g|300|12|1|28|Scheibe:100
Frikadelle|Bulette;Fleischpflanzerl;Fleischküchle;Fleischlaberl;Faschierte Laibchen;Laibchen|fleisch|g|240|15|8|16.5|Stück:90
Fleischwurst|Lyoner;Mortadella|fleisch|g|280|12|1|25.5|Scheibe:15
Beef Jerky|Trockenfleisch|fleisch|g|290|45|8|7|Portion:25
Rinderhack mager|Tatar;Beefsteakhack;Rinderhack 5 %;Rinderfaschiertes mager|fleisch|g|125|21|0|4.5|Portion:125
Hähnchen-Innenfilet|Hähnchen Innenfilet;Hühnerinnenfilet|fleisch|g|100|23|0|1|Portion:150
Hähnchenschenkel ohne Haut|Hähnchenoberkeule ohne Haut;Chicken Thighs;Hühneroberkeule|fleisch|g|120|19.5|0|4.5|Stück:120
Grillhähnchen|Hendl;Brathähnchen;Halbes Hähnchen;Brathendl;Grillhendl;Halbes Hendl|fleisch|g|190|25|0|10|Ganzes:800;Viertel:200
Hähnchenhack|Geflügelhack;Putenhack;Hühnerfaschiertes|fleisch|g|135|20|0|6|Portion:125
Putenbrust (gebraten)|Putenschnitzel gebraten;Pute gebraten|fleisch|g|150|30|0|3|Stück:120
Hähnchenspieß|Hähnchen-Spieß;Hühnerspieß|fleisch|g|150|23|2|5.5|Stück:120
Entrecôte|Ribeye;Rib-Eye-Steak;Entrecote;Rostbraten|fleisch|g|210|20|0|14.5|Stück:250
Rinderbraten|Rinderschmorbraten;Tafelspitz;Siedfleisch;Rindfleisch gekocht|fleisch|g|160|27|0|5.5|Portion:150
Rindergulasch (roh)|Gulaschfleisch;Rindfleisch;Rinderschulter|fleisch|g|125|21|0|4.5|Portion:150
Roastbeef|Roastbeef Aufschnitt|fleisch|g|125|22|0.5|4|Scheibe:20
Schweinebraten|Schweinsbraten;Krustenbraten|fleisch|g|220|25|0|13.5|Portion:150
Schweinenacken|Nackensteak;Schweinekamm;Schopf;Schopfbraten|fleisch|g|195|17|0|14|Stück:180
Schweinekotelett|Kotelett;Schweinskotelett;Schweinskarree|fleisch|g|145|20.5|0|7|Stück:200
Schweinebauch|Bauchfleisch;Schweinebauch roh;Pancetta|fleisch|g|370|14|0|35|Portion:150
Spareribs|Rippchen;Ripperl;Schälrippchen;Ribs|fleisch|g|290|18|2|23.5|Portion:300
Pulled Pork||fleisch|g|190|20|6|9.5|Portion:150
Kassler|Kasseler;Selchfleisch;Geselchtes|fleisch|g|130|21|0.5|5|Scheibe:80
Lammkotelett|Lamm;Lammfleisch;Lammkarree|fleisch|g|235|18|0|18|Stück:80
Kalbsschnitzel|Kalbfleisch;Kalb|fleisch|g|105|21|0|2.2|Stück:150
Entenbrust|Ente;Entenfleisch|fleisch|g|200|19|0|13.7|Stück:300
Gänsebraten|Gans;Martinigansl|fleisch|g|300|24|0|22.5|Portion:200
Hirsch|Reh;Wild;Wildfleisch;Hirschfleisch;Rehfleisch|fleisch|g|110|21|0|2.7|Portion:150
Kaninchen|Hase;Hasenfleisch|fleisch|g|135|21|0|5.5|Portion:150
Leber|Kalbsleber;Rinderleber;Hühnerleber|fleisch|g|135|20|4|4|Portion:150
Dönerfleisch|Kebabfleisch|fleisch|g|230|18|3|16.5|Portion:150
Cevapcici|Ćevapčići;Cevapi;Čevapi|fleisch|g|250|17|2|19.5|Stück:30
Hackbraten|Faschierter Braten|fleisch|g|220|15|7|14.5|Scheibe:100
Fleischbällchen|Köttbullar;Hackbällchen|fleisch|g|240|14|9|16.5|Stück:20
Nürnberger Würstchen|Nürnberger;Nürnberger Rostbratwürstchen|fleisch|g|310|13|1|28.5|Stück:25
Weißwurst|Weißwürste|fleisch|g|270|11|0.5|25|Stück:80
Käsekrainer|Käsewurst;Krainer;Eitrige|fleisch|g|300|13|1|27|Stück:120
Debreziner|Debrecziner;Burenwurst;Burenhäutl;Klobasse|fleisch|g|290|13|1|26|Stück:100
Bockwurst|Knackwurst;Knacker|fleisch|g|270|13|0.5|24|Stück:100
Geflügelwürstchen|Hähnchenwürstchen;Putenwürstchen;Geflügel-Wiener;Hühnerwürstel|fleisch|g|200|14|1.5|15.5|Stück:50
Chorizo||fleisch|g|455|24|2|39|Scheibe:5
Putensalami|Geflügelsalami;Hähnchensalami|fleisch|g|250|22|1|17.5|Scheibe:8
Cabanossi|Kabanos;Landjäger;Snackwurst;Minisalami|fleisch|g|400|24|1|33.5|Stück:25
Mettwurst|Teewurst;Streichwurst|fleisch|g|370|13|1|35|Portion:20
Mett|Hackepeter;Zwiebelmett|fleisch|g|210|19|0.5|15|Portion:50
Leberwurst|Leberstreichwurst;Leberpastete;Leberaufstrich|fleisch|g|300|14|2|26.5|Portion:20
Blutwurst|Rotwurst;Blunzen|fleisch|g|300|14|2|26.5|Scheibe:30
Bierschinken|Schinkenwurst;Schinkenaufschnitt|fleisch|g|190|16|1|13.5|Scheibe:20
Extrawurst|Pariser;Extra|fleisch|g|260|12|1|23|Scheibe:15
Lachsschinken||fleisch|g|120|21|0.5|4|Scheibe:10
Schinkenspeck|Tiroler Speck;Katenschinken;Bauchspeck;Karreespeck|fleisch|g|330|19|0.5|28|Scheibe:10
Pastrami|Corned Beef|fleisch|g|145|21|1.5|6|Scheibe:20
Bresaola|Rinderschinken|fleisch|g|160|32|0.5|3|Scheibe:8
Schweinsstelze|Stelze;Eisbein;Schweinshaxe;Haxe|fleisch|g|250|19|0|19.5|Portion:400
Pizzaleberkäse|Käseleberkäse;Käseleberkäs;Pizzaleberkäs|fleisch|g|300|13|2|26.5|Scheibe:100
Köfte|Köfte gegrillt;Kofta|fleisch|g|240|17|3|17.5|Stück:40
Lachs|Lachsfilet|fisch|g|200|20|0|13.5|Stück:125
Thunfisch (Dose)|Thunfisch;Thunfisch im eigenen Saft;Thunfisch natur|fisch|g|110|25|0|1|Dose:130
Thunfisch in Öl|Thunfisch Öl|fisch|g|200|25|0|11|Dose:140
Kabeljau|Dorsch;Kabeljaufilet|fisch|g|76|17.5|0|0.7|Stück:150
Seelachs|Alaska-Seelachs;Seelachsfilet|fisch|g|80|18|0|0.9|Stück:150
Garnelen|Shrimps;Crevetten;Krabben;Scampi|fisch|g|85|19|0.5|1|Portion:100
Fischstäbchen||fisch|g|200|12|17|9|Stück:30
Räucherlachs|Lachs geräuchert;Graved Lachs|fisch|g|180|20|0|11|Scheibe:20
Matjes|Hering;Matjesfilet|fisch|g|260|16|0|22|Stück:60
Makrele|Makrele geräuchert;Räuchermakrele|fisch|g|290|20|0|23|Stück:150
Forelle|Forellenfilet|fisch|g|110|20|0|3.5|Stück:150
Sardinen|Sardinen in Öl|fisch|g|210|24|0|13|Dose:90
Lachs (gebraten)|Lachsfilet gebraten;Lachs gegrillt|fisch|g|230|24|0|15|Stück:110
Wildlachs|Lachs wild;Rotlachs;Keta-Lachs|fisch|g|140|21|0|6|Stück:125
Thunfischsteak|Thunfisch frisch;Thunfischfilet|fisch|g|108|24|0|1|Stück:150
Zander|Zanderfilet;Fogosch|fisch|g|85|19|0|0.9|Stück:150
Pangasius|Pangasiusfilet|fisch|g|75|15|0|1.5|Stück:150
Tilapia|Buntbarsch|fisch|g|96|20|0|1.7|Stück:120
Dorade|Goldbrasse;Brasse;Wolfsbarsch;Branzino;Seebarsch|fisch|g|115|19.5|0|4|Filet:120;Ganzer Fisch:250
Rotbarsch|Rotbarschfilet|fisch|g|105|18|0|3.6|Stück:150
Scholle|Seezunge;Plattfisch|fisch|g|85|17|0|1.9|Stück:150
Heilbutt|Heilbuttfilet|fisch|g|105|20|0|2.3|Stück:150
Karpfen||fisch|g|125|18|0|5.8|Portion:150
Saibling|Saiblingfilet|fisch|g|115|20|0|3.8|Stück:150
Lachsforelle|Lachsforellenfilet|fisch|g|140|20|0|6.5|Stück:150
Räucherforelle|Forelle geräuchert;Forellenfilet geräuchert|fisch|g|140|23|0|5|Stück:100
Räucheraal|Aal geräuchert;Aal|fisch|g|330|18|0|28.5|Portion:50
Bismarckhering|Rollmops;Hering in Marinade;Brathering|fisch|g|210|16|4|14.5|Stück:60
Heringsfilets in Tomatensoße|Hering in Tomate;Heringsfilet in Tomatencreme|fisch|g|190|13|5|13|Dose:200
Sardellen|Anchovis|fisch|g|210|29|0|10|Stück:4
Backfisch|Fisch paniert;Fischfilet paniert|fisch|g|220|12|17|11.5|Stück:120
Schlemmerfilet|Schlemmerfilet Bordelaise;Ofenfisch|fisch|g|150|11.5|5|9.5|Portion:190
Tintenfisch|Calamari;Tintenfischringe;Kalmar;Oktopus|fisch|g|92|15.6|3|1.4|Portion:150
Miesmuscheln|Muscheln;Venusmuscheln|fisch|g|86|12|3.7|2.2|Portion:150
Jakobsmuscheln|Jakobsmuschel;Scallops|fisch|g|88|17|3|0.8|Stück:20
Surimi|Crab Sticks;Krabbensticks;Krebsfleischimitat|fisch|g|100|8|15|1|Stück:17
Lachskaviar|Forellenkaviar;Fischrogen;Keta-Kaviar;Kaviar|fisch|g|250|25|3|15.5|TL:10
Ei|Eier;Hühnerei;Ei gekocht;Frühstücksei;Pochiertes Ei;Eier gekocht|milch|g|140|12.5|0.7|9.5|Stück:60
Eiklar|Eiweiß vom Ei;Eiklar flüssig|milch|g|48|11|0.7|0.2|Stück:33
Rührei|Rühreier|milch|g|170|11|1.5|13.5|Portion:150
Spiegelei|Spiegeleier;Ei gebraten|milch|g|195|13.5|0.8|15.5|Stück:55
Milch 1,5 %|Milch;Fettarme Milch;Milch fettarm|milch|ml|47|3.4|4.8|1.5|Glas:250;Schuss:30
Vollmilch|Milch 3,5 %;Milch 3,8 %|milch|ml|64|3.3|4.8|3.5|Glas:250;Schuss:30
Hafermilch|Haferdrink;Hafer Drink|milch|ml|46|0.5|6.7|1.5|Glas:250;Schuss:30
Sojamilch|Sojadrink;Soja Drink|milch|ml|39|3.3|1.5|1.9|Glas:250;Schuss:30
Mandelmilch|Mandeldrink;Mandel Drink|milch|ml|24|0.5|3|1.1|Glas:250;Schuss:30
Naturjoghurt|Joghurt;Joghurt natur;Naturjoghurt 3,5 %|milch|g|65|3.9|4.6|3.5|Portion:150
Joghurt 1,5 %|Joghurt fettarm;Fettarmer Joghurt|milch|g|49|4.1|4.8|1.5|Portion:150
Griechischer Joghurt|Greek Yogurt;Joghurt griechische Art|milch|g|122|4|4|10|Portion:150
Skyr|Skyr natur|milch|g|63|11|4|0.2|Becher:150;Portion:250
Magerquark|Quark;Quark mager;Speisequark mager;Topfen;Magertopfen|milch|g|67|12|4|0.3|Becher:250;Portion:125
Quark 20 %|Speisequark 20 %;Topfen 20 %|milch|g|109|12|3.5|5|Becher:250
Hüttenkäse|Körniger Frischkäse;Cottage Cheese|milch|g|100|12.5|2.6|4.3|Becher:200
Fruchtjoghurt|Joghurt mit Frucht;Erdbeerjoghurt|milch|g|95|3.5|14|2.7|Becher:150
Sahne|Schlagsahne;Sahne 30 %;Schlagobers;Obers|milch|g|292|2.4|3.2|30|EL:15;Schuss:20
Saure Sahne|Sauerrahm|milch|g|117|2.8|3.5|10|EL:15
Schmand||milch|g|240|2.5|3.2|24|EL:15
Crème fraîche|Creme fraiche|milch|g|292|2.4|2.6|30|EL:15
Kefir||milch|ml|61|3.3|4|3.5|Glas:250
Buttermilch||milch|ml|37|3.4|4|0.5|Glas:250
Eigelb|Eidotter;Dotter|milch|g|330|16|0.3|29|Stück:17
Omelett|Omelette|milch|g|155|11|0.8|12|Portion:150
Wachteleier|Wachtelei|milch|g|158|13|0.4|11|Stück:10
Milch 0,1 %|Magermilch;Entrahmte Milch|milch|ml|35|3.4|4.9|0.1|Glas:250;Schuss:30
Laktosefreie Milch|Milch laktosefrei;Laktosefrei|milch|ml|47|3.4|4.8|1.5|Glas:250;Schuss:30
Kokosmilch (Dose)|Kokosmilch;Kokosnussmilch|milch|ml|180|1.7|3|18|EL:15;Dose:400
Kokosmilch light|Kokosmilch fettreduziert|milch|ml|80|0.7|2|7.5|EL:15;Dose:400
Kokosdrink|Kokosnussdrink;Kokos Drink|milch|ml|20|0.1|2.7|0.9|Glas:250
Reisdrink|Reismilch|milch|ml|50|0.1|10|1|Glas:250
Kaffeesahne|Kondensmilch;Dosenmilch;Kaffeeobers;Kaffeemilch|milch|ml|130|6.5|10|7.5|Kaffeeportion:10;TL:5
Gezuckerte Kondensmilch|Milchmädchen|milch|g|320|7.5|55|8|EL:20
Kochsahne|Kochsahne 15 %;Cremefine;Kochcreme;Kochobers|milch|g|160|3|4|15|EL:15;Becher:200
Sprühsahne|Sahne aus der Dose;Schlagobers Dose|milch|g|260|2|8|24.5|Portion:15
Quark 40 %|Quark Vollfett;Speisequark 40 %;Topfen 40 %;Sahnequark|milch|g|160|11|3|11.5|Becher:250
Fruchtquark|Früchtequark;Quark mit Früchten;Fruchttopfen|milch|g|120|7|15|3|Becher:150
Joghurt 0,1 %|Magerjoghurt;Joghurt mager|milch|g|37|4.3|4.4|0.1|Becher:150
Griechischer Joghurt 0 %|Griechischer Joghurt fettarm;Greek Yogurt 0 %;Fage 0 %|milch|g|57|10|3.5|0.2|Portion:150
Vanillejoghurt|Joghurt Vanille|milch|g|95|3.5|13.5|3|Becher:150
Skyr Frucht|Skyr Vanille;Skyr mit Geschmack;Skyr Heidelbeere|milch|g|80|9|9.5|0.2|Becher:150
Skyr-Drink|Skyr Drink;Trinkskyr|milch|ml|60|8|5|0.5|Flasche:350
Trinkjoghurt|Joghurtdrink;Actimel;Yakult|milch|ml|75|2.8|12|1.6|Flasche:100
Ayran|Joghurtgetränk|milch|ml|35|1.7|2.3|1.8|Glas:250
Molke|Molkedrink|milch|ml|25|0.8|4.7|0.2|Glas:250
Sojajoghurt|Soja-Joghurt;Veganer Joghurt;Alpro Joghurt|milch|g|50|4|2.3|2.3|Becher:150
Haferjoghurt|Hafer-Joghurt|milch|g|80|1|10|3.5|Becher:150
Rahmjoghurt|Joghurt 10 %;Sahnejoghurt|milch|g|125|3|4|10.5|Becher:150
Sauermilch|Dickmilch;Stichfeste Sauermilch|milch|g|60|3.3|4|3.5|Becher:250
Hafer Cuisine|Hafersahne;Soja Cuisine;Pflanzliche Sahne;Pflanzliche Kochcreme|milch|g|150|1|6|13|EL:15;Packung:200
Hüttenkäse light|Körniger Frischkäse light|milch|g|70|13|2|1|Becher:200
Gouda|Käse;Gouda jung;Gouda mittelalt|kaese|g|356|25|0|28|Scheibe:25
Emmentaler|Emmentaler Käse;Bergkäse|kaese|g|380|28.5|0|30|Scheibe:25
Mozzarella||kaese|g|250|18|1|19.5|Kugel:125
Mozzarella light|Light Mozzarella|kaese|g|160|19|1|9|Kugel:125
Feta|Hirtenkäse;Schafskäse;Fetakäse|kaese|g|265|16|0.5|22|Portion:50
Parmesan|Parmigiano;Grana Padano|kaese|g|390|33|0|29|EL:5
Frischkäse|Doppelrahmfrischkäse;Philadelphia|kaese|g|250|5.5|3.5|23.5|Portion:30
Frischkäse light|Frischkäse leicht;Frischkäse fettarm|kaese|g|155|8|4.5|11.5|Portion:30
Camembert|Brie|kaese|g|300|20|0|24|Stück:30
Harzer Käse|Harzer;Handkäse;Sauermilchkäse|kaese|g|125|29|0|0.7|Stück:25
Halloumi|Grillkäse|kaese|g|320|22|2|25|Portion:80
Cheddar||kaese|g|400|25|1.3|33|Scheibe:20
Butterkäse||kaese|g|330|22|0|27|Scheibe:25
Reibekäse|Geriebener Käse;Pizzakäse|kaese|g|360|25|0|28.5|Handvoll:30
Edamer|Edamer Käse;Leerdammer|kaese|g|330|26|0|25|Scheibe:25
Tilsiter|Tilsiter Käse;Appenzeller|kaese|g|350|25|0|27.5|Scheibe:25
Gouda alt|Alter Gouda;Gouda gereift|kaese|g|380|28|0|30|Scheibe:25
Gouda light|Leichter Gouda;Käse light;Light-Käse|kaese|g|265|30|0|16|Scheibe:25
Gruyère|Greyerzer;Comté|kaese|g|410|29|0.4|32.5|Scheibe:25
Raclettekäse|Raclette Käse|kaese|g|350|23|0|28.5|Scheibe:30
Pecorino|Pecorino Romano|kaese|g|390|28|0|31|EL:5
Gorgonzola|Blauschimmelkäse;Roquefort;Bavaria Blu;Blue Cheese|kaese|g|350|19|0|30.5|Portion:30
Ziegenkäse|Ziegenfrischkäse;Chèvre|kaese|g|290|18|1|24|Portion:30
Burrata||kaese|g|240|14|1.5|19.5|Kugel:125
Büffelmozzarella|Mozzarella di Bufala|kaese|g|260|16.5|0.5|21.5|Kugel:125
Mascarpone||kaese|g|435|4.6|4.8|44|EL:15
Ricotta||kaese|g|140|9|3.5|10|Portion:50
Feta light|Feta leicht;Hirtenkäse light|kaese|g|180|17|0.5|12|Portion:50
Schmelzkäse-Scheiben|Scheiblettenkäse;Toastkäse;Burgerkäse;Schmelzkäse|kaese|g|280|14|6|22|Scheibe:20
Streichkäse|Dreieckskäse;Die Ecke;Schmelzkäse streichfähig|kaese|g|240|11|5|19.5|Ecke:17;Portion:30
Kräuterfrischkäse|Frischkäse Kräuter;Kräuteraufstrich|kaese|g|230|5.5|3.5|21.5|Portion:30
Babybel|Mini Babybel;Mini-Käse|kaese|g|300|22|0|23.5|Stück:20
Limburger|Romadur;Weinkäse|kaese|g|275|22|0|20.5|Portion:30
Paneer||kaese|g|300|19|3|24|Portion:100
Obatzda|Obazda;Obatzter|kaese|g|300|12|3|27|Portion:50
Liptauer|Liptauer Aufstrich|kaese|g|210|9|4|17.5|Portion:30
Veganer Käse|Käse vegan;Käseersatz;Käsealternative vegan|kaese|g|280|0.5|20|22|Scheibe:20
Mandeln|Mandeln gemahlen;Mandelblättchen|nuss|g|590|21|5.7|52|Handvoll:30
Walnüsse|Walnuss|nuss|g|660|15|7|62|Handvoll:30
Haselnüsse|Haselnuss;Haselnüsse gemahlen|nuss|g|650|15|7|61|Handvoll:30
Cashewkerne|Cashews;Cashewnüsse|nuss|g|575|18|30|44|Handvoll:30
Erdnüsse|Erdnüsse geröstet;Erdnuss|nuss|g|590|25|11|49|Handvoll:30
Erdnussbutter|Erdnussmus;Peanut Butter;Erdnusscreme|nuss|g|615|25|12|50|EL:15;TL:8
Mandelmus||nuss|g|625|21|7|55|EL:15
Pistazien||nuss|g|580|20|17|46|Handvoll:30
Studentenfutter|Trail Mix;Nussmischung|nuss|g|470|13|38|30|Handvoll:40
Chiasamen|Chia;Chia Samen|nuss|g|450|17|8|31|EL:12
Leinsamen|Leinsamen geschrotet|nuss|g|480|21|2|37|EL:10
Sonnenblumenkerne||nuss|g|590|21|12|51|EL:10
Kürbiskerne||nuss|g|590|35|5|49|EL:10
Kichererbsen|Kichererbsen Dose|nuss|g|120|7|15|2.5|Portion:120
Linsen (roh)|Linsen;Rote Linsen;Berglinsen|nuss|g|330|24|50|1.5|Portion:70
Linsen (gekocht)|Linsen gekocht;Linsen Dose|nuss|g|116|9|16|0.4|Portion:200
Kidneybohnen|Rote Bohnen;Kidneybohnen Dose|nuss|g|88|6.5|11|0.5|Portion:120
Weiße Bohnen|Weiße Bohnen Dose;Cannellini|nuss|g|95|7|13|0.5|Portion:120
Tofu|Tofu natur|nuss|g|125|13|1.5|7.5|Portion:100
Räuchertofu|Tofu geräuchert|nuss|g|165|17|1.5|10|Portion:100
Hummus|Humus|nuss|g|260|7|11|20|EL:20
Macadamia|Macadamianüsse;Macadamianuss|nuss|g|720|8|5|75|Handvoll:30
Paranüsse|Paranuss|nuss|g|680|14|4|67|Stück:4
Pekannüsse|Pekannuss|nuss|g|700|9|4.5|72|Handvoll:30
Pinienkerne|Pinienkern|nuss|g|675|13.7|4|68|EL:10
Maroni|Esskastanien;Maronen;Edelkastanien;Kastanien|nuss|g|245|3.2|50|2.2|Portion:100
Cashewmus||nuss|g|610|18|25|49|EL:15
Haselnussmus||nuss|g|650|14|7|62|EL:15
Tahini|Sesammus;Sesampaste;Tahin|nuss|g|620|17|10|56|EL:15
Sesam|Sesamsamen;Sesamkörner|nuss|g|575|18|10|50|EL:10
Hanfsamen|Hanfsamen geschält|nuss|g|580|31|4.7|49|EL:10
Kakaonibs|Kakao Nibs|nuss|g|600|14|8|50|EL:10
Flohsamenschalen|Flohsamen|nuss|g|200|2|3|0.6|EL:5
Kichererbsen (getrocknet)|Kichererbsen roh|nuss|g|335|19|44|6|Portion:70
Schwarze Bohnen|Black Beans;Schwarze Bohnen Dose|nuss|g|90|7|12|0.5|Portion:120
Sojabohnen (getrocknet)|Sojabohnen|nuss|g|400|36|8|20|Portion:50
Sojaschnetzel|Sojafleisch;Sojagranulat;Texturiertes Soja|nuss|g|345|50|13|1.5|Portion:50
Tempeh||nuss|g|195|19|7|11|Portion:100
Seitan|Weizeneiweiß|nuss|g|140|25|4|2|Portion:100
Seidentofu|Silken Tofu|nuss|g|55|5|1.5|2.5|Portion:100
Veggie-Burger-Patty|Veganer Burger;Beyond Burger;Pflanzliches Patty;Vegan Patty;Veggie Patty|nuss|g|240|17|5|17|Stück:113
Veganes Hack|Veggie Hack;Hackalternative;Pflanzenhack|nuss|g|180|18|4|10|Portion:125
Vegane Nuggets|Veggie Nuggets|nuss|g|230|14|18|11|Stück:20
Vegane Würstchen|Veggie Würstchen;Tofuwürstchen|nuss|g|210|16|5|14|Stück:50
Schälerbsen|Spalterbsen;Erbsen gelb getrocknet;Erbsen getrocknet|nuss|g|330|23|50|1.4|Portion:70
Lupinen|Lupinenkerne|nuss|g|120|16|7|3|Portion:100
Olivenöl|Öl;Olivenöl extra vergine|fett|g|899|0|0|100|EL:10;TL:4
Rapsöl|Sonnenblumenöl;Pflanzenöl|fett|g|899|0|0|100|EL:10;TL:4
Kokosöl|Kokosfett;Palmin|fett|g|899|0|0|100|EL:10;TL:4
Butter||fett|g|741|0.7|0.6|82|TL:5;Portion:10
Margarine||fett|g|720|0.2|0.5|80|TL:5;Portion:10
Halbfettmargarine|Halbfettbutter;Lätta|fett|g|360|0.5|1|39|TL:5;Portion:10
Mayonnaise|Mayo|fett|g|680|1.1|2|75|EL:15
Ghee|Butterschmalz;Geklärte Butter|fett|g|897|0.3|0|99.5|EL:10;TL:4
Schweineschmalz|Schmalz;Griebenschmalz|fett|g|898|0|0|99.7|TL:5
Leinöl||fett|g|899|0|0|100|EL:10;TL:4
Kürbiskernöl|Kernöl;Sesamöl;Walnussöl|fett|g|899|0|0|100|EL:10;TL:4
Erdnussöl|Frittieröl;Avocadoöl|fett|g|899|0|0|100|EL:10;TL:4
MCT-Öl|MCT Öl|fett|g|899|0|0|100|EL:10;TL:4
Kräuterbutter|Knoblauchbutter|fett|g|660|1|2|72|TL:5;Portion:10
Ketchup|Tomatenketchup|sauce|g|100|1.2|23|0.1|EL:15
BBQ-Sauce|Barbecue-Soße;Grillsoße|sauce|g|160|1|37|0.3|EL:15
Senf|Mittelscharfer Senf;Dijon-Senf|sauce|g|90|6|5.5|4.5|TL:5
Pesto|Pesto Genovese;Pesto rosso;Bärlauchpesto|sauce|g|490|5|5|50|EL:15
Tomatensoße|Tomatensauce;Pastasoße;Nudelsoße|sauce|g|55|1.6|8|1.5|Portion:125
Passata|Passierte Tomaten;Tomaten passiert|sauce|g|33|1.4|5.5|0.2|Portion:125
Sojasoße|Sojasauce|sauce|ml|55|8|5|0.1|EL:15
Balsamico|Balsamicoessig;Aceto Balsamico|sauce|ml|110|0.5|25|0|EL:15
Salatdressing|Dressing;Joghurtdressing;French Dressing|sauce|g|200|1|8|18|EL:15
Knoblauchsoße|Knoblauchsauce;Aioli;Dönersoße|sauce|g|350|1.5|6|35|EL:15
Sweet-Chili-Soße|Sweet Chili Sauce;Chilisoße süß|sauce|g|200|0.5|48|0.4|EL:15
Hollandaise|Sauce Hollandaise|sauce|g|460|1.5|5|48|Portion:50
Bratensoße|Soße;Sauce;Dunkle Soße|sauce|g|45|1|5|2|Portion:60
Remoulade|Sauce Tartare;Tartarsoße|sauce|g|500|1|6|52|EL:15
Salatmayonnaise|Mayo light;Mayonnaise light;Salatcreme;Miracel Whip|sauce|g|300|1|10|28|EL:15
Cocktailsoße|Cocktailsauce;Burgersoße;Burger Sauce;Big Mac Soße|sauce|g|330|1|12|31|EL:15
Tomatenmark|Paradeismark|sauce|g|85|4.5|13|0.5|EL:15
Currysoße|Curry Ketchup;Curryketchup;Currysauce|sauce|g|115|1.2|26|0.3|EL:15
Ketchup zuckerfrei|Ketchup ohne Zucker;Ketchup zero|sauce|g|30|1.5|4.5|0.2|EL:15
Süßer Senf|Senf süß;Weißwurstsenf;Kremser Senf|sauce|g|160|5|25|4|TL:5
Sriracha|Chilisauce;Scharfe Soße;Hot Sauce|sauce|g|95|1.9|19|0.9|TL:5
Sambal Oelek|Sambal|sauce|g|60|1.5|6|3|TL:5
Harissa||sauce|g|130|2.5|9|9|TL:5
Wasabi|Wasabipaste|sauce|g|290|3|45|10|TL:3
Meerrettich|Kren;Sahnemeerrettich;Apfelkren|sauce|g|100|1.8|11|5|TL:5
Teriyaki-Soße|Teriyaki Sauce;Teriyaki|sauce|ml|90|5|16|0.1|EL:15
Hoisin-Soße|Hoisin Sauce;Hoisin|sauce|g|220|3.3|44|3.4|EL:15
Austernsoße|Austernsauce|sauce|g|51|1.4|11|0.3|EL:15
Fischsoße|Fischsauce|sauce|ml|35|5|3.6|0|EL:15
Worcestersoße|Worcestershire;Worcestersauce|sauce|ml|78|0|19.5|0|TL:5
Süß-Sauer-Soße|Sweet and Sour;Süßsauer Soße|sauce|g|150|0.3|36|0.2|EL:15
Erdnusssoße|Satay-Soße;Satay Sauce;Erdnusssauce|sauce|g|330|8|20|24|EL:20
Currypaste|Rote Currypaste;Grüne Currypaste|sauce|g|110|2|10|6.5|TL:10
Mango-Chutney|Chutney|sauce|g|235|0.6|57|0.3|EL:15
Ajvar||sauce|g|90|1.5|9|5|EL:20
Guacamole||sauce|g|155|1.8|4|14|EL:20
Salsa|Salsa Dip;Tomatensalsa|sauce|g|36|1.3|6|0.4|EL:20
Tzatziki|Zaziki|sauce|g|120|4|4|9.5|EL:20
Kräuterquark|Quarkdip;Topfenaufstrich|sauce|g|120|9|4|7.5|EL:20
Caesar-Dressing|Caesar Dressing|sauce|g|450|2|4|47|EL:15
Rahmsoße|Sahnesoße;Champignonrahmsoße;Jägersoße;Pilzsoße|sauce|g|105|1.5|5|8.5|Portion:60
Käsesoße|Käsesauce;Nacho Cheese;Cheese Dip|sauce|g|180|5|8|14|Portion:50
Bolognese-Soße|Bolognesesoße;Sugo Bolognese;Ragù;Fleischsoße|sauce|g|105|6.5|5|6.5|Portion:150
Röstzwiebeln|Röstzwiebel;Geröstete Zwiebeln|sauce|g|590|5|40|44|EL:5
Essig|Weißweinessig;Apfelessig;Kräuteressig;Rotweinessig|sauce|ml|20|0|0.6|0|EL:15
Zitronensaft|Limettensaft|sauce|ml|22|0.4|4.5|0.2|EL:15
Gemüsebrühe|Brühe;Rinderbrühe;Hühnerbrühe;Bouillon;Suppe klar;Rindsuppe;Klare Suppe|sauce|ml|5|0.3|0.5|0.2|Tasse:250;Teller:300
Salz|Meersalz|sauce|g|0|0|0|0|Prise:1;TL:6
Hefeflocken|Edelhefeflocken|sauce|g|370|48|21|4.5|EL:5
Pfeffersoße|Pfefferrahmsoße;Pfeffersauce|sauce|g|95|1.5|6|7|Portion:60
Honig-Senf-Soße|Honig-Senf-Dressing;Senf-Dill-Soße|sauce|g|330|1.5|20|27|EL:15
Zigeunersoße|Paprikasoße;Paprikasauce|sauce|g|85|1|17|1|EL:20
Baba Ganoush|Auberginencreme;Melanzanicreme|sauce|g|130|2|6|11|EL:20
Nuss-Nougat-Creme|Nutella;Schokocreme;Schokoaufstrich|suess|g|539|6.3|57.5|30.9|TL:8;EL:15
Honig||suess|g|306|0.4|75|0|TL:8;EL:20
Marmelade|Konfitüre;Gelee;Fruchtaufstrich;Marmelad|suess|g|250|0.4|60|0.1|TL:10;EL:20
Ahornsirup|Agavendicksaft|suess|g|268|0|67|0.1|EL:20
Zucker|Haushaltszucker|suess|g|400|0|100|0|TL:5;EL:12
Vollmilchschokolade|Schokolade;Milchschokolade;Schokonikolaus;Schokoweihnachtsmann;Schokohase|suess|g|535|7|57|30|Rippe:12;Tafel:100
Zartbitterschokolade|Zartbitter;Dunkle Schokolade;Schokolade 70 %|suess|g|575|9|33|43|Rippe:12;Tafel:100
Gummibärchen|Gummibären;Fruchtgummi;Goldbären|suess|g|343|6.9|77|0.5|Handvoll:25;Tüte:200
Butterkekse|Kekse;Butterkeks|suess|g|440|7.5|72|12.5|Stück:8
Chips|Kartoffelchips|suess|g|535|6|50|34|Handvoll:25;Tüte:175
Salzstangen|Salzbrezeln|suess|g|375|10|76|3.5|Handvoll:25
Popcorn||suess|g|460|8|55|22.5|Portion:30
Eis|Speiseeis;Eiscreme;Vanilleeis;Eiskugel|suess|g|207|3.5|24|11|Kugel:60
Rührkuchen|Kuchen;Marmorkuchen;Gugelhupf;Gugelhopf|suess|g|400|6|50|19.5|Stück:70
Käsekuchen|Käsesahnetorte;Topfentorte;Cheesecake|suess|g|260|7|26|14|Stück:120
Muffin|Schokomuffin;Muffins|suess|g|410|5.5|50|21|Stück:90
Donut|Donuts|suess|g|410|5.5|47|22|Stück:65
Berliner|Krapfen;Kreppel|suess|g|350|6|47|15|Stück:70
Müsliriegel|Müsli-Riegel;Cerealienriegel|suess|g|420|6|65|14|Riegel:25
Schokoriegel|Snickers;Mars;Twix|suess|g|480|7.5|60|23|Riegel:50
Pudding|Schokopudding;Vanillepudding|suess|g|110|3.2|17.5|3|Becher:125
Milchreis||suess|g|115|3.3|19|2.8|Becher:200
Kakaopulver (ungesüßt)|Backkakao;Kakao ungesüßt;Kakaopulver|suess|g|355|20|11|21|TL:5
Kakaogetränkepulver|Kaba;Nesquik;Trinkschokolade Pulver;Instant Kakao|suess|g|385|5|81|3.5|EL:12
Süßstoff|Stevia;Erythrit;Süßstofftabletten|suess|g|0|0|0|0|TL:5
Puderzucker|Staubzucker;Brauner Zucker;Rohrzucker|suess|g|400|0|100|0|TL:5;EL:12
Weiße Schokolade||suess|g|555|6|58|33|Rippe:12;Tafel:100
Nussschokolade|Haselnussschokolade;Ganze-Nuss-Schokolade|suess|g|550|8|50|35|Rippe:12;Tafel:100
Kinderschokolade|Kinder Riegel;Kinder Bueno;Kinder Country|suess|g|565|8.7|53|35|Riegel:21
Pralinen|Praline;Mon Chéri;Ferrero Rocher;Rocher;Merci|suess|g|570|8|45|40|Stück:12
Mozartkugel|Mozartkugeln|suess|g|450|5|55|23|Stück:20
Schokolinsen|Smarties;M&Ms;Schokodragees|suess|g|480|5|70|20|Handvoll:30
Waffelriegel|Hanuta;Duplo;Pick Up;Knoppers;Kitkat|suess|g|540|7.5|52|33|Stück:22
Milchschnitte|Milch-Schnitte|suess|g|420|8|38|26.5|Stück:28
Manner Schnitten|Waffelschnitten;Neapolitaner;Manner|suess|g|500|6.5|62|25|Schnitte:8;Packung:75
Marzipan|Marzipankartoffeln|suess|g|480|8|56|25|Stück:15
Lakritz|Lakritze;Salmiak|suess|g|350|3|80|1|Handvoll:25
Marshmallows|Marshmallow;Mäusespeck|suess|g|330|2.5|80|0.2|Stück:7
Bonbons|Bonbon;Zuckerl;Hustenbonbons|suess|g|390|0|97|0.2|Stück:5
Gebrannte Mandeln||suess|g|500|12|50|28|Tüte:100
Tortilla-Chips|Nachos;Nacho Chips;Tortillachips|suess|g|490|7|62|23|Handvoll:25;Tüte:200
Erdnussflips|Flips;Erdnusslocken;Soletti Flips|suess|g|520|13|50|30|Handvoll:25;Tüte:200
Stapelchips|Pringles|suess|g|530|4.5|52|33|Handvoll:25;Rolle:165
Schoko-Reiswaffeln|Reiswaffel mit Schokolade;Schoko Reiswaffel|suess|g|490|7|62|23|Stück:17
Nussriegel|Nuss-Riegel;Kind Bar;Erdnussriegel|suess|g|510|14|40|33|Riegel:40
Waffeln|Waffel;Belgische Waffel|suess|g|380|6.5|46|18.5|Stück:60
Cookies|Cookie;Chocolate Chip Cookies|suess|g|490|5.5|64|23.5|Stück:25
Schokokekse|Prinzenrolle;Oreo;Doppelkekse;Schokoladenkekse|suess|g|480|5.5|68|20.5|Stück:11
Haferkekse|Hafer-Kekse;Hafercookies|suess|g|460|7|65|19|Stück:12
Biskotten|Löffelbiskuits;Biskuit|suess|g|390|8|80|4|Stück:6
Brownie|Brownies|suess|g|440|5.5|55|22|Stück:60
Apfelstrudel|Strudel;Topfenstrudel|suess|g|230|3|32|10|Stück:150
Apfelkuchen|Obstkuchen;Streuselkuchen;Zwetschkenkuchen|suess|g|260|3.5|38|10.5|Stück:120
Sachertorte|Schokotorte;Schokoladentorte|suess|g|370|5|47|18|Stück:100
Sahnetorte|Schwarzwälder Kirschtorte;Torte;Cremetorte|suess|g|260|4|25|16|Stück:130
Tiramisu||suess|g|285|5.5|28|17|Portion:120
Mousse au Chocolat|Schokomousse|suess|g|290|5|25|19|Portion:100
Zimtschnecke|Zimtschnecken;Cinnamon Roll;Franzbrötchen|suess|g|370|6|52|15|Stück:90
Plundergebäck|Plunder;Puddingbrezel;Puddingschnecke;Nussschnecke;Topfengolatsche;Golatsche|suess|g|370|6|45|18|Stück:100
Apfeltasche|Apfeltaschen|suess|g|330|4|38|17.5|Stück:100
Lebkuchen|Elisenlebkuchen|suess|g|380|6|65|11|Stück:30
Vanillekipferl|Weihnachtskekse;Plätzchen;Weihnachtsbäckerei;Kekse Weihnachten|suess|g|500|6|58|27|Stück:10
Stollen|Christstollen|suess|g|400|6|54|17.5|Scheibe:50
Spekulatius||suess|g|470|6|70|18|Stück:8
Grießbrei|Grießpudding;Grießkoch|suess|g|110|4|17.5|2.8|Schüssel:250
Eis am Stiel|Magnum;Stieleis;Eis mit Schokoüberzug|suess|g|330|4|30|21|Stück:80
Wassereis|Calippo;Fruchteis|suess|g|85|0|21|0|Stück:70
Softeis|Soft-Eis;McFlurry|suess|g|200|4|30|7|Portion:150
Frozen Joghurt|Frozen Yogurt;Frozen Yoghurt|suess|g|130|3.5|23|2.5|Becher:150
Punschkrapfen|Punschkrapferl|suess|g|380|3.5|60|14|Stück:60
Linzer Torte|Linzer Schnitte;Linzer Augen|suess|g|430|6|55|20|Stück:80
Cremeschnitte|Cremeschnitten;Mille-feuille|suess|g|280|4|30|16|Stück:130
Schokokuss|Schaumkuss;Schokoschaumkuss|suess|g|420|3.5|65|16|Stück:25
Mohnstrudel|Nussstrudel;Mohnkuchen;Nusskuchen;Nussbeugel|suess|g|400|8|50|19|Stück:80
Bienenstich||suess|g|330|5|40|17|Stück:100
Rumkugel|Rumkugeln|suess|g|450|4|60|21|Stück:25
Cantuccini|Cantucci|suess|g|430|10|65|14|Stück:10
Churros|Churro|suess|g|400|5|45|22|Stück:30
Rote Grütze|Grütze|suess|g|110|0.5|26|0.2|Portion:150
Fruchtschnitte|Fruchtriegel;Fruchtschnitten|suess|g|340|2|78|1|Stück:25
Wasser|Mineralwasser;Sprudel;Leitungswasser|getraenk|ml|0|0|0|0|Glas:250;Flasche:500
Kaffee|Kaffee schwarz;Espresso;Filterkaffee;Verlängerter;Kleiner Brauner;Großer Brauner;Americano|getraenk|ml|2|0.1|0.3|0|Tasse:200
Cappuccino||getraenk|ml|40|2.2|3.3|2|Tasse:200
Latte Macchiato|Milchkaffee;Latte;Caffè Latte;Iced Latte;Eis-Latte|getraenk|ml|45|2.6|3.7|2.1|Glas:300
Tee|Tee ungesüßt;Grüner Tee;Früchtetee|getraenk|ml|1|0|0.2|0|Tasse:250
Cola|Coca-Cola;Coke|getraenk|ml|42|0|10.6|0|Glas:250;Dose:330;Flasche:500
Cola Zero|Coke Zero;Cola light;Pepsi Max|getraenk|ml|0|0|0|0|Glas:250;Dose:330;Flasche:500
Limonade|Fanta;Sprite;Limo|getraenk|ml|40|0|10|0|Glas:250;Flasche:500
Apfelsaft||getraenk|ml|46|0.1|11|0.1|Glas:250
Orangensaft|O-Saft|getraenk|ml|43|0.7|9|0.1|Glas:250
Apfelschorle|Schorle;Saftschorle;Apfelsaft gespritzt;Gespritzter|getraenk|ml|24|0|5.5|0|Glas:250;Flasche:500
Eistee|Ice Tea|getraenk|ml|28|0|6.8|0|Glas:250;Flasche:500
Kakao|Schokomilch;Kakaogetränk;Kakao mit Milch|getraenk|ml|74|3.3|10.5|1.9|Glas:250
Smoothie|Frucht-Smoothie|getraenk|ml|55|0.6|12|0.2|Flasche:250
Energydrink|Red Bull;Monster;Energy Drink|getraenk|ml|46|0|11|0|Dose:250;Dose groß:500
Energydrink zuckerfrei|Red Bull Sugarfree;Monster Ultra;Energy zero|getraenk|ml|3|0|0|0|Dose:250;Dose groß:500
Bier|Pils;Helles;Weizenbier;Märzen;Lager|getraenk|ml|42|0.5|3|0|Glas:300;Flasche:500
Alkoholfreies Bier|Bier alkoholfrei;Alkoholfrei|getraenk|ml|25|0.4|5.5|0|Flasche:500
Radler|Alster|getraenk|ml|45|0.3|7.5|0|Flasche:500
Rotwein|Wein;Wein rot|getraenk|ml|80|0.1|2.6|0|Glas:200
Weißwein|Wein weiß|getraenk|ml|75|0.1|2.6|0|Glas:200
Sekt|Prosecco;Champagner|getraenk|ml|80|0.1|4|0|Glas:100
Flat White||getraenk|ml|55|3|4.5|2.8|Tasse:180
Kaffee mit Milch|Melange;Wiener Melange;Verlängerter mit Milch;Brauner|getraenk|ml|15|0.8|1.2|0.7|Tasse:200
Hafer-Latte|Hafer Cappuccino;Oat Latte;Latte mit Hafermilch|getraenk|ml|38|0.6|5|1.5|Glas:300
Latte mit Sirup|Caramel Latte;Vanilla Latte;Frappuccino;Caramel Macchiato|getraenk|ml|75|3|10.5|2.4|Becher:350
Eiskaffee||getraenk|ml|110|2|13|5.5|Glas:300
Heiße Schokolade|Trinkschokolade|getraenk|ml|90|3.5|12|3|Tasse:250
Chai Latte|Chai|getraenk|ml|65|2|10.5|1.6|Becher:300
Matcha Latte|Matcha|getraenk|ml|50|2.5|5.5|2|Becher:300
Mate|Club-Mate;Mate-Tee|getraenk|ml|20|0|5|0|Flasche:500
Limonade zuckerfrei|Fanta Zero;Sprite Zero;Zero Limo;Limo zero|getraenk|ml|1|0|0.2|0|Dose:330;Flasche:500
Almdudler|Kräuterlimonade|getraenk|ml|32|0|8|0|Flasche:350
Spezi|Mezzo Mix;Cola-Mix|getraenk|ml|42|0|10.5|0|Flasche:500
Tonic Water|Ginger Ale;Bitter Lemon|getraenk|ml|38|0|9.3|0|Glas:200
Kombucha||getraenk|ml|20|0|4.5|0|Flasche:330
Kokoswasser||getraenk|ml|19|0.2|4|0|Packung:330
Multivitaminsaft|ACE-Saft;Multi-Saft;Multivitamin|getraenk|ml|50|0.4|11.5|0.1|Glas:250
Traubensaft|Johannisbeersaft;Roter Traubensaft|getraenk|ml|70|0.3|16.5|0|Glas:250
Tomatensaft||getraenk|ml|17|0.8|3|0.1|Glas:200
Karottensaft|Möhrensaft|getraenk|ml|28|0.6|5.5|0.2|Glas:200
Sirup mit Wasser|Holundersirup;Himbeersirup;Hollersaft;Himbeersaft verdünnt|getraenk|ml|28|0|7|0|Glas:250
Sportgetränk|Isostar;Powerade;Gatorade;Iso-Drink|getraenk|ml|25|0|6|0|Flasche:500
Milchshake|Milkshake|getraenk|ml|110|3.3|17|3.2|Becher:300
Bubble Tea|Boba|getraenk|ml|70|0.5|14|1.5|Becher:500
Malzbier|Vitamalz;Karamalz|getraenk|ml|45|0.4|10.5|0|Flasche:330
Alkoholfreies Weizen|Weizen alkoholfrei;Erdinger alkoholfrei|getraenk|ml|25|0.5|5.3|0|Flasche:500
Weißbier|Weizen;Hefeweizen|getraenk|ml|45|0.5|3|0|Flasche:500
Cider|Apfelwein;Most;Apfelmost|getraenk|ml|45|0|4|0|Glas:300
Spritzer|Weißer Spritzer;Weinschorle;G'spritzter;Sommerspritzer|getraenk|ml|40|0|1.3|0|Glas:250
Aperol Spritz|Spritz;Hugo;Lillet Wildberry|getraenk|ml|65|0|6.5|0|Glas:250
Glühwein|Punsch;Jagatee|getraenk|ml|110|0.1|14|0|Tasse:200
Kinderpunsch|Punsch alkoholfrei|getraenk|ml|50|0|12|0|Tasse:200
Rosé|Roséwein|getraenk|ml|75|0.1|3|0|Glas:200
Schnaps|Wodka;Vodka;Gin;Rum;Whisky;Korn;Tequila;Obstler;Spirituose|getraenk|ml|230|0|0|0|Shot:20;Stamperl:20;Glas:40
Likör|Jägermeister;Baileys;Eierlikör;Amaretto;Pfefferminzlikör|getraenk|ml|280|0|25|0|Shot:20
Longdrink|Gin Tonic;Rum Cola;Whisky Cola;Cuba Libre|getraenk|ml|75|0|6.5|0|Glas:300
Wodka-Energy|Vodka Bull;Wodka Red Bull|getraenk|ml|80|0|7.5|0|Glas:300
Cocktail|Mojito;Caipirinha;Piña Colada;Sex on the Beach|getraenk|ml|120|0|11|0|Glas:250
Eistee zuckerfrei|Eistee zero;Ice Tea zero|getraenk|ml|1|0|0.2|0|Glas:250;Flasche:500
Zitronenlimonade|Lemonade;Hausgemachte Limonade;Zitronenlimo|getraenk|ml|45|0|11|0|Glas:300
Döner|Döner Kebab;Dönerkebab;Döner im Brot|gericht|g|215|11|20|10|Stück:400
Dürüm|Dürüm Döner;Yufka|gericht|g|220|11|21|10|Stück:400
Pizza Margherita|Pizza|gericht|g|250|10|32|9|Ganze Pizza:350;Stück:60
Pizza Salami|Pizza Diavola;Pizza Peperoni|gericht|g|270|11|30|12|Ganze Pizza:350;Stück:60
Burger|Hamburger;Burger Restaurant|gericht|g|250|13|22|12|Stück:280
Cheeseburger||gericht|g|255|13|26|11|Stück:120
Chicken Nuggets|Nuggets;Hähnchen-Nuggets|gericht|g|270|15|17|16|Stück:17
Chicken Wings|Hähnchenflügel;Wings|gericht|g|250|20|3|18|Stück:35
Currywurst|Currywurst mit Soße|gericht|g|200|8|10|14|Portion:200
Schnitzel (paniert)|Wiener Schnitzel;Schnitzel;Schnitzel Wiener Art;Paniertes Schnitzel;Schnitzel Wiener Art;Kalbsschnitzel paniert|gericht|g|230|17|12|13|Stück:180
Spaghetti Bolognese|Bolognese;Nudeln Bolognese|gericht|g|140|7|17|4.5|Teller:400
Lasagne||gericht|g|150|8|12|7.5|Portion:350
Chili con Carne|Chili|gericht|g|110|8|8|4.5|Teller:350
Gulasch|Rindergulasch;Fiakergulasch;Saftgulasch|gericht|g|115|14|3|5|Portion:250
Hähnchen-Curry|Curry;Chicken Curry|gericht|g|130|10|6|7|Portion:350
Sushi|Maki;Sushi Maki|gericht|g|150|5|28|2|Stück:25
Pfannkuchen|Pancakes;Eierkuchen;Crêpes;Palatschinken;Palatschinke|gericht|g|200|7|25|8|Stück:60
Kartoffelsalat|Erdäpfelsalat|gericht|g|150|2|13|10|Portion:200
Nudelsalat||gericht|g|200|4.5|20|11.5|Portion:200
Falafel||gericht|g|330|13|31|17|Stück:20
Frühlingsrolle|Frühlingsrollen|gericht|g|220|5|25|11|Stück:60
Gebratene Nudeln|Bami Goreng;Mie Goreng|gericht|g|170|5.5|23|6|Portion:350
Gebratener Reis|Nasi Goreng|gericht|g|165|5|24|5.5|Portion:350
Kartoffelpuffer|Reibekuchen;Rösti;Reiberdatschi;Hash Browns;Erdäpfelpuffer|gericht|g|200|3|20|12|Stück:70
Gemüsesuppe|Suppe;Tomatensuppe;Minestrone|gericht|g|35|1.2|5|1|Teller:300
Erbseneintopf|Eintopf;Linseneintopf|gericht|g|90|5.5|9|3|Teller:350
Poke Bowl|Bowl;Buddha Bowl|gericht|g|140|8|17|4.5|Schüssel:450
Chicken Wrap|Wrap Hähnchen|gericht|g|210|11|22|8.5|Stück:250
Käsebrötchen|Belegtes Brötchen|gericht|g|260|11|30|10.5|Stück:110
Leberkässemmel|Leberkäsbrötchen;Fleischkäsebrötchen|gericht|g|270|10|26|14|Stück:160
Käsespätzle|Kasnocken;Kasspatzen;Käsknöpfle|gericht|g|240|10|22|12.5|Portion:350
Flammkuchen||gericht|g|245|7|26|12.5|Ganzer:300
Hot Dog|Hotdog|gericht|g|260|9|25|14|Stück:130
Baked Beans|Bohnen in Tomatensoße|gericht|g|85|5|13|0.3|Portion:200
Porridge|Haferbrei;Porridge mit Milch|gericht|g|100|4|14|3|Schüssel:300
Cordon bleu|Cordon Bleu;Gefülltes Schnitzel|gericht|g|255|18|11|15.5|Stück:220
Hähnchenschnitzel (paniert)|Hühnerschnitzel paniert;Backhendl;Chicken Schnitzel|gericht|g|220|19|12|10.5|Stück:150
Rindsroulade|Rouladen;Rinderroulade|gericht|g|165|17|3|9.5|Stück:180
Geschnetzeltes|Zürcher Geschnetzeltes;Rahmgeschnetzeltes|gericht|g|135|12|3|8|Portion:250
Jägerschnitzel|Rahmschnitzel;Paprikaschnitzel|gericht|g|170|14|5|10.5|Portion:300
Zwiebelrostbraten||gericht|g|210|17|6|13|Portion:350
Schweinsbraten mit Knödel|Schweinebraten mit Knödel;Schweinsbraten mit Sauerkraut|gericht|g|175|10|14|8.5|Teller:550
Königsberger Klopse|Klopse|gericht|g|150|9|6|10|Portion:300
Hühnerfrikassee|Frikassee|gericht|g|120|10|6|6|Portion:300
Gefüllte Paprika|Paprika gefüllt|gericht|g|110|6.5|7|6|Stück:300
Kohlrouladen|Krautrouladen|gericht|g|100|6|5|6|Stück:250
Erdäpfelgulasch|Kartoffelgulasch;Würstelgulasch|gericht|g|100|3.5|11|4.5|Teller:350
Eiernockerl||gericht|g|175|7|20|7.5|Portion:350
Krautfleckerl||gericht|g|160|4.5|21|6.5|Portion:350
Schinkenfleckerl|Nudelauflauf;Schinkennudeln|gericht|g|165|8|17|7|Portion:350
Kaiserschmarrn|Kaiserschmarren;Schmarrn|gericht|g|230|6.5|30|9.5|Portion:300
Germknödel|Dampfnudel;Dampfnudeln|gericht|g|260|6|42|7|Stück:200
Marillenknödel|Topfenknödel;Zwetschkenknödel;Zwetschgenknödel|gericht|g|190|6|28|5.5|Stück:80
Langos|Lángos|gericht|g|330|6.5|35|18|Stück:200
Crêpe mit Nutella|Nutella Crêpe;Palatschinke mit Nutella|gericht|g|300|6|38|13.5|Stück:120
Frittatensuppe|Nudelsuppe;Leberknödelsuppe;Grießnockerlsuppe;Suppe mit Einlage|gericht|g|45|2.5|4.5|1.8|Teller:350
Hühnersuppe|Hühnernudelsuppe;Hühnerbrühe mit Nudeln|gericht|g|40|3|3.5|1.4|Teller:350
Gulaschsuppe||gericht|g|75|5.5|5|3.5|Teller:350
Cremesuppe|Kürbissuppe;Kürbiscremesuppe;Kartoffelsuppe;Brokkolisuppe;Erdäpfelsuppe|gericht|g|60|1.2|6|3.5|Teller:300
Miso-Suppe|Misosuppe|gericht|g|25|1.8|2.5|0.8|Schüssel:250
Ramen|Ramen-Suppe;Ramen Bowl|gericht|g|90|5|9|3.5|Schüssel:550
Pho|Pho Bo;Vietnamesische Nudelsuppe|gericht|g|55|4|6.5|1.2|Schüssel:600
Instantnudeln|Yum Yum;Cup Noodles;Instant Ramen;5-Minuten-Terrine|gericht|g|450|9|60|19|Packung:65
Kartoffelgratin|Gratin;Kartoffelauflauf;Erdäpfelgratin|gericht|g|135|4|11|8.5|Portion:250
Ofengemüse|Grillgemüse|gericht|g|75|1.8|7|4.5|Portion:250
Ratatouille|Gemüseeintopf|gericht|g|60|1.3|5.5|3.5|Portion:250
Quiche|Quiche Lorraine|gericht|g|270|9|18|18|Stück:150
Risotto|Pilzrisotto|gericht|g|140|3.8|20|4.8|Teller:350
Paella||gericht|g|150|9|17|5|Teller:400
Spaghetti Carbonara|Carbonara;Pasta Carbonara|gericht|g|200|8.5|23|8.5|Teller:400
Aglio e Olio|Spaghetti Aglio e Olio;Pasta mit Knoblauch und Öl|gericht|g|190|5|27|7|Teller:350
Pasta mit Tomatensoße|Spaghetti Napoli;Penne Arrabbiata;Pasta Pomodoro;Nudeln mit Tomatensoße|gericht|g|130|4.5|23|2|Teller:400
Pasta mit Pesto|Pesto Pasta;Spaghetti Pesto|gericht|g|220|6|27|10|Teller:350
Pasta mit Sahnesoße|Nudeln mit Sahnesoße;Pasta Alfredo;Tagliatelle mit Lachs|gericht|g|190|6.5|21|9|Teller:350
Mac and Cheese|Käsemakkaroni;Mac & Cheese|gericht|g|165|6.5|17|8|Portion:300
Ravioli (Dose)|Dosenravioli|gericht|g|90|3.3|13|2.6|Dose:400
Fertiggericht|Mikrowellengericht;Fertiggericht Mikrowelle|gericht|g|120|6|14|4|Packung:400
Pizza Hawaii|Pizza Schinken;Pizza Prosciutto;Pizza Funghi;Pizza Schinken-Pilze|gericht|g|235|11|29|8|Ganze Pizza:380;Stück:60
Pizza Tonno|Pizza Thunfisch|gericht|g|245|12|28|9.5|Ganze Pizza:380;Stück:60
Tiefkühlpizza|TK-Pizza;Ristorante Pizza;Steinofenpizza;Gustavo Gusto|gericht|g|245|10|27|10.5|Ganze Pizza:350;Hälfte:175
Pizzabrötchen|Pizzastange;Pizzaschnecke;Pizzaweckerl|gericht|g|260|10|32|10|Stück:100
Calzone||gericht|g|240|11|28|9|Stück:450
Lahmacun|Türkische Pizza|gericht|g|210|10|28|6.5|Stück:250
Pide|Pide mit Käse;Pide mit Hackfleisch|gericht|g|250|11|30|9.5|Stück:350
Börek|Burek;Börek mit Käse;Börek mit Spinat|gericht|g|300|9|27|17.5|Stück:200
Dönerbox|Döner Box;Dönerteller;Kebab Box|gericht|g|200|11|16|10.5|Box:450
Hähnchen-Döner|Chicken Döner;Hühnerdöner;Shawarma|gericht|g|200|12|20|8|Stück:400
Falafel-Wrap|Falafel Dürüm;Falafel im Brot|gericht|g|210|6.5|25|9.5|Stück:350
Gyros Pita|Pita Gyros|gericht|g|220|10|23|10|Stück:300
Gyros-Teller|Gyros mit Pommes;Gyrosteller|gericht|g|200|11|15|11|Teller:500
Souvlaki|Souvlaki-Spieß;Schaschlik|gericht|g|190|20|2|11.5|Spieß:120
Big Mac|Whopper;Big Tasty|gericht|g|245|12|20|13|Stück:220
Double Cheeseburger|Doppelcheeseburger|gericht|g|265|15.5|19|14|Stück:165
Chickenburger|Chicken Burger;McChicken;Crispy Chicken Burger|gericht|g|245|10|25|11.5|Stück:170
Fischburger|Filet-o-Fish;Fishburger|gericht|g|255|11|27|11|Stück:140
Chicken Strips|Chicken Tenders;Hähnchenstreifen paniert;Crispy Strips|gericht|g|260|17|15|14.5|Stück:35
Mozzarella-Sticks|Mozzarella Sticks|gericht|g|300|13|25|16.5|Stück:25
Onion Rings|Zwiebelringe|gericht|g|330|4.5|35|19|Portion:100
Calamari fritti|Frittierte Tintenfischringe;Tintenfischringe paniert|gericht|g|230|12|20|11.5|Portion:150
Fish and Chips|Fish & Chips|gericht|g|220|9|21|11|Portion:400
Nachos mit Käse|Nachos überbacken|gericht|g|300|8|30|16.5|Portion:200
Burrito||gericht|g|185|8.5|22|7|Stück:350
Burrito Bowl|Bowl mit Reis und Bohnen|gericht|g|130|8|15|4|Schüssel:500
Tacos|Taco|gericht|g|210|10|17|11|Stück:100
Quesadilla|Quesadillas|gericht|g|280|12|25|14.5|Stück:180
Nigiri|Lachs Nigiri;Sushi Nigiri|gericht|g|150|7|26|1.8|Stück:35
Inside-Out Roll|California Roll;Uramaki;Crunchy Roll|gericht|g|175|5|27|5|Stück:30
Onigiri||gericht|g|170|4|36|0.8|Stück:110
Gyoza|Dumplings;Dim Sum;Teigtaschen asiatisch|gericht|g|210|8|25|8.5|Stück:25
Maultaschen|Maultasche|gericht|g|200|9|24|7|Stück:80
Sommerrollen|Sommerrolle;Reispapierrollen|gericht|g|120|5|20|2|Stück:80
Pad Thai||gericht|g|170|7|23|5.5|Portion:400
Hähnchen süß-sauer|Chicken Sweet and Sour;Süß-Sauer Hähnchen|gericht|g|165|8.5|20|6|Portion:400
Knusprige Ente|Ente kross;Ente chinesisch|gericht|g|230|13|12|14.5|Portion:300
Thai-Curry|Rotes Curry;Grünes Curry;Panang Curry|gericht|g|140|7.5|6|9.5|Portion:350
Butter Chicken|Chicken Tikka Masala;Tikka Masala|gericht|g|150|11|6|9|Portion:350
Dal|Linsen-Dal;Dhal|gericht|g|115|6|14|3.5|Portion:300
Bibimbap||gericht|g|125|6|17|3.5|Schüssel:500
Teriyaki-Bowl|Teriyaki Chicken Bowl;Teriyaki Hähnchen|gericht|g|145|9|19|3.5|Schüssel:450
Hähnchen mit Reis|Meal Prep;Hähnchen Reis;Reis mit Hähnchen;Chicken Rice|gericht|g|130|11|16|2.5|Box:450
Hähnchen mit Süßkartoffel|Meal Prep Süßkartoffel|gericht|g|110|10|12|2.5|Box:450
Gemüselaibchen|Gemüse-Bratlinge;Veggie Laibchen;Gemüsebratling|gericht|g|200|5|20|11|Stück:80
Shakshuka|Schakschuka|gericht|g|95|5.5|5|6|Portion:350
Avocado-Toast|Avocadobrot|gericht|g|215|5.5|20|12.5|Scheibe:120
French Toast|Arme Ritter;Pofesen|gericht|g|230|8|25|11|Scheibe:70
Bircher Müsli|Birchermüsli;Overnight Oats|gericht|g|140|4.5|20|4.5|Schüssel:250
Chia-Pudding|Chiapudding|gericht|g|150|4.5|12|9|Glas:200
Açaí Bowl|Acai Bowl;Smoothie Bowl|gericht|g|110|2|18|3.5|Schüssel:350
Belegtes Brot|Schinkenbrot;Käsebrot;Wurstbrot;Jausenbrot;Butterbrot|gericht|g|230|10|27|9|Scheibe:90
Schinken-Käse-Toast|Toast Hawaii;Käsetoast;Schinkentoast;Croque|gericht|g|260|13|25|11.5|Stück:120
Sandwich|Club Sandwich;Subway;Sub;Sandwich mit Hähnchen|gericht|g|215|11|25|7.5|Stück:230
Panini|Ciabatta belegt|gericht|g|250|11|28|10.5|Stück:220
Wurstsemmel|Extrawurstsemmel;Wurstbrötchen;Salamibrötchen;Schinkensemmel;Schinkenbrötchen|gericht|g|255|10|31|10|Stück:110
Schnitzelsemmel|Schnitzelbrötchen|gericht|g|255|13|28|10|Stück:200
Bosna|Bosner|gericht|g|260|9|24|14|Stück:200
Krautsalat|Coleslaw|gericht|g|80|1.2|7|5|Portion:150
Gurkensalat|Tomatensalat;Tomaten-Gurken-Salat;Paradeisersalat|gericht|g|50|0.8|3|3.8|Portion:150
Gemischter Salat|Beilagensalat;Salat mit Dressing|gericht|g|60|1.2|3.5|4.5|Portion:200
Caesar Salad|Caesar Salat;Hähnchensalat|gericht|g|150|9|6|10|Portion:300
Griechischer Salat|Bauernsalat;Hirtensalat|gericht|g|110|4|4|8.5|Portion:300
Thunfischsalat|Thunfisch-Salat|gericht|g|120|10|4|7|Portion:300
Eiersalat|Eiaufstrich|gericht|g|210|7.5|2|19|Portion:100
Wurstsalat|Schweizer Wurstsalat|gericht|g|220|9|4|18.5|Portion:250
Fleischsalat||gericht|g|300|6|4|29|Portion:50
Couscous-Salat|Taboulé;Bulgursalat|gericht|g|150|3.5|20|6|Portion:200
Reisfleisch|Serbisches Reisfleisch|gericht|g|135|7|16|4.5|Teller:400
Tiroler Gröstl|Gröstl;Bauerngröstl;Gröstel|gericht|g|175|7|13|10.5|Teller:400
Spinatknödel|Kaspressknödel;Käseknödel|gericht|g|210|8|23|9.5|Stück:100
Speckknödel|Tiroler Knödel|gericht|g|230|8|25|11|Stück:120
Backhendlsalat|Backhendl-Salat|gericht|g|150|9|9|8.5|Portion:350
Käferbohnensalat|Bohnensalat;Steirischer Käferbohnensalat|gericht|g|140|7|13|7|Portion:200
Brettljause|Jause;Jausenbrett;Wurstplatte|gericht|g|280|14|15|18.5|Portion:400
Chili sin Carne|Veganes Chili;Vegetarisches Chili|gericht|g|90|4.5|12|2.5|Teller:350
Gemüsecurry|Kichererbsencurry;Veganes Curry;Gemüse-Curry|gericht|g|110|3.5|11|6|Portion:350
Pasta mit Thunfisch|Thunfischnudeln;Thunfischpasta|gericht|g|160|9|21|4|Teller:400
Tortellini à la Panna|Tortellini mit Sahnesoße;Tortellini Panna|gericht|g|210|8|22|10|Teller:350
Pizza Quattro Formaggi|Pizza Vier Käse;Vier-Käse-Pizza|gericht|g|280|13|28|13|Ganze Pizza:350;Stück:60
Pizza vegetarisch|Pizza Verdure;Gemüsepizza|gericht|g|220|9|29|7.5|Ganze Pizza:380;Stück:60
Protein-Pizza|Proteinpizza;High Protein Pizza|gericht|g|190|17|17|6|Ganze Pizza:350
Pulled-Pork-Burger|Pulled Pork Burger|gericht|g|240|12|24|10.5|Stück:280
Smash Burger|Smashburger|gericht|g|270|15|17|16|Stück:220
Veggie-Burger|Vegetarischer Burger;Veganer Burger Restaurant|gericht|g|220|9|25|9.5|Stück:250
Fried Chicken|Hähnchenkeule paniert;KFC;Crispy Chicken|gericht|g|260|19|10|16|Stück:120
Kumpir|Gefüllte Ofenkartoffel|gericht|g|140|4|16|6.5|Stück:500
Çiğ Köfte|Cig Köfte;Cigköfte|gericht|g|190|5|33|4|Stück:30;Dürüm:250
Moussaka|Musaka|gericht|g|150|7|9|9.5|Portion:350
Kung Pao Hähnchen|Kung Pao;Gong Bao|gericht|g|160|12|8|9|Portion:350
Chop Suey|Gemüse Chop Suey|gericht|g|85|5|6|4.5|Portion:350
Zwiebelsuppe|Französische Zwiebelsuppe|gericht|g|60|2|6|3|Teller:300
Englisches Frühstück|Full English;Eggs and Bacon;Bacon and Eggs|gericht|g|200|10|9|14|Teller:450
Müsli mit Milch|Müsli mit Joghurt|gericht|g|120|4.5|17|3.5|Schüssel:300
Cerealien mit Milch|Cornflakes mit Milch;Cornflakes mit Milch|gericht|g|95|3.5|17|1.3|Schüssel:300
Joghurt-Bowl|Joghurt mit Früchten;Quark Bowl;Joghurt mit Obst|gericht|g|90|4.5|12|2.5|Schüssel:300
Whey Protein|Whey;Proteinpulver;Eiweißpulver;Protein Pulver|sport|g|380|75|7|5.5|Messlöffel:30
Proteinshake mit Milch|Shake mit Milch;Eiweißshake Milch|sport|ml|77|9.9|5|1.9|Shaker:330
Proteinshake mit Wasser|Shake mit Wasser;Eiweißshake|sport|ml|35|6.8|0.6|0.5|Shaker:330
Casein|Casein Protein;Kasein|sport|g|350|78|5|1.5|Messlöffel:30
Veganes Protein|Vegan Protein;Erbsenprotein;Pflanzenprotein|sport|g|380|72|6|7|Messlöffel:30
Proteinriegel|Protein Bar;Eiweißriegel|sport|g|360|33|30|12|Riegel:55
Proteinpudding|High Protein Pudding;Protein Pudding|sport|g|75|10|5.5|1.4|Becher:200
Protein-Joghurt|High Protein Joghurt;Proteinjoghurt|sport|g|60|10|4|0.3|Becher:200
Mass Gainer|Weight Gainer;Gainer|sport|g|380|20|65|4|Portion:100
Whey Isolat|Isolate;Clear Whey;Whey Isolate|sport|g|370|88|2|1|Messlöffel:25
Protein-Drink|Proteindrink fertig;Protein Milch;High Protein Drink;Protein Shake fertig|sport|ml|64|10|4.5|0.6|Flasche:500;Flasche klein:250
Proteinquark|High Protein Quark;Protein Quark;Proteinquark Frucht|sport|g|75|10|6|0.4|Becher:200
Proteineis|Protein Eis;High Protein Eis;Halo Top|sport|g|95|7|12|2.5|Becher:120
Proteinmüsli|Protein Müsli;Protein Granola|sport|g|380|30|35|12|Portion:50
Proteinchips|Protein Chips|sport|g|390|40|30|12|Tüte:50
Protein-Cookie|Protein Cookie|sport|g|400|28|35|15|Stück:75
Protein-Pancakes|Protein Pfannkuchen;Protein Pancakes|sport|g|190|17|20|4.5|Stück:60
Proteinporridge|Protein Porridge;Protein Oats|sport|g|130|10|15|3|Schüssel:300
Instant Oats|Instant Hafer;Hafermehl;Oat Flour|sport|g|375|13.5|59|7|EL:10;Messlöffel:30
Reiscreme|Cream of Rice;Reisgrieß|sport|g|365|7|80|1|Portion:50
Erdnussbutterpulver|PB2;Erdnussmehl;Peanut Powder|sport|g|400|47|22|11|EL:12
Kollagen|Collagen;Kollagenpulver|sport|g|360|90|0|0|Messlöffel:10
Kreatin|Creatin;Kreatin Monohydrat|sport|g|0|0|0|0|TL:5
Pre-Workout|Booster;Pre Workout|sport|g|40|0|10|0|Messlöffel:10
Dextrose|Traubenzucker;Dextro Energy|sport|g|370|0|92|0|Stück:6
Maltodextrin|Malto;Kohlenhydratpulver;Cyclic Dextrin|sport|g|380|0|95|0|Messlöffel:30
Energy-Gel|Energiegel;Gel|sport|g|260|0|65|0|Beutel:40
Proteinwasser|Protein Water|sport|ml|20|4.5|0.3|0|Flasche:500
Zero-Sirup|Zero Sirup;Flavour Drops;Sirup zuckerfrei|sport|ml|2|0|0.3|0|Portion:10
`;
