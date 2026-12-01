/* GYVORA – Übungsbibliothek (eigene Zusammenstellung)
   Zeile: Name | Aliase (;) | Gerät | Animation | Hauptmuskeln (,) | Hilfsmuskeln (,)
   Geräte: lh Langhantel, kh Kurzhantel, sz SZ-Stange, kz Kabelzug, ma Maschine, sm Multipresse, kg Körpergewicht, ke Kettlebell, so Sonstiges
   Muskeln: siehe body.js (br sv ss sh bi tr ua ba sb na la ro ru po qu bb ad ab wa) */
'use strict';
window.GV_EX_RAW = `
Bankdrücken|Bench Press;Flachbankdrücken;Langhantel-Bankdrücken;Bankdrücken Langhantel|lh|bench|br|sv,tr
Kurzhantel-Bankdrücken|Dumbbell Bench Press;Bankdrücken Kurzhantel;KH Bankdrücken|kh|bench|br|sv,tr
Schrägbankdrücken|Incline Bench Press;Langhantel-Schrägbankdrücken;Schrägbankdrücken Langhantel|lh|incline|br|sv,tr
Kurzhantel-Schrägbankdrücken|Incline Dumbbell Press;Schrägbankdrücken Kurzhantel;KH Schrägbank|kh|incline|br|sv,tr
Negativbankdrücken|Decline Bench Press;Langhantel-Negativbankdrücken|lh|bench|br|tr,sv
Kurzhantel-Negativbankdrücken|Decline Dumbbell Press|kh|bench|br|tr,sv
Multipresse-Bankdrücken|Smith Machine Bench Press;Smith-Bankdrücken;Bankdrücken Multipresse|sm|bench|br|sv,tr
Multipresse-Schrägbankdrücken|Smith Machine Incline Press;Smith-Schrägbankdrücken;Schrägbank Multipresse|sm|incline|br|sv,tr
Enges Bankdrücken|Close Grip Bench Press;Bankdrücken eng;Enges Bankdrücken Langhantel|lh|bench|tr|br,sv
Bodendrücken|Floor Press;Langhantel-Bodendrücken|lh|bench|br|tr,sv
Kurzhantel-Bodendrücken|Dumbbell Floor Press|kh|bench|br|tr
Brustpresse|Chest Press;Brustpresse Maschine;Machine Chest Press;Brustpresse sitzend|ma|bench|br|sv,tr
Schräge Brustpresse|Incline Chest Press Machine;Brustpresse schräg;Incline Machine Press|ma|incline|br|sv,tr
Negative Brustpresse|Negative Brustpresse weit;Negativ-Brustpresse;Brustpresse negativ;Decline Chest Press;Decline Chest Press Machine|ma|bench|br|tr,sv
Plate-Loaded-Brustpresse|Hammer Strength Chest Press;Plate Loaded Chest Press;Hammer Brustpresse|ma|bench|br|sv,tr
Plate-Loaded-Schrägbankpresse|Hammer Strength Incline Press;Plate Loaded Incline Press|ma|incline|br|sv,tr
Kabel-Brustpresse|Cable Chest Press;Standing Cable Press|kz|fly|br|sv,tr
Butterfly|Pec Deck;Butterfly Maschine;Pec Fly;Fly Maschine;Machine Fly|ma|fly|br|sv
Kurzhantel-Flys|Dumbbell Fly;Fliegende;Kurzhantel Fliegende;Flys|kh|fly|br|sv
Schrägbank-Flys|Incline Dumbbell Fly;Fliegende schräg;Schrägbank Fliegende|kh|fly|br|sv
Kabelzug-Flys|Cable Fly;Cable Crossover;Kabelziehen;Crossover;Kabel-Flys|kz|fly|br|sv
Kabelzug-Flys von unten|Low to High Cable Fly;Cable Fly unten;Low Cable Fly|kz|fly|br|sv
Kabelzug-Flys von oben|High to Low Cable Fly;Cable Fly oben|kz|fly|br|sv
Einarmige Kabel-Flys|Single Arm Cable Fly|kz|fly|br|sv
Dips|Brust-Dips;Chest Dips;Barrenstütz;Dips Brust|kg|dip|br|tr,sv
Dips mit Zusatzgewicht|Weighted Dips|kg|dip|br|tr,sv
Unterstützte Dips|Assisted Dips;Dip-Maschine unterstützt|ma|dip|br|tr,sv
Liegestütze|Push-ups;Push Up;Liegestütz;Pushups|kg|pushup|br|tr,sv,ba
Enge Liegestütze|Diamond Push-ups;Diamant-Liegestütze;Close Grip Push-up|kg|pushup|tr|br,sv
Erhöhte Liegestütze|Decline Push-ups;Liegestütze Füße erhöht|kg|pushup|br|sv,tr
Schräge Liegestütze|Incline Push-ups;Liegestütze erhöht|kg|pushup|br|tr,sv
Liegestütze mit Gewicht|Weighted Push-ups|kg|pushup|br|tr,sv
Kurzhantel-Pullover|Dumbbell Pullover;Überzüge;Pullover|kh|pullover|br|la,tr
Landmine-Brustpresse|Landmine Press;Landmine Chest Press|lh|incline|br|sv,tr
Svend Press|Scheibendrücken;Plate Press|so|frontraise|br|sv
Kreuzheben|Deadlift;Kreuzheben Langhantel;Conventional Deadlift|lh|hinge|ru|po,bb,qu,na,ua
Sumo-Kreuzheben|Sumo Deadlift|lh|hinge|po|qu,ad,ru,bb
Kurzhantel-Kreuzheben|Dumbbell Deadlift|kh|hinge|ru|po,bb,qu
Trap-Bar-Kreuzheben|Trap Bar Deadlift;Hex Bar Deadlift;Hexbar Kreuzheben|lh|hinge|qu|po,ru,bb,na
Defizit-Kreuzheben|Deficit Deadlift|lh|hinge|ru|po,bb
Rack Pulls|Rack Pull;Teilkreuzheben;Kreuzheben aus dem Rack|lh|hinge|ru|na,po,ro
Kreuzheben mit Pause|Paused Deadlift|lh|hinge|ru|po,bb
Multipresse-Kreuzheben|Smith Machine Deadlift|sm|hinge|ru|po,bb
Klimmzüge|Pull-ups;Pull Up;Klimmzug;Pullups|kg|pullup|la|bi,ro,sh
Klimmzüge mit Zusatzgewicht|Weighted Pull-ups;Gewichtete Klimmzüge|kg|pullup|la|bi,ro
Klimmzüge Untergriff|Chin-ups;Chin Up;Chinups|kg|pullup|la|bi,ro
Klimmzüge neutral|Neutral Grip Pull-ups;Enge Klimmzüge;Parallelgriff Klimmzüge|kg|pullup|la|bi,ro
Breite Klimmzüge|Wide Grip Pull-ups|kg|pullup|la|ro,sh
Unterstützte Klimmzüge|Assisted Pull-ups;Klimmzugmaschine;Assisted Pull Up Machine;Gravitron|ma|pullup|la|bi,ro
Negative Klimmzüge|Negative Pull-ups;Exzentrische Klimmzüge|kg|pullup|la|bi
Latzug|Lat Pulldown;Latziehen;Lat Pull Down;Latzug breit|kz|pulldown|la|bi,ro,sh
Enger Latzug|Close Grip Lat Pulldown;Latzug eng;Latzug neutral;Latzug V-Griff|kz|pulldown|la|bi,ro
Latzug weit mit Neutralgriff|Latzug weit Neutralgriff;Latzug breit Neutralgriff;Breiter Latzug Neutralgriff;Latzug Parallelgriff breit;Wide Neutral Grip Lat Pulldown|kz|pulldown|la|ro,bi,ua
Latzug Untergriff|Reverse Grip Lat Pulldown;Underhand Pulldown|kz|pulldown|la|bi
Einarmiger Latzug|Single Arm Lat Pulldown|kz|pulldown|la|bi
Latzug Maschine|Machine Lat Pulldown;Plate Loaded Pulldown;Latzugmaschine|ma|pulldown|la|bi,ro
Latzug zum Nacken|Behind the Neck Pulldown;Nackenziehen|kz|pulldown|la|ro,sh
Überzüge am Kabel|Straight Arm Pulldown;Lat Pushdown;Pullover am Kabel;Kabel-Überzüge|kz|sapd|la|sh,tr
Rudern vorgebeugt|Barbell Row;Bent Over Row;Langhantelrudern;Langhantel-Rudern|lh|row|ro|la,sh,bi,ru
Rudern Untergriff|Underhand Barbell Row;Yates Row;Langhantelrudern Untergriff|lh|row|la|ro,bi
Pendlay Rudern|Pendlay Row|lh|row|ro|la,sh,ru
Kurzhantelrudern|Dumbbell Row;Einarmiges Rudern;One Arm Dumbbell Row;Einarmiges Kurzhantelrudern|kh|row|la|ro,sh,bi
Kurzhantelrudern beidarmig|Bent Over Dumbbell Row;Beidarmiges Kurzhantelrudern|kh|row|ro|la,sh,bi
Brustgestütztes Rudern|Chest Supported Row;Incline Dumbbell Row;Schrägbankrudern;Rudern auf der Schrägbank|kh|row|ro|la,sh,bi
Rudern mit Brustauflage weit|Breites Rudern mit Brustauflage;Rudern mit Brustauflage breit;Brustgestütztes Rudern breit;Wide Grip Chest Supported Row|ma|cablerow|ro,sh|la,bi
Rudern mit Brustauflage eng|Enges Rudern mit Brustauflage;Brustgestütztes Rudern eng;Close Grip Chest Supported Row|ma|cablerow|la,ro|bi,sh
T-Bar-Rudern|T-Bar Row;T Bar Rudern;Landmine Row|lh|row|ro|la,sh,bi
T-Bar-Rudern Maschine|Chest Supported T-Bar Row;T-Bar Maschine|ma|row|ro|la,sh
Kabelrudern|Seated Cable Row;Rudern am Kabel;Low Row;Ruderzug|kz|cablerow|ro|la,bi,sh
Kabelrudern breit|Wide Grip Cable Row;Breites Kabelrudern|kz|cablerow|ro|sh,la
Einarmiges Kabelrudern|Single Arm Cable Row|kz|cablerow|la|ro,bi
Rudern eng|Enges Rudern;Enges Kabelrudern;Kabelrudern eng;Rudern V-Griff;Close Grip Cable Row;Close Grip Row|kz|cablerow|la,ro|bi,sh
Rudermaschine|Seated Row Machine;Machine Row;Rudern Maschine;Rudern sitzend Maschine|ma|cablerow|ro|la,bi,sh
Plate-Loaded-Rudern|Hammer Strength Row;Plate Loaded Row;Hammer Rudern|ma|cablerow|ro|la,bi
Multipresse-Rudern|Smith Machine Row;Smith-Rudern|sm|row|ro|la,bi
Seal Row|Seal Rudern;Bankrudern liegend|lh|row|ro|la,sh
Meadows Rudern|Meadows Row|lh|row|la|ro
Inverted Rows|Inverted Row;Australian Pull-ups;Körpergewicht-Rudern;Ringrudern|kg|row|ro|la,bi
Hyperextensions|Back Extension;Rückenstrecker;Rückenstrecken;Hyperextension|kg|hyper|ru|po,bb
Hyperextensions mit Gewicht|Weighted Back Extension;Rückenstrecken mit Gewicht|kg|hyper|ru|po,bb
Rückenstrecker Maschine|Back Extension Machine;Lower Back Machine;Rückenmaschine|ma|hyper|ru|po
Reverse Hyperextensions|Reverse Hyper|ma|hyper|po|ru,bb
Good Mornings|Good Morning;Langhantel Good Morning|lh|hinge|bb|ru,po
Superman|Rückenheben in Bauchlage|kg|hyper|ru|po
Shrugs|Langhantel-Shrugs;Barbell Shrug;Schulterheben;Langhantel Schulterheben|lh|shrug|na|ua
Kurzhantel-Shrugs|Dumbbell Shrug;Schulterheben Kurzhantel|kh|shrug|na|ua
Multipresse-Shrugs|Smith Machine Shrug;Smith-Shrugs|sm|shrug|na
Kabel-Shrugs|Cable Shrug|kz|shrug|na
Shrug-Maschine|Shrug Machine|ma|shrug|na
Farmers Walk|Farmer's Walk;Farmer Carry;Bauernlauf;Farmer Walk|kh|carry|ua|na,ba,qu
Schulterdrücken|Overhead Press;Military Press;OHP;Langhantel-Schulterdrücken;Schulterdrücken Langhantel;Schulterdrücken stehend|lh|ohp|sv|ss,tr,na
Kurzhantel-Schulterdrücken|Dumbbell Shoulder Press;Schulterdrücken Kurzhantel;KH Schulterdrücken|kh|ohp|sv|ss,tr
Schulterdrücken sitzend|Seated Overhead Press;Seated Barbell Press;Langhantel-Schulterdrücken sitzend|lh|ohp|sv|ss,tr
Schulterpresse|Shoulder Press Machine;Schulterdrücken Maschine;Machine Shoulder Press|ma|ohp|sv|ss,tr
Schulterpresse eng|Enge Schulterpresse;Schulterdrücken eng;Schulterpresse Maschine eng;Close Grip Shoulder Press|ma|ohp|sv|tr,ss
Multipresse-Schulterdrücken|Smith Machine Shoulder Press;Smith-Schulterdrücken;Schulterdrücken Multipresse|sm|ohp|sv|ss,tr
Arnold Press|Arnold-Drücken;Arnold Presse|kh|ohp|sv|ss,tr
Push Press|Stoßdrücken|lh|ohp|sv|tr,qu,ss
Nackendrücken|Behind the Neck Press;Schulterdrücken hinter dem Nacken|lh|ohp|ss|sv,tr
Einarmiges Schulterdrücken|Single Arm Dumbbell Press|kh|ohp|sv|ss,tr,sb
Landmine-Schulterdrücken|Landmine Shoulder Press|lh|ohp|sv|br,tr
Handstand-Liegestütze|Handstand Push-ups;HSPU|kg|ohp|sv|tr,ss
Pike-Liegestütze|Pike Push-ups|kg|pushup|sv|tr
Seitheben|Lateral Raise;Seitheben Kurzhantel;Dumbbell Lateral Raise;Seitliches Heben|kh|latraise|ss|na
Seitheben am Kabel|Cable Lateral Raise;Kabel-Seitheben;Einarmiges Seitheben am Kabel|kz|latraise|ss|na
Seitheben Maschine|Lateral Raise Machine;Seitheben an der Maschine|ma|latraise|ss
Seitheben sitzend|Seated Lateral Raise|kh|latraise|ss
Seitheben schräg liegend|Lean Away Lateral Raise;Seitheben angelehnt|kh|latraise|ss
Frontheben|Front Raise;Frontheben Kurzhantel;Dumbbell Front Raise|kh|frontraise|sv|ss
Frontheben Langhantel|Barbell Front Raise|lh|frontraise|sv|ss
Frontheben Scheibe|Plate Front Raise;Frontheben mit Hantelscheibe|so|frontraise|sv|ss
Frontheben am Kabel|Cable Front Raise|kz|frontraise|sv
Reverse Flys|Reverse Fly;Reverse Dumbbell Fly;Vorgebeugtes Seitheben;Rear Delt Fly;Reverse Flys Kurzhantel|kh|revfly|sh|ro
Reverse Butterfly|Reverse Pec Deck;Rear Delt Machine;Butterfly reverse;Reverse Fly Maschine|ma|revfly|sh|ro
Reverse Flys am Kabel|Cable Rear Delt Fly;Kabel Reverse Fly;Cable Reverse Fly|kz|revfly|sh|ro
Face Pulls|Face Pull;Facepull;Facepulls|kz|facepull|sh|ro,na
Aufrechtes Rudern|Upright Row;Langhantel-Aufrechtes Rudern;Aufrechtes Rudern Langhantel|lh|upright|ss|na,sv
Aufrechtes Rudern am Kabel|Cable Upright Row|kz|upright|ss|na
Kurzhantel-Aufrechtes Rudern|Dumbbell Upright Row|kh|upright|ss|na
Y-Raises|Y Raise;Y-Heben|kh|frontraise|ss|na,sh
Bizepscurls|Bicep Curl;Biceps Curl;Kurzhantel-Curls;Dumbbell Curl;Kurzhantelcurls;Bizeps Curls|kh|curl|bi|ua
Langhantel-Curls|Barbell Curl;Langhantelcurls;Bizepscurls Langhantel|lh|curl|bi|ua
SZ-Curls|EZ Bar Curl;SZ Curls;SZ-Stangen-Curls;SZ Bizepscurls|sz|curl|bi|ua
Hammercurls|Hammer Curl;Hammer Curls|kh|curl|bi|ua
Konzentrationscurls|Concentration Curl;Konzentrations-Curls|kh|curl|bi
Scottcurls|Preacher Curl;Scott Curls;SZ Scottcurls;Scott-Curls|sz|curl|bi
Scottcurls Maschine|Preacher Curl Machine;Bizepsmaschine;Bicep Curl Machine;Bizeps Maschine|ma|curl|bi
Kurzhantel-Scottcurls|Dumbbell Preacher Curl;Einarmige Scottcurls|kh|curl|bi
Preacher Curls am Kabelturm|Preacher Curls am Kabel;Kabel-Preacher-Curls;Kabel-Scottcurls;Scottcurls am Kabel;Cable Preacher Curl|kz|curl|bi|ua
Schrägbankcurls|Incline Dumbbell Curl;Incline Curl;Curls auf der Schrägbank|kh|curl|bi
Kabelcurls|Cable Curl;Bizepscurls am Kabel;Kabel-Curls|kz|curl|bi|ua
Einarmige Kabelcurls|Single Arm Cable Curl;Kabelcurls einarmig|kz|curl|bi
Bayesian Curls|Bayesian Curl;Kabelcurls hinter dem Körper|kz|curl|bi
Hammercurls am Kabel|Rope Hammer Curl;Seilcurls;Cable Hammer Curl|kz|curl|bi|ua
Spider Curls|Spider Curl|kh|curl|bi
Reverse Curls|Reverse Curl;Curls Obergriff;Reverse Barbell Curl;Reverse SZ Curls|sz|curl|ua|bi
Zottman Curls|Zottman Curl|kh|curl|bi|ua
Drag Curls|Drag Curl|lh|curl|bi
21er Curls|21s;21er|sz|curl|bi
Kurzhantel-Curls abwechselnd|Alternating Dumbbell Curl;Abwechselnde Bizepscurls|kh|curl|bi|ua
Handgelenk-Curls|Wrist Curl;Unterarmcurls;Unterarm Curls|lh|curl|ua
Reverse Handgelenk-Curls|Reverse Wrist Curl;Unterarm Reverse Curls|lh|curl|ua
Trizepsdrücken|Triceps Pushdown;Trizepsdrücken am Kabel;Pushdown;Trizeps Pushdown;Trizepsdrücken Stange|kz|pushdown|tr
Trizepsdrücken Seil|Rope Pushdown;Rope Triceps Pushdown;Trizeps Seil;Trizepsdrücken mit Seil|kz|pushdown|tr
Trizepsdrücken Untergriff|Reverse Grip Pushdown;Untergriff Pushdown|kz|pushdown|tr
Einarmiges Trizepsdrücken|Single Arm Pushdown;Einarmiger Pushdown|kz|pushdown|tr
French Press|Skull Crusher;Skullcrusher;Stirndrücken;SZ French Press;Skull Crushers|sz|skull|tr
Kurzhantel-French-Press|Dumbbell Skull Crusher;French Press Kurzhantel|kh|skull|tr
Überkopf-Trizeps|Overhead Triceps Extension;Trizepsstrecken über Kopf;Überkopf Trizepsdrücken;Trizeps über Kopf|kh|overhead|tr
Überkopf-Trizeps am Kabel|Cable Overhead Triceps Extension;Overhead Cable Extension;Trizeps über Kopf Kabel|kz|overhead|tr
Überkopf-Trizeps SZ|EZ Bar Overhead Extension|sz|overhead|tr
Trizeps-Kickbacks|Triceps Kickback;Kickbacks Trizeps;Kurzhantel Kickbacks|kh|trikick|tr
Trizeps-Kickbacks am Kabel|Cable Triceps Kickback|kz|trikick|tr
Trizeps-Dips|Triceps Dips;Dips Trizeps|kg|dip|tr|br,sv
Bankdips|Bench Dips;Dips an der Bank;Trizeps Bankdips|kg|dip|tr|sv
Trizepsmaschine|Triceps Extension Machine;Trizeps Maschine;Dip Maschine;Triceps Dip Machine|ma|pushdown|tr
JM Press|JM Presse|lh|bench|tr|br
Tate Press|Tate Presse|kh|skull|tr
Kniebeuge|Squat;Back Squat;Langhantel-Kniebeuge;Kniebeugen;Kniebeuge Langhantel|lh|squat|qu|po,ad,ru
Frontkniebeuge|Front Squat;Frontkniebeugen|lh|squat|qu|po,ba
Low-Bar-Kniebeuge|Low Bar Squat|lh|squat|po|qu,ru,bb
Box Squats|Box Squat;Kniebeuge auf Box|lh|squat|qu|po
Pausen-Kniebeuge|Pause Squat;Kniebeuge mit Pause|lh|squat|qu|po
Goblet Squat|Goblet Squats;Kurzhantel-Kniebeuge;Kettlebell Goblet Squat|kh|squat|qu|po
Multipresse-Kniebeuge|Smith Machine Squat;Smith-Kniebeuge;Kniebeuge Multipresse|sm|squat|qu|po
Hackenschmidt|Hack Squat;Hackenschmidt-Kniebeuge;Hack Squat Machine|ma|squat|qu|po
Pendel-Kniebeuge|Pendulum Squat|ma|squat|qu|po
Belt Squat|Belt Squats;Gürtelkniebeuge|ma|squat|qu|po
Sumo-Kniebeuge|Sumo Squat;Plié Squat;Plie Kniebeuge|kh|squat|ad|qu,po
Kniebeuge ohne Gewicht|Bodyweight Squat;Air Squat;Kniebeugen ohne Gewicht|kg|squat|qu|po
Sprungkniebeuge|Jump Squat;Sprung-Kniebeuge|kg|squat|qu|po,wa
Pistol Squat|Pistol Squats;Einbeinige Kniebeuge|kg|squat|qu|po
Sissy Squat|Sissy Squats|kg|squat|qu
Zercher Squat|Zercher Kniebeuge|lh|squat|qu|po,ba
Overhead Squat|Überkopf-Kniebeuge|lh|squat|qu|po,sv
Beinpresse|Leg Press;Beinpresse 45°;45 Grad Beinpresse|ma|legpress|qu|po,ad
Beinpresse horizontal|Horizontal Leg Press;Seated Leg Press;Sitzende Beinpresse|ma|legpress|qu|po
Einbeinige Beinpresse|Single Leg Press|ma|legpress|qu|po
Vertikale Beinpresse|Vertical Leg Press|ma|legpress|qu|po
Beinstrecker|Leg Extension;Beinstrecken;Leg Extensions;Beinstreckermaschine|ma|legext|qu
Einbeiniger Beinstrecker|Single Leg Extension|ma|legext|qu
Beinbeuger|Lying Leg Curl;Beinbeuger liegend;Leg Curl;Liegender Beinbeuger|ma|legcurl|bb|wa
Beinbeuger sitzend|Seated Leg Curl;Sitzender Beinbeuger|ma|legcurl|bb
Beinbeuger stehend|Standing Leg Curl;Einbeiniger Beinbeuger|ma|legcurl|bb
Nordic Curls|Nordic Hamstring Curl;Nordic Curl|kg|legcurl|bb
Rumänisches Kreuzheben|Romanian Deadlift;RDL;Rumänisches Kreuzheben Langhantel|lh|hinge|bb|po,ru
Kurzhantel-Rumänisches Kreuzheben|Dumbbell Romanian Deadlift;DB RDL;Rumänisches Kreuzheben Kurzhantel|kh|hinge|bb|po,ru
Kreuzheben mit gestreckten Beinen|Stiff Leg Deadlift;Stiff-Legged Deadlift;Steifbeiniges Kreuzheben|lh|hinge|bb|ru,po
Einbeiniges Rumänisches Kreuzheben|Single Leg RDL;Einbeiniges Kreuzheben|kh|hinge|bb|po
Multipresse-Rumänisches Kreuzheben|Smith Machine RDL|sm|hinge|bb|po
Ausfallschritte|Lunges;Lunge;Kurzhantel-Ausfallschritte;Ausfallschritt|kh|lunge|qu|po,ad
Langhantel-Ausfallschritte|Barbell Lunge;Ausfallschritte Langhantel|lh|lunge|qu|po
Ausfallschritte rückwärts|Reverse Lunge;Rückwärts-Ausfallschritte|kh|lunge|po|qu
Walking Lunges|Walking Lunge;Gehende Ausfallschritte|kh|lunge|qu|po
Bulgarian Split Squats|Bulgarian Split Squat;Bulgarische Kniebeuge;Bulgarian Split Squats Kurzhantel|kh|lunge|qu|po,ad
Multipresse-Split-Squats|Smith Machine Split Squat;Smith Bulgarian Split Squat|sm|lunge|qu|po
Split Squats|Split Squat;Stationäre Ausfallschritte|kh|lunge|qu|po
Step-ups|Step Up;Aufsteiger;Step Ups|kh|lunge|qu|po
Seitliche Ausfallschritte|Lateral Lunge;Side Lunge;Seitausfallschritt|kh|lunge|ad|qu,po
Hip Thrust|Hip Thrusts;Langhantel Hip Thrust;Barbell Hip Thrust|lh|hipthrust|po|bb
Hip Thrust Maschine|Hip Thrust Machine;Glute Drive|ma|hipthrust|po|bb
Multipresse-Hip-Thrust|Smith Machine Hip Thrust;Smith-Hip-Thrust|sm|hipthrust|po
Glute Bridge|Beckenheben;Glute Bridges|kg|hipthrust|po|bb
Einbeiniger Hip Thrust|Single Leg Hip Thrust|kg|hipthrust|po
Kurzhantel-Hip-Thrust|Dumbbell Hip Thrust|kh|hipthrust|po|bb
Kabel-Kickbacks|Cable Kickback;Glute Kickback;Kickbacks;Gesäß Kickbacks|kz|kickback|po|bb
Glute-Kickback Maschine|Glute Kickback Machine;Kickback Maschine|ma|kickback|po
Kabel-Pull-Through|Cable Pull Through;Pull Through|kz|hinge|po|bb
Abduktoren-Maschine|Hip Abduction;Abduktoren;Abduktorenmaschine;Abduction Machine|ma|abduct|ab|po
Adduktoren-Maschine|Hip Adduction;Adduktoren;Adduktorenmaschine;Adduction Machine|ma|abduct|ad
Abduktion am Kabel|Cable Hip Abduction;Kabel Abduktion|kz|abduct|ab|po
Adduktion am Kabel|Cable Hip Adduction;Kabel Adduktion|kz|abduct|ad
Copenhagen Plank|Copenhagen Planke|kg|plank|ad|sb
Wadenheben|Standing Calf Raise;Wadenheben stehend;Calf Raise;Wadenmaschine stehend|ma|calf|wa
Wadenheben sitzend|Seated Calf Raise;Wadenmaschine sitzend|ma|calf|wa
Wadenheben an der Beinpresse|Leg Press Calf Raise;Calf Press|ma|calf|wa
Multipresse-Wadenheben|Smith Machine Calf Raise;Wadenheben Smith|sm|calf|wa
Kurzhantel-Wadenheben|Dumbbell Calf Raise;Einbeiniges Wadenheben;Wadenheben Kurzhantel|kh|calf|wa
Wadenheben ohne Gewicht|Bodyweight Calf Raise|kg|calf|wa
Tibialis Raises|Tib Raise;Schienbeinheben|kg|calf|wa
Plank|Unterarmstütz;Planke;Plank Hold|kg|plank|ba|sb,sv
Seitstütz|Side Plank;Seitlicher Unterarmstütz|kg|plank|sb|ba
Crunches|Crunch;Bauchpresse|kg|crunch|ba
Sit-ups|Sit Up;Situps|kg|crunch|ba|sb
Cable Crunch|Kabel-Crunch;Kneeling Cable Crunch;Crunch am Kabel;Kabelcrunches|kz|crunch|ba
Bauchmaschine|Ab Crunch Machine;Crunch Maschine;Bauchtrainer|ma|crunch|ba
Beinheben hängend|Hanging Leg Raise;Hängendes Beinheben|kg|legraise|ba|sb
Knieheben hängend|Hanging Knee Raise;Hängendes Knieheben|kg|legraise|ba
Beinheben liegend|Lying Leg Raise;Liegendes Beinheben|kg|crunch|ba
Knieheben am Dip-Barren|Captain's Chair Leg Raise;Knee Raise;Beinheben am Barren|kg|legraise|ba
Toes to Bar|Zehen zur Stange|kg|legraise|ba|la
Russian Twists|Russian Twist|kg|twist|sb|ba
Bauchroller|Ab Wheel;Ab Rollout;Ab Roller;Rollout|so|plank|ba|la
Woodchopper|Cable Woodchop;Holzhacker;Holzfäller|kz|twist|sb|ba
Pallof Press|Pallof Presse|kz|twist|sb|ba
Dead Bug|Dead Bugs|kg|crunch|ba
Mountain Climbers|Mountain Climber;Bergsteiger|kg|plank|ba|qu
Reverse Crunch|Reverse Crunches;Umgekehrte Crunches|kg|crunch|ba
Fahrrad-Crunches|Bicycle Crunch;Bicycle Crunches|kg|crunch|sb|ba
V-Ups|V Up;Klappmesser|kg|crunch|ba
Hollow Hold|Hollow Body Hold|kg|plank|ba
Seitbeugen|Side Bend;Dumbbell Side Bend;Seitbeuge mit Kurzhantel|kh|twist|sb
Kettlebell Swings|Kettlebell Swing;KB Swing;Swings|ke|hinge|po|bb,ru
Kettlebell-Rudern|Kettlebell Row|ke|row|la|ro
Kettlebell-Schulterdrücken|Kettlebell Press|ke|ohp|sv|tr
Turkish Get-up|Turkish Get Up;Türkisches Aufstehen|ke|ohp|sv|ba,po
Power Clean|Umsetzen;Power Cleans;Umsetzen Langhantel|lh|hinge|qu|po,na,bb
Hang Clean|Hang Power Clean;Umsetzen aus dem Hang|lh|hinge|na|po,qu
Clean and Jerk|Stoßen;Clean & Jerk|lh|ohp|qu|sv,po
Reißen|Snatch;Power Snatch|lh|ohp|po|sv,qu
Thruster|Thrusters|lh|squat|qu|sv,tr
Burpees|Burpee|kg|pushup|qu|br,ba
Box Jumps|Box Jump;Kastensprünge|kg|squat|qu|po,wa
Schlitten schieben|Sled Push;Prowler Push|so|lunge|qu|po,wa
Kurzhantel-Bankdrücken neutral|Neutral Grip Dumbbell Press;Hammer Grip Press|kh|bench|br|tr,sv
Einarmiges Kurzhantel-Bankdrücken|Single Arm Dumbbell Bench Press|kh|bench|br|sv,tr,sb
Kabelzug-Flys Schrägbank|Incline Cable Fly|kz|fly|br|sv
Schräger Butterfly|Incline Machine Fly;Incline Pec Deck|ma|fly|br|sv
Einarmige Brustpresse|Single Arm Chest Press|ma|bench|br|sv,tr
Sitzende Dip-Maschine|Seated Dip Machine;Dips Maschine sitzend|ma|dip|tr|br
Larsen Press|Larsen Bankdrücken|lh|bench|br|tr,sv
Spoto Press|Spoto Bankdrücken|lh|bench|br|tr
Pin Press|Pin Bankdrücken|lh|bench|tr|br
Guillotine Press|Guillotine Bankdrücken;Neck Press|lh|bench|br|sv
Liegestütze an Ringen|Ring Push-ups|kg|pushup|br|tr,sv
Archer-Liegestütze|Archer Push-ups|kg|pushup|br|tr
Plyo-Liegestütze|Plyometric Push-ups;Klatsch-Liegestütze|kg|pushup|br|tr,sv
Kabelrudern stehend|Standing Cable Row|kz|cablerow|ro|la,bi
High-Row-Maschine|High Row Machine;Hohe Rudermaschine|ma|pulldown|la|ro,bi
Low-Row-Maschine|Low Row Machine;Tiefe Rudermaschine|ma|cablerow|la|ro,bi
Latzug kniend einarmig|Half Kneeling Single Arm Pulldown|kz|pulldown|la|bi
Klimmzüge an Ringen|Ring Pull-ups|kg|pullup|la|bi,ro
Muscle-ups|Muscle Up|kg|pullup|la|tr,br
Kroc Rows|Kroc Row|kh|row|la|ro,ua
Helms-Rudern|Helms Row|kh|row|ro|sh
Gorilla Rows|Gorilla Row;Kettlebell Gorilla Row|ke|row|la|ro
Renegade Rows|Renegade Row|kh|row|la|ba,ro
TRX-Rudern|TRX Row;Schlingentrainer Rudern|so|row|ro|la,bi
Kabel-Rudern hoch|High Cable Row;Kabelrudern zum Gesicht|kz|facepull|ro|sh,la
Kreuzheben Reißgriff|Snatch Grip Deadlift|lh|hinge|ro|ru,po,bb
Jefferson Curl|Jefferson Curls|lh|hinge|ru|bb
Kurzhantel-Schulterdrücken sitzend|Seated Dumbbell Shoulder Press|kh|ohp|sv|ss,tr
Z-Press|Z Press;Schulterdrücken im Sitzen am Boden|lh|ohp|sv|ss,tr,ba
Bradford Press|Bradford Presse|lh|ohp|sv|ss
Seitheben mit Seil|Cable Y Raise;Kabel Y-Raises|kz|latraise|ss|na
Lu Raises|Lu Raise|kh|latraise|ss|sv
Band Pull-Aparts|Pull Aparts;Band auseinanderziehen|so|revfly|sh|ro
Face Pulls mit Band|Band Face Pull|so|facepull|sh|ro
Reverse Flys auf der Schrägbank|Chest Supported Reverse Fly;Incline Reverse Fly|kh|revfly|sh|ro
Frontheben abwechselnd|Alternating Front Raise|kh|frontraise|sv
Außenrotation am Kabel|Cable External Rotation;Schulter Außenrotation|kz|facepull|sh
Innenrotation am Kabel|Cable Internal Rotation;Schulter Innenrotation|kz|facepull|sv
Kubanisches Drücken|Cuban Press|kh|upright|sh|ss
Kabelcurls mit Stange|Cable Bar Curl;Kabel SZ Curls|kz|curl|bi|ua
Cross-Body-Hammercurls|Cross Body Hammer Curl|kh|curl|bi|ua
Kurzhantel-Curls sitzend|Seated Dumbbell Curl|kh|curl|bi
Preacher-Hammercurls|Preacher Hammer Curl|kh|curl|bi|ua
Langhantel-Curls eng|Close Grip Barbell Curl|lh|curl|bi
Trizepsdrücken V-Griff|V Bar Pushdown|kz|pushdown|tr
Einarmiges Überkopf-Trizeps|Single Arm Overhead Extension|kh|overhead|tr
Trizepsstrecken liegend am Kabel|Lying Cable Triceps Extension|kz|skull|tr
Reverse Curls am Kabel|Cable Reverse Curl|kz|curl|ua|bi
Kurzhantel-Handgelenk-Curls|Dumbbell Wrist Curl|kh|curl|ua
Unterarmroller|Wrist Roller|so|curl|ua
Scheibengriff halten|Plate Pinch|so|carry|ua
Dead Hang|Hängen an der Stange;Passives Hängen|kg|pullup|ua|la
Safety-Bar-Kniebeuge|Safety Squat Bar;SSB Squat|lh|squat|qu|po,ro
Anderson Squat|Kniebeuge aus der Hocke|lh|squat|qu|po
Reverse Hack Squat|Hackenschmidt rückwärts|ma|squat|po|qu,bb
Goblet Squat mit erhöhten Fersen|Heel Elevated Goblet Squat;Cyclist Squat|kh|squat|qu
Spanish Squat|Spanische Kniebeuge|so|squat|qu
Wandsitzen|Wall Sit|kg|squat|qu
Glute Ham Raise|GHR;Glute-Ham-Raise|kg|legcurl|bb|po
Kettlebell-Rumänisches-Kreuzheben|Kettlebell RDL|ke|hinge|bb|po
Curtsy Lunges|Curtsy Lunge;Knicks-Ausfallschritt|kh|lunge|po|ad,qu
Defizit-Ausfallschritte rückwärts|Deficit Reverse Lunge|kh|lunge|po|qu
Frog Pumps|Froschpumpen|kg|hipthrust|po
45°-Hyperextensions Gesäß|Glute Hyperextension;45 Degree Back Extension Glute|kg|hyper|po|bb,ru
Donkey Kicks|Eselstritte|kg|kickback|po
Fire Hydrants|Hydranten|kg|abduct|ab|po
Clamshells|Clam Shells;Muschel|kg|abduct|ab|po
Monster Walks|Band Walks;Seitliches Gehen mit Band|so|abduct|ab|po
Abduktion liegend|Side Lying Hip Abduction;Seitliches Beinheben|kg|abduct|ab|po
Donkey Calf Raises|Donkey Wadenheben|ma|calf|wa
Wadenheben am Hackenschmidt|Hack Squat Calf Raise|ma|calf|wa
Plank mit Gewicht|Weighted Plank|kg|plank|ba|sb
Negativ-Sit-ups|Decline Sit-ups;Sit-ups Schrägbank|kg|crunch|ba
Stehender Kabel-Crunch|Standing Cable Crunch|kz|crunch|ba
Scheibenwischer|Windshield Wipers|kg|legraise|sb|ba
Hängendes Knieheben mit Drehung|Hanging Oblique Knee Raise|kg|legraise|sb|ba
Flutter Kicks|Beinschere;Wechselndes Beinheben|kg|crunch|ba
L-Sit|L Sit|kg|legraise|ba|tr
Dragon Flag|Drachenfahne|kg|legraise|ba
Landmine-Rotation|Landmine Twist;Landmine 180|lh|twist|sb|ba
Kabel-Seitbeugen|Cable Side Bend|kz|twist|sb
Clean Pull|Zug aus dem Umsetzen|lh|hinge|na|po,qu
Hang Snatch|Reißen aus dem Hang|lh|ohp|po|sv,na
Push Jerk|Ausstoßen|lh|ohp|sv|qu,tr
Medizinball-Slams|Ball Slams;Slam Ball|so|crunch|ba|la
Wall Balls|Wall Ball|so|squat|qu|sv
Battle Ropes|Kampfseile|so|frontraise|sv|ba
Kettlebell Clean|Kettlebell Umsetzen|ke|hinge|po|na
Kettlebell Snatch|Kettlebell Reißen|ke|hinge|po|sv
Suitcase Carry|Einarmiges Tragen;Koffertragen|kh|carry|sb|ua
Overhead Carry|Tragen über Kopf|kh|carry|sv|ba
Schlitten ziehen|Sled Pull;Sled Drag|so|lunge|bb|po
Reifen umwerfen|Tire Flip|so|hinge|po|qu,ru
`;
