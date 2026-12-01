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
Pflaumen|Zwetschgen;Pflaume|obst|g|47|0.6|10.2|0.2|Stück:35
Grapefruit||obst|g|38|0.6|7.4|0.1|Hälfte:150
Avocado|Avocados|obst|g|160|2|3.6|14.7|Stück:150;Hälfte:75
Datteln (getrocknet)|Datteln;Dattel|obst|g|282|2.5|65|0.4|Stück:8
Rosinen||obst|g|299|3.1|71|0.5|Handvoll:30
Apfelmus|Apfelmark|obst|g|68|0.3|16|0.1|Portion:100
Granatapfelkerne|Granatapfel|obst|g|83|1.7|14.7|1.2|Portion:100
Brokkoli|Broccoli|gemuese|g|34|2.8|4|0.4|Portion:200
Blumenkohl||gemuese|g|25|1.9|3|0.3|Portion:200
Karotten|Karotte;Möhren;Möhre;Mohrrüben|gemuese|g|36|0.9|6.8|0.2|Stück:80
Gurke|Salatgurke;Gurken|gemuese|g|14|0.6|2.2|0.1|Stück:400
Tomate|Tomaten|gemuese|g|18|0.9|2.6|0.2|Stück:100
Cherrytomaten|Kirschtomaten;Cocktailtomaten|gemuese|g|20|0.9|3|0.2|Handvoll:80
Paprika|Paprikaschote;Paprika rot|gemuese|g|31|1|4.2|0.3|Stück:150
Zucchini||gemuese|g|17|1.2|2.1|0.3|Stück:250
Spinat|Blattspinat|gemuese|g|23|2.9|1.4|0.4|Portion:150
Blattsalat|Salat;Kopfsalat;Eisbergsalat;Römersalat|gemuese|g|15|1.2|1.7|0.2|Portion:80
Rucola|Rauke|gemuese|g|25|2.6|2|0.7|Handvoll:30
Champignons|Pilze;Champignon|gemuese|g|22|3.1|0.6|0.3|Portion:150
Zwiebel|Zwiebeln|gemuese|g|40|1.1|7.6|0.1|Stück:80
Knoblauch||gemuese|g|149|6.4|30|0.5|Zehe:4
Mais (Dose)|Mais;Zuckermais|gemuese|g|80|2.9|15|1.2|Portion:100
Erbsen|Erbsen TK;Grüne Erbsen|gemuese|g|79|5.4|10|0.4|Portion:150
Grüne Bohnen|Brechbohnen;Bohnen grün;Prinzessbohnen|gemuese|g|31|1.8|4.3|0.2|Portion:150
Süßkartoffel|Süßkartoffeln|gemuese|g|86|1.6|17|0.1|Stück:250
Aubergine|Auberginen|gemuese|g|24|1|2.9|0.2|Stück:300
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
Vollkornbrot|Vollkorn-Brot;Körnerbrot|brot|g|215|7.3|39|1.2|Scheibe:50
Mischbrot|Graubrot;Brot;Bauernbrot|brot|g|225|6.5|45|1.1|Scheibe:45
Toastbrot|Toast;Weißbrot;Sandwichtoast|brot|g|265|8|48|3.5|Scheibe:25
Vollkorntoast|Vollkorn-Toast|brot|g|250|9|42|4|Scheibe:28
Brötchen|Semmel;Weizenbrötchen;Schrippe;Weckle|brot|g|265|8.5|52|1.5|Stück:55
Vollkornbrötchen|Körnerbrötchen;Mehrkornbrötchen|brot|g|240|9|42|2.5|Stück:65
Laugenbrezel|Brezel;Breze;Brezn|brot|g|265|8|52|2|Stück:85
Laugenbrötchen|Laugenstange;Laugensemmel|brot|g|270|8.5|52|2.5|Stück:70
Croissant|Croissants|brot|g|406|8|43|21|Stück:60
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
Nudeln (roh)|Nudeln;Pasta;Spaghetti;Penne;Fusilli;Makkaroni|beilage|g|355|12.5|71|1.5|Portion:100
Nudeln (gekocht)|Pasta gekocht;Spaghetti gekocht|beilage|g|150|5.2|30|0.6|Portion:250
Vollkornnudeln (roh)|Vollkornnudeln;Vollkornpasta|beilage|g|345|13|63|2.5|Portion:100
Reis (roh)|Reis;Basmatireis;Basmati;Jasminreis;Langkornreis|beilage|g|350|7|78|0.6|Portion:80
Reis (gekocht)|Reis gekocht;Basmati gekocht|beilage|g|130|2.7|28.5|0.3|Portion:200
Vollkornreis (roh)|Naturreis;Brauner Reis;Vollkornreis|beilage|g|350|7.5|74|2.5|Portion:80
Kartoffeln|Kartoffel;Salzkartoffeln;Pellkartoffeln;Kartoffeln gekocht|beilage|g|75|2|15.5|0.1|Stück:80;Portion:250
Pommes frites|Pommes;Fritten;French Fries|beilage|g|290|3.4|36|14.5|Portion:150
Ofenpommes|Backofen-Pommes;Ofen-Pommes|beilage|g|200|3|28|8|Portion:150
Kartoffelpüree|Püree;Kartoffelbrei|beilage|g|90|2|12.5|3.5|Portion:200
Bratkartoffeln||beilage|g|140|2.4|17|6.5|Portion:200
Couscous||beilage|g|360|12.5|72|1.5|Portion:70
Bulgur||beilage|g|340|12|69|1.4|Portion:70
Quinoa||beilage|g|360|14|58|6|Portion:70
Gnocchi||beilage|g|150|3.5|32|0.5|Portion:200
Spätzle|Eierspätzle|beilage|g|155|5.5|28|2.3|Portion:200
Reisnudeln (roh)|Reisnudeln;Glasnudeln|beilage|g|360|6|82|0.6|Portion:70
Tortellini|Tortellini frisch|beilage|g|300|12|45|7.5|Portion:125
Hähnchenbrust|Hühnerbrust;Hähnchenbrustfilet;Chicken;Hähnchen;Hühnchen|fleisch|g|105|23.5|0|1.2|Stück:180
Hähnchenbrust (gebraten)|Hähnchen gebraten;Hühnerbrust gebraten|fleisch|g|160|31|0|3.5|Stück:130
Hähnchenschenkel|Hähnchenkeule;Hühnerschenkel|fleisch|g|190|18|0|13|Stück:150
Putenbrust|Truthahn;Pute;Putenbrustfilet;Putenschnitzel|fleisch|g|105|24|0|1|Stück:150
Rinderhack|Hackfleisch Rind;Rinderhackfleisch;Rindergehacktes|fleisch|g|215|19|0|15.5|Portion:125
Hackfleisch gemischt|Hack gemischt;Gemischtes Hack;Hackfleisch;Halb und halb|fleisch|g|260|18|0|21|Portion:125
Rindersteak|Steak;Rumpsteak;Hüftsteak;Rinderfilet|fleisch|g|130|22|0|4.5|Stück:200
Schweinefilet|Schweinelende;Schweinemedaillons|fleisch|g|105|21.5|0|2|Portion:150
Schweineschnitzel|Schnitzel roh;Schweinefleisch|fleisch|g|106|22|0|2|Stück:150
Gyros|Gyrosfleisch|fleisch|g|220|19|2|15|Portion:200
Kochschinken|Schinken;Schinken gekocht;Hinterschinken|fleisch|g|115|19|1|4|Scheibe:20
Putenaufschnitt|Putenbrust Aufschnitt;Hähnchenbrust Aufschnitt;Geflügelaufschnitt|fleisch|g|105|21|1|1.8|Scheibe:20
Salami|Salamischeiben|fleisch|g|370|22|1|31|Scheibe:8
Rohschinken|Serranoschinken;Parmaschinken;Schwarzwälder Schinken|fleisch|g|250|26|0|16|Scheibe:15
Bacon|Speck;Frühstücksspeck|fleisch|g|400|13|1|38.5|Scheibe:10
Wiener Würstchen|Wiener;Würstchen;Frankfurter;Wienerle|fleisch|g|280|13|1|25|Stück:50
Bratwurst|Rostbratwurst;Grillwurst|fleisch|g|295|14|1|26|Stück:100
Leberkäse|Fleischkäse;Leberkäs|fleisch|g|300|12|1|28|Scheibe:100
Frikadelle|Bulette;Fleischpflanzerl;Fleischküchle|fleisch|g|240|15|8|16.5|Stück:90
Fleischwurst|Lyoner;Mortadella|fleisch|g|280|12|1|25.5|Scheibe:15
Beef Jerky|Trockenfleisch|fleisch|g|290|45|8|7|Portion:25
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
Ei|Eier;Hühnerei;Ei gekocht;Frühstücksei|milch|g|140|12.5|0.7|9.5|Stück:60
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
Magerquark|Quark;Quark mager;Speisequark mager|milch|g|67|12|4|0.3|Becher:250;Portion:125
Quark 20 %|Speisequark 20 %;Sahnequark|milch|g|109|12|3.5|5|Becher:250
Hüttenkäse|Körniger Frischkäse;Cottage Cheese|milch|g|100|12.5|2.6|4.3|Becher:200
Fruchtjoghurt|Joghurt mit Frucht;Erdbeerjoghurt|milch|g|95|3.5|14|2.7|Becher:150
Sahne|Schlagsahne;Sahne 30 %|milch|g|292|2.4|3.2|30|EL:15;Schuss:20
Saure Sahne|Sauerrahm|milch|g|117|2.8|3.5|10|EL:15
Schmand||milch|g|240|2.5|3.2|24|EL:15
Crème fraîche|Creme fraiche|milch|g|292|2.4|2.6|30|EL:15
Kefir||milch|ml|61|3.3|4|3.5|Glas:250
Buttermilch||milch|ml|37|3.4|4|0.5|Glas:250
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
Mandeln||nuss|g|590|21|5.7|52|Handvoll:30
Walnüsse|Walnuss|nuss|g|660|15|7|62|Handvoll:30
Haselnüsse|Haselnuss|nuss|g|650|15|7|61|Handvoll:30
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
Linsen (gekocht)|Linsen gekocht|nuss|g|116|9|16|0.4|Portion:200
Kidneybohnen|Rote Bohnen;Kidneybohnen Dose|nuss|g|88|6.5|11|0.5|Portion:120
Weiße Bohnen|Weiße Bohnen Dose;Cannellini|nuss|g|95|7|13|0.5|Portion:120
Tofu|Tofu natur|nuss|g|125|13|1.5|7.5|Portion:100
Räuchertofu|Tofu geräuchert|nuss|g|165|17|1.5|10|Portion:100
Hummus|Humus|nuss|g|260|7|11|20|EL:20
Olivenöl|Öl;Olivenöl extra vergine|fett|g|899|0|0|100|EL:10;TL:4
Rapsöl|Sonnenblumenöl;Pflanzenöl|fett|g|899|0|0|100|EL:10;TL:4
Kokosöl||fett|g|899|0|0|100|EL:10;TL:4
Butter||fett|g|741|0.7|0.6|82|TL:5;Portion:10
Margarine||fett|g|720|0.2|0.5|80|TL:5;Portion:10
Halbfettmargarine|Halbfettbutter;Lätta|fett|g|360|0.5|1|39|TL:5;Portion:10
Mayonnaise|Mayo|fett|g|680|1.1|2|75|EL:15
Ketchup|Tomatenketchup|sauce|g|100|1.2|23|0.1|EL:15
BBQ-Sauce|Barbecue-Soße;Grillsoße|sauce|g|160|1|37|0.3|EL:15
Senf|Mittelscharfer Senf;Dijon-Senf|sauce|g|90|6|5.5|4.5|TL:5
Pesto|Pesto Genovese;Pesto rosso|sauce|g|490|5|5|50|EL:15
Tomatensoße|Tomatensauce;Pastasoße;Nudelsoße|sauce|g|55|1.6|8|1.5|Portion:125
Passata|Passierte Tomaten;Tomaten passiert|sauce|g|33|1.4|5.5|0.2|Portion:125
Sojasoße|Sojasauce|sauce|ml|55|8|5|0.1|EL:15
Balsamico|Balsamicoessig;Aceto Balsamico|sauce|ml|110|0.5|25|0|EL:15
Salatdressing|Dressing;Joghurtdressing;French Dressing|sauce|g|200|1|8|18|EL:15
Knoblauchsoße|Knoblauchsauce;Aioli;Dönersoße|sauce|g|350|1.5|6|35|EL:15
Sweet-Chili-Soße|Sweet Chili Sauce;Chilisoße süß|sauce|g|200|0.5|48|0.4|EL:15
Hollandaise|Sauce Hollandaise|sauce|g|460|1.5|5|48|Portion:50
Bratensoße|Soße;Sauce;Dunkle Soße|sauce|g|45|1|5|2|Portion:60
Nuss-Nougat-Creme|Nutella;Schokocreme;Schokoaufstrich|suess|g|539|6.3|57.5|30.9|TL:8;EL:15
Honig||suess|g|306|0.4|75|0|TL:8;EL:20
Marmelade|Konfitüre;Gelee;Fruchtaufstrich|suess|g|250|0.4|60|0.1|TL:10;EL:20
Ahornsirup|Agavendicksaft|suess|g|268|0|67|0.1|EL:20
Zucker|Haushaltszucker|suess|g|400|0|100|0|TL:5;EL:12
Vollmilchschokolade|Schokolade;Milchschokolade|suess|g|535|7|57|30|Rippe:12;Tafel:100
Zartbitterschokolade|Zartbitter;Dunkle Schokolade;Schokolade 70 %|suess|g|575|9|33|43|Rippe:12;Tafel:100
Gummibärchen|Gummibären;Fruchtgummi;Goldbären|suess|g|343|6.9|77|0.5|Handvoll:25;Tüte:200
Butterkekse|Kekse;Butterkeks|suess|g|440|7.5|72|12.5|Stück:8
Chips|Kartoffelchips|suess|g|535|6|50|34|Handvoll:25;Tüte:175
Salzstangen|Salzbrezeln;Salzstangerl|suess|g|375|10|76|3.5|Handvoll:25
Popcorn||suess|g|460|8|55|22.5|Portion:30
Eis|Speiseeis;Eiscreme;Vanilleeis|suess|g|207|3.5|24|11|Kugel:60
Rührkuchen|Kuchen;Marmorkuchen|suess|g|400|6|50|19.5|Stück:70
Käsekuchen|Käsesahnetorte|suess|g|260|7|26|14|Stück:120
Muffin|Schokomuffin;Muffins|suess|g|410|5.5|50|21|Stück:90
Donut|Donuts|suess|g|410|5.5|47|22|Stück:65
Berliner|Krapfen;Kreppel|suess|g|350|6|47|15|Stück:70
Müsliriegel|Müsli-Riegel;Cerealienriegel|suess|g|420|6|65|14|Riegel:25
Schokoriegel|Snickers;Mars;Twix|suess|g|480|7.5|60|23|Riegel:50
Pudding|Schokopudding;Vanillepudding|suess|g|110|3.2|17.5|3|Becher:125
Milchreis||suess|g|115|3.3|19|2.8|Becher:200
Wasser|Mineralwasser;Sprudel;Leitungswasser|getraenk|ml|0|0|0|0|Glas:250;Flasche:500
Kaffee|Kaffee schwarz;Espresso;Filterkaffee|getraenk|ml|2|0.1|0.3|0|Tasse:200
Cappuccino||getraenk|ml|40|2.2|3.3|2|Tasse:200
Latte Macchiato|Milchkaffee;Latte;Caffè Latte|getraenk|ml|45|2.6|3.7|2.1|Glas:300
Tee|Tee ungesüßt;Grüner Tee;Früchtetee|getraenk|ml|1|0|0.2|0|Tasse:250
Cola|Coca-Cola;Coke|getraenk|ml|42|0|10.6|0|Glas:250;Dose:330;Flasche:500
Cola Zero|Coke Zero;Cola light;Pepsi Max|getraenk|ml|0|0|0|0|Glas:250;Dose:330;Flasche:500
Limonade|Fanta;Sprite;Limo|getraenk|ml|40|0|10|0|Glas:250;Flasche:500
Apfelsaft||getraenk|ml|46|0.1|11|0.1|Glas:250
Orangensaft|O-Saft|getraenk|ml|43|0.7|9|0.1|Glas:250
Apfelschorle|Schorle;Saftschorle|getraenk|ml|24|0|5.5|0|Glas:250;Flasche:500
Eistee|Ice Tea|getraenk|ml|28|0|6.8|0|Glas:250;Flasche:500
Kakao|Schokomilch;Kakaogetränk;Kakao mit Milch|getraenk|ml|74|3.3|10.5|1.9|Glas:250
Smoothie|Frucht-Smoothie|getraenk|ml|55|0.6|12|0.2|Flasche:250
Energydrink|Red Bull;Monster;Energy Drink|getraenk|ml|46|0|11|0|Dose:250;Dose groß:500
Energydrink zuckerfrei|Red Bull Sugarfree;Monster Ultra;Energy zero|getraenk|ml|3|0|0|0|Dose:250;Dose groß:500
Bier|Pils;Helles;Weizenbier|getraenk|ml|42|0.5|3|0|Glas:300;Flasche:500
Alkoholfreies Bier|Bier alkoholfrei;Alkoholfrei|getraenk|ml|25|0.4|5.5|0|Flasche:500
Radler|Alster|getraenk|ml|45|0.3|7.5|0|Flasche:500
Rotwein|Wein;Wein rot|getraenk|ml|80|0.1|2.6|0|Glas:200
Weißwein|Wein weiß|getraenk|ml|75|0.1|2.6|0|Glas:200
Sekt|Prosecco|getraenk|ml|80|0.1|4|0|Glas:100
Döner|Döner Kebab;Dönerkebab;Döner im Brot|gericht|g|215|11|20|10|Stück:400
Dürüm|Dürüm Döner;Yufka|gericht|g|220|11|21|10|Stück:400
Pizza Margherita|Pizza|gericht|g|250|10|32|9|Ganze Pizza:350;Stück:60
Pizza Salami||gericht|g|270|11|30|12|Ganze Pizza:350;Stück:60
Burger|Hamburger;Burger Restaurant|gericht|g|250|13|22|12|Stück:280
Cheeseburger||gericht|g|255|13|26|11|Stück:120
Chicken Nuggets|Nuggets;Hähnchen-Nuggets|gericht|g|270|15|17|16|Stück:17
Chicken Wings|Hähnchenflügel;Wings|gericht|g|250|20|3|18|Stück:35
Currywurst|Currywurst mit Soße|gericht|g|200|8|10|14|Portion:200
Schnitzel (paniert)|Wiener Schnitzel;Schnitzel;Schnitzel Wiener Art;Paniertes Schnitzel|gericht|g|230|17|12|13|Stück:180
Spaghetti Bolognese|Bolognese;Nudeln Bolognese|gericht|g|140|7|17|4.5|Teller:400
Lasagne||gericht|g|150|8|12|7.5|Portion:350
Chili con Carne|Chili|gericht|g|110|8|8|4.5|Teller:350
Gulasch|Rindergulasch|gericht|g|115|14|3|5|Portion:250
Hähnchen-Curry|Curry;Chicken Curry|gericht|g|130|10|6|7|Portion:350
Sushi|Maki;Sushi Maki|gericht|g|150|5|28|2|Stück:25
Pfannkuchen|Pancakes;Eierkuchen;Crêpes|gericht|g|200|7|25|8|Stück:60
Kartoffelsalat||gericht|g|150|2|13|10|Portion:200
Nudelsalat||gericht|g|200|4.5|20|11.5|Portion:200
Falafel||gericht|g|330|13|31|17|Stück:20
Frühlingsrolle|Frühlingsrollen|gericht|g|220|5|25|11|Stück:60
Gebratene Nudeln|Bami Goreng;Mie Goreng|gericht|g|170|5.5|23|6|Portion:350
Gebratener Reis|Nasi Goreng|gericht|g|165|5|24|5.5|Portion:350
Kartoffelpuffer|Reibekuchen;Rösti;Reiberdatschi|gericht|g|200|3|20|12|Stück:70
Gemüsesuppe|Suppe;Tomatensuppe|gericht|g|35|1.2|5|1|Teller:300
Erbseneintopf|Eintopf;Linseneintopf|gericht|g|90|5.5|9|3|Teller:350
Poke Bowl|Bowl;Buddha Bowl|gericht|g|140|8|17|4.5|Schüssel:450
Chicken Wrap|Wrap Hähnchen|gericht|g|210|11|22|8.5|Stück:250
Käsebrötchen|Belegtes Brötchen|gericht|g|260|11|30|10.5|Stück:110
Leberkässemmel|Leberkäsbrötchen;Fleischkäsebrötchen|gericht|g|270|10|26|14|Stück:160
Käsespätzle||gericht|g|240|10|22|12.5|Portion:350
Flammkuchen||gericht|g|245|7|26|12.5|Ganzer:300
Hot Dog|Hotdog|gericht|g|260|9|25|14|Stück:130
Baked Beans|Bohnen in Tomatensoße|gericht|g|85|5|13|0.3|Portion:200
Porridge|Haferbrei;Porridge mit Milch|gericht|g|100|4|14|3|Schüssel:300
Whey Protein|Whey;Proteinpulver;Eiweißpulver;Protein Pulver|sport|g|380|75|7|5.5|Messlöffel:30
Proteinshake mit Milch|Shake mit Milch;Eiweißshake Milch|sport|ml|77|9.9|5|1.9|Shaker:330
Proteinshake mit Wasser|Shake mit Wasser;Eiweißshake|sport|ml|35|6.8|0.6|0.5|Shaker:330
Casein|Casein Protein;Kasein|sport|g|350|78|5|1.5|Messlöffel:30
Veganes Protein|Vegan Protein;Erbsenprotein;Pflanzenprotein|sport|g|380|72|6|7|Messlöffel:30
Proteinriegel|Protein Bar;Eiweißriegel|sport|g|360|33|30|12|Riegel:55
Proteinpudding|High Protein Pudding;Protein Pudding|sport|g|75|10|5.5|1.4|Becher:200
Protein-Joghurt|High Protein Joghurt;Proteinjoghurt|sport|g|60|10|4|0.3|Becher:200
Mass Gainer|Weight Gainer;Gainer|sport|g|380|20|65|4|Portion:100
`;
