// Car makes and models seen on Australian roads: sold new here now or in the past, plus common grey imports.
// One make per line. To add a car, type it in. The form also accepts anything that is not on this list.
const list = `
Abarth: 124 Spider, 500, 500e, 595, 695, Punto
Alfa Romeo: 33, 75, 147, 156, 159, 164, 166, 4C, Alfetta, Brera, Giulia, Giulietta, GT, GTV, Junior, MiTo, Spider, Stelvio, Tonale
Alpine: A110
Aston Martin: DB7, DB9, DB11, DB12, DBS, DBX, Rapide, V8 Vantage, V12 Vantage, Vanquish, Vantage
Audi: 80, 90, 100, A1, A2, A3, A4, A4 Allroad, A5, A6, A6 Allroad, A6 e-tron, A7, A8, e-tron, e-tron GT, Q2, Q3, Q4 e-tron, Q5, Q6 e-tron, Q7, Q8, Q8 e-tron, R8, RS3, RS4, RS5, RS6, RS7, RS Q3, RS Q8, S1, S3, S4, S5, S6, S7, S8, SQ2, SQ5, SQ7, SQ8, TT, TTS
Austin: 1800, A30, A40, Healey Sprite, Kimberley, Lancer, Mini, Tasman
Bentley: Arnage, Azure, Bentayga, Continental, Continental GT, Flying Spur, Mulsanne
BMW: 1 Series, 2 Series, 2 Series Gran Coupe, 3 Series, 4 Series, 5 Series, 6 Series, 7 Series, 8 Series, i3, i4, i5, i7, i8, iX, iX1, iX2, iX3, M2, M3, M4, M5, M6, M8, X1, X2, X3, X4, X5, X6, X7, XM, Z3, Z4
BYD: Atto 1, Atto 2, Atto 3, Dolphin, Seal, Sealion 5, Sealion 6, Sealion 7, Sealion 8, Shark 6
Cadillac: CTS, Escalade, Lyriq, Seville
Caterham: Seven
Chery: C5, E5, J1, J3, J11, Omoda 5, Tiggo 4, Tiggo 7, Tiggo 8, Tiggo 9
Chevrolet: Bel Air, Camaro, Corvette, Impala, Silverado 1500, Silverado 2500
Chrysler: 300, 300C, Centura, Crossfire, Galant, Grand Voyager, Neon, PT Cruiser, Sebring, Sigma, Valiant, Viper, Voyager
Citroen: 2CV, Berlingo, BX, C2, C3, C3 Aircross, C4, C4 Aircross, C4 Cactus, C4 Picasso, C5, C5 Aircross, C5 X, C6, Dispatch, DS, DS3, DS4, DS5, Grand C4 Picasso, Xantia, Xsara
Cupra: Ateca, Born, Formentor, Leon, Tavascan, Terramar
Daewoo: 1.5i, Cielo, Espero, Kalos, Korando, Lacetti, Lanos, Leganza, Matiz, Musso, Nubira, Tacuma
Daihatsu: Applause, Charade, Copen, Cuore, Delta, Feroza, Handivan, Mira, Move, Pyzar, Rocky, Sirion, Terios, YRV
Datsun: 120Y, 180B, 200B, 240Z, 260Z, 280ZX, 1200, 1600, Stanza, Sunny
Deepal: E07, S05, S07
Denza: B5, B8, D9
Dodge: Avenger, Caliber, Challenger, Charger, Journey, Nitro
Ferrari: 12Cilindri, 296 GTB, 328, 348, 355, 360, 430, 456, 458, 488, 550, 575, 599, 612, 812, California, F8, Portofino, Purosangue, Roma, SF90, Testarossa
Fiat: 124, 500, 500e, 500X, 600e, Doblo, Ducato, Freemont, Panda, Punto, Ritmo, Scudo, X1/9
Ford: Bronco, Capri, Corsair, Cortina, Cougar, Courier, E-Transit, Econovan, EcoSport, Endura, Escape, Escort, Everest, F-100, F-150, F-250, F-350, Fairlane, Fairmont, Falcon, Falcon Ute, Festiva, Fiesta, Focus, Ka, Kuga, Laser, LTD, Maverick, Mondeo, Mustang, Mustang Mach-E, Probe, Puma, Ranger, Taurus, Telstar, Territory, Transit, Transit Connect, Transit Custom
Foton: Aumark, Tunland, View
FPV: F6, F6X, GS, GT, GT-P, Pursuit, Super Pursuit
GAC: Aion UT, Aion V, Emzoom, M8
Geely: EX5, Starray, MK
Genesis: G70, G80, G90, GV60, GV70, GV80
GMC: Denali, Yukon
Great Wall: Cannon, SA220, Steed, V200, V240, X200, X240
GWM: Cannon, Cannon Alpha, Haval H6, Haval H7, Haval Jolion, Ora, Tank 300, Tank 500
Haval: H2, H6, H7, H8, H9, Jolion
HDT: Commodore, Group A, Monza
Hino: 300 Series, 500 Series
Holden: Adventra, Apollo, Astra, Barina, Barina Spark, Belmont, Berlina, Brougham, Calais, Calibra, Camira, Caprice, Captiva, Cascada, Colorado, Colorado 7, Combo, Commodore, Crewman, Cruze, EH, EJ, EK, Epica, Equinox, FB, FC, FE, FJ, Frontera, Gemini, HD, HG, HJ, HK, HQ, HR, HT, HX, HZ, Insignia, Jackaroo, Kingswood, Malibu, Monaro, Monterey, Nova, One Tonner, Premier, Rodeo, Sandman, Spark, Statesman, Suburban, Sunbird, Tigra, Torana, Trailblazer, Trax, Ute, Vectra, Viva, Volt, WB, Zafira
Honda: Accord, Accord Euro, City, Civic, Civic Type R, Concerto, CR-V, CR-Z, CRX, HR-V, Insight, Integra, Jazz, Legend, MDX, NSX, Odyssey, Prelude, S2000, ZR-V
HSV: Avalanche, Clubsport, Colorado SportsCat, Coupe GTO, GTS, Grange, Maloo, Manta, Senator, VXR
Hummer: H2, H3
Hyundai: Accent, Coupe, Elantra, Excel, Genesis, Getz, Grandeur, i20, i20 N, i30, i30 N, i30 Sedan, i40, i45, iLoad, iMax, Inster, Ioniq, Ioniq 5, Ioniq 6, Ioniq 9, ix35, Kona, Kona Electric, Lantra, Nexo, Palisade, S Coupe, Santa Fe, Sonata, Staria, Terracan, Tiburon, Trajet, Tucson, Veloster, Venue
IM: IM5, IM6
INEOS: Grenadier, Quartermaster
Infiniti: FX, G37, M35h, Q30, Q50, Q60, Q70, QX30, QX70, QX80
Isuzu: D-Max, MU, MU-X, N Series
Iveco: Daily
JAC: Hunter, J3, T9
Jaecoo: J5, J7, J8
Jaguar: Daimler, E-Pace, E-Type, F-Pace, F-Type, I-Pace, Mark II, S-Type, X-Type, XE, XF, XJ, XJ6, XJ8, XJS, XK, XK8, XKR
Jeep: Avenger, Cherokee, CJ, Commander, Compass, Gladiator, Grand Cherokee, Patriot, Renegade, Wrangler
Jensen: Interceptor
Kia: Carens, Carnival, Cerato, Credos, EV3, EV4, EV5, EV6, EV9, K2700, K2900, K4, Magentis, Mentor, Niro, Optima, Picanto, Pregio, Pro_ceed, Rio, Rondo, Seltos, Sorento, Soul, Spectra, Sportage, Stinger, Stonic, Tasman
KGM: Actyon, Korando, Musso, Rexton, Torres
Lada: Niva, Samara
Lamborghini: Aventador, Countach, Diablo, Gallardo, Huracan, Murcielago, Revuelto, Temerario, Urus
Lancia: Beta, Delta, Fulvia, Stratos
Land Rover: 88, 110, Defender, Defender 90, Defender 110, Defender 130, Discovery, Discovery Sport, Freelander, Series I, Series II, Series III
LDV: D90, Deliver 7, Deliver 9, eDeliver 9, eT60, G10, MIFA, MIFA 9, T60, Terron 9, V80
Leapmotor: B10, C10
Lexus: CT200h, ES, GS, GX, IS, IS F, LBX, LC, LFA, LM, LS, LX, NX, RC, RC F, RX, RZ, SC, UX
Leyland: Marina, Mini, Moke, P76
Lotus: Eletre, Elise, Emeya, Emira, Esprit, Europa, Evora, Exige
Mahindra: Pik-Up, Scorpio, XUV 3XO, XUV500, XUV700
Maserati: 3200 GT, Ghibli, GranCabrio, GranSport, GranTurismo, Grecale, Levante, MC20, Quattroporte
Mazda: 121, 2, 3, 323, 6, 6e, 626, 808, 929, 1500, 1800, B-Series, B2500, B2600, BT-50, Bravo, Capella, CX-3, CX-30, CX-5, CX-60, CX-7, CX-70, CX-8, CX-80, CX-9, CX-90, E2000, Familia, MPV, MX-30, MX-5, MX-6, Premacy, RX-2, RX-3, RX-4, RX-7, RX-8, T Series, Tribute
McLaren: 540C, 570S, 600LT, 620R, 650S, 675LT, 720S, 750S, 765LT, Artura, GT, GTS, MP4-12C
Mercedes-AMG: A35, A45, C43, C63, CLA35, CLA45, E53, E63, G63, GLA35, GLA45, GLC43, GLC63, GLE53, GLE63, GT, S63, SL55, SL63
Mercedes-Benz: 190, 280, 300, 380, 450, A-Class, B-Class, C-Class, CL-Class, CLA, CLC-Class, CLE, CLK-Class, CLS, E-Class, EQA, EQB, EQC, EQE, EQS, eSprinter, EQV, G-Class, GL-Class, GLA, GLB, GLC, GLE, GLK, GLS, Marco Polo, ML-Class, R-Class, S-Class, SL, SLC, SLK, Sprinter, V-Class, Valente, Viano, Vito, X-Class
MG: 3, 4, 5, 6, B, Cyberster, F, GS, HS, MGA, MGU9, Midget, QS, RV8, TF, ZR, ZS, ZS EV, ZST, ZT
MINI: Aceman, Cabrio, Clubman, Convertible, Cooper, Cooper Electric, Countryman, Coupe, Hatch, John Cooper Works, Paceman, Roadster
Mitsubishi: 380, 3000GT, ASX, Challenger, Colt, Cordia, Delica, Diamante, Eclipse Cross, Express, FTO, Galant, Grandis, GTO, i-MiEV, L200, L300, Lancer, Lancer Evolution, Legnum, Magna, Mirage, Nimbus, Outlander, Outlander PHEV, Pajero, Pajero iO, Pajero Mini, Pajero Sport, Scorpion, Sigma, Starion, Starwagon, Triton, Verada
Morgan: 3 Wheeler, 4/4, Aero 8, Plus Four, Plus Six
Morris: 1100, Marina, Mini, Minor, Moke, Oxford
Nissan: 180SX, 200SX, 300ZX, 350Z, 370Z, Almera, Altima, Ariya, Bluebird, Caravan, Cedric, Cefiro, Cube, Dualis, Elgrand, EXA, Figaro, Gazelle, GT-R, Juke, Largo, Laurel, LEAF, March, Maxima, Micra, Murano, Navara, Note, NV200, NX, Pathfinder, Patrol, Pintara, Pulsar, Qashqai, Rasheen, Serena, Silvia, Skyline, Stagea, Sunny, Terrano, Tiida, Urvan, Vanette, X-Trail, Z
Omoda: 5, 7, 9
Opel: Astra, Corsa, Insignia, Kadett, Rekord
Peugeot: 2008, 205, 206, 207, 208, 3008, 306, 307, 308, 4007, 4008, 404, 405, 406, 407, 408, 5008, 504, 505, 508, 605, 607, Boxer, E-2008, E-208, Expert, Partner, RCZ
Plymouth: Barracuda, Road Runner
Polestar: 2, 3, 4, 5
Pontiac: Firebird, GTO, Trans Am
Porsche: 356, 718 Boxster, 718 Cayman, 911, 912, 914, 918 Spyder, 924, 928, 930, 944, 968, Boxster, Carrera GT, Cayenne, Cayman, Macan, Panamera, Taycan
Proton: Exora, Gen.2, Jumbuck, M21, Persona, Preve, S16, Satria, Savvy, Suprima S, Waja, Wira
RAM: 1500, 2500, 3500
Range Rover: Classic, Evoque, Range Rover, Sport, Velar, Vogue
Renault: 12, 16, 18, 19, 25, Alpine, Arkana, Austral, Captur, Clio, Duster, Fluence, Fuego, Grand Scenic, Kadjar, Kangoo, Koleos, Laguna, Latitude, Master, Megane, Megane E-Tech, Scenic, Trafic, Zoe
Riddara: RD6
Rolls-Royce: Corniche, Cullinan, Dawn, Ghost, Phantom, Silver Shadow, Silver Spirit, Spectre, Wraith
Rover: 25, 75, 416, 827, 2000, 3500, Mini, Quintet
Saab: 9-3, 9-5, 99, 900, 9000
SEAT: Cordoba, Ibiza, Toledo
Skoda: Elroq, Enyaq, Fabia, Kamiq, Karoq, Kodiaq, Octavia, Rapid, Roomster, Scala, Superb, Yeti
Smart: #1, #3, #5, Forfour, Fortwo, Roadster
SsangYong: Actyon, Chairman, Korando, Kyron, Musso, Rexton, Rodius, Stavic, Tivoli, Tivoli XLV
Subaru: 1600, 1800, Brumby, BRZ, Crosstrek, Exiga, Forester, Fiori, Impreza, L Series, Leone, Levorg, Liberty, Outback, Sherpa, Solterra, SVX, Trailseeker, Tribeca, Uncharted, Vortex, WRX, WRX STI, XV
Suzuki: Alto, APV, Baleno, Carry, Celerio, Cultus, e Vitara, Fronx, Grand Vitara, Hatch, Ignis, Jimny, Kizashi, Liana, LJ, Mighty Boy, S-Cross, Sierra, Splash, Stockman, Swift, Swift Sport, SX4, Vitara, Wagon R+, X-90, XL-7
Tank: 300, 500
Tata: Telcoline, Xenon
Tesla: Cybertruck, Model 3, Model S, Model X, Model Y, Roadster
Toyota: 4Runner, 86, Alphard, Aristo, Aurion, Avalon, Avensis, Blade, bZ4X, C-HR, Caldina, Camry, Celica, Chaser, Corolla, Corolla Cross, Corona, Coaster, Cressida, Cresta, Crown, Dyna, Echo, Estima, FJ Cruiser, Fortuner, GR Corolla, GR Supra, GR Yaris, GR86, Granvia, Harrier, HiAce, HiLux, Kluger, Land Cruiser, Land Cruiser 70, Land Cruiser 200, Land Cruiser 300, Land Cruiser Prado, Lexcen, LiteAce, Mark II, Mark X, Mirai, MR2, Noah, Paseo, Prius, Prius C, Prius V, RAV4, Rukus, Sera, Soarer, Spacia, Sprinter, Starlet, Stout, Supra, Tarago, T-18, TownAce, Tundra, Vellfire, Vienta, Yaris, Yaris Cross
Triumph: 2000, 2500, Dolomite, GT6, Herald, Spitfire, Stag, TR2, TR3, TR4, TR6, TR7
TVR: Chimaera, Griffith
Vauxhall: Cresta, Velox, Viva
Volkswagen: Amarok, Arteon, Beetle, Bora, Caddy, California, Caravelle, CC, Crafter, Eos, Golf, Golf GTI, Golf R, ID. Buzz, ID.4, ID.5, ID.7, Jetta, Karmann Ghia, Kombi, Multivan, Passat, Passat CC, Polo, Polo GTI, Scirocco, T-Cross, T-Roc, Tayron, Tiguan, Tiguan Allspace, Touareg, Touran, Transporter, Type 3, up!, Vento
Volvo: 122, 142, 144, 164, 240, 244, 740, 760, 850, 940, 960, C30, C40, C70, EC40, EX30, EX40, EX90, P1800, S40, S60, S70, S80, S90, V40, V50, V60, V70, V90, XC40, XC60, XC70, XC90
Xpeng: G6, X9
Zeekr: 7X, 009, X`;
export default Object.fromEntries(list.trim().split('\n').map(l => { const i = l.indexOf(': '); return [l.slice(0, i), l.slice(i + 2).split(', ')]; }));
