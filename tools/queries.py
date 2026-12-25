# Photo search terms per card. Real photos of a related object or place, never a giveaway of the answer.
Q = {}
def add(day, game, terms):
    for i, t in enumerate(terms):
        Q[f"{day}_{game}_{i}"] = t

# day tiles
for d, t in {"oil":"olive oil bottle","stones":"field stones pile","dreams":"night sky stars","coins":"ancient silver coins",
             "names":"hebrew calligraphy","bread":"braided challah bread","fire":"campfire flames"}.items():
    Q[f"{d}_day_0"] = t

add("oil","tot",["oil lamp flame","ancient oil lamp burning","hanukkah menorah oil","standing stone pillar",
 "ancient glass flask","pouring olive oil","olive oil in hand","ancient clay jars"])
add("oil","lk",["harp","royal crown","marble columns","horse chariot","baby hands","candle flame dark"])
add("oil","lkd",["bow and arrows","banquet table feast","old scroll parchment"])
add("oil","ch",["olive tree branch olives","stone mortar pestle","wicker basket","oil drop","ancient olive press beam","millstone"])
add("oil","ko",["architect drawing","olive oil pouring glass","brass candelabrum","incense smoke","lamb","bull cattle",
 "sugar cane stalks","cinnamon sticks","candelabrum lit","flatbread"])

add("stones","tot",["stone tablets","gemstones","colorful gemstones collection","stone well","sling stones",
 "throwing stones pebbles","boulder","cave entrance boulder"])
add("stones","lk",["stone tablets","gemstones","mount ebal","mount carmel","river stones","jordan river"])
add("stones","lkd",["onyx stone","mount nebo","cairn stones"])
add("stones","ch",["river water","still water reflection","footprints sand","lifting stone","jordan river","stone circle"])
add("stones","ko",["stone altar","western wall jerusalem","engraved stone letters","gemstones row","bedrock","stone slab",
 "ancient stone wall","tall man silhouette","emerald gemstones","creek pebbles"])

add("dreams","tot",["royal throne","desert caravan","camels desert","golden crown","spotted goats","crescent moon stars",
 "bread baskets","wheat ears"])
add("dreams","lk",["wheat sheaves field","cows grazing","lion","iron and gold metal","ladder sky","grape vine"])
add("dreams","lkd",["palace courtyard","ancient inscription wall","bread baskets"])
add("dreams","ch",["wheat sheaves","grape vine branch","gift box ancient","tree cut down","brown bear","horse myrtle"])
add("dreams","ko",["hourglass","sheep flock","altar smoke","harp music","crystal ball","judge gavel","boy portrait silhouette",
 "calendar","ram horns","wheat stalk"])

add("coins","tot",["baby feet","hill landscape israel","threshing floor","cave entrance","ox","handcuffs","knife","ancient egyptian pottery"])
add("coins","lk",["desert landscape israel","threshing floor","clay jar","hilltop city ruins","dry well pit","signet ring"])
add("coins","lkd",["market stall","vineyard","white horse"])
add("coins","ch",["ancient silver coin","bronze coin ancient","herod coin","shekel coin ancient","roman coin","scale weights"])
add("coins","ko",["old man","young boy","pile of silver","tent desert","scissors","gift","copper coin","small coin","royal treasure","camel caravan"])

add("names","tot",["laughing child","ear","scroll","basket reeds river","right hand","ancient city gate","fire furnace","siddur prayer book"])
add("names","lk",["starry sky","compass","tent desert","shofar","smiling child","lion"])
add("names","lkd",["oil lamp","wrestling","reed basket"])
add("names","ch",["stars night sky","wrestling","egyptian hieroglyphs","compass rose","nile river","chains"])
add("names","ko",["reed basket","tent","old man beard","night stars","compass","sword","old books","old book","sign post","egyptian pottery"])

add("bread","tot",["bread loaves","baguettes","flatbread","flour bowl","matzah","bread basket","olive oil bread","desert dunes"])
add("bread","lk",["flatbread","baguettes","clouds sky","barley field","challah","bread basket"])
add("bread","lkd",["matzah","braided bread","porridge bowl"])
add("bread","ch",["harvest sickle wheat","sowing seeds","plowing ox","threshing grain","stone mill flour","baking bread oven"])
add("bread","ko",["flatbread","baguette","bread loaf","flatbread stack","flatbread oven","bread loaves","kitchen","baker","egg","olive"])

add("fire","tot",["tent desert night","jerusalem old city","wildfire","flint stones fire","ram","red fox","barley field","ruins burned"])
add("fire","lk",["burning bush","furnace fire","mount sinai","ancient pottery","fire night","hanukkah menorah"])
add("fire","lkd",["lightning","smoke","candelabrum"])
add("fire","ch",["megaphone","dancing","water pouring","siddur prayer book","lightning strike","crowd shouting"])
add("fire","ko",["stone altar ruins","tree grove","red fox","incense smoke","fire flames","lightning","firewood","hanukkah menorah","havdalah candle","wine cup"])

# second-round search terms for cards whose first photos were rejected
Q.update({'oil_tot_1': 'oil lamp burning dark', 'oil_tot_3': 'stone pillar desert', 'oil_tot_5': 'olive oil pouring', 'oil_tot_6': 'olive oil spoon', 'oil_lk_1': 'gold crown', 'oil_lk_4': 'newborn baby hand', 'oil_lkd_0': 'archery bow', 'oil_lkd_1': 'festive table', 'oil_ch_3': 'olive oil drop', 'oil_ch_5': 'millstone ancient', 'oil_ko_0': 'blueprint drawing', 'oil_ko_1': 'olive oil glass bottle', 'oil_ko_8': 'oil lamps row', 'stones_tot_1': 'onyx gemstone', 'stones_tot_2': 'precious stones', 'stones_tot_4': 'slingshot stone', 'stones_tot_5': 'pebbles hand', 'stones_lk_3': 'carmel mountain haifa', 'stones_lkd_0': 'onyx stones', 'stones_ch_0': 'river crossing', 'stones_ch_3': 'man carrying stone', 'stones_ko_0': 'ancient stone platform', 'stones_ko_2': 'engraved stone', 'stones_ko_5': 'stone tablet', 'stones_ko_7': 'measuring tape', 'dreams_tot_3': 'golden crown king', 'dreams_lk_3': 'iron ore gold', 'dreams_lk_4': 'wooden ladder', 'dreams_ch_5': 'myrtle bush', 'dreams_ko_6': 'young shepherd', 'dreams_ko_7': 'calendar pages', 'coins_lk_3': 'samaria hills', 'coins_lk_4': 'dry pit hole ground', 'coins_ko_1': 'boy child portrait', 'coins_ko_2': 'silver bars', 'coins_ko_5': 'gift box', 'coins_ko_7': 'small copper coin', 'names_tot_1': 'ear listening', 'names_tot_3': 'reed basket', 'names_tot_4': 'right hand', 'names_tot_5': 'babylon ruins', 'names_tot_6': 'furnace flames', 'names_lkd_1': 'dawn sunrise', 'names_ch_1': 'sunrise dawn river', 'names_ko_2': 'old man beard portrait', 'bread_ch_0': 'sickle wheat harvest', 'bread_ko_2': 'bread loaf', 'bread_ko_5': 'two bread loaves', 'bread_ko_6': 'home kitchen bread', 'bread_ko_7': 'bakery', 'fire_tot_0': 'desert tent', 'fire_tot_3': 'flint stones', 'fire_tot_4': 'ram sheep horns', 'fire_tot_7': 'burned ruins', 'fire_lk_0': 'bush fire', 'fire_lk_1': 'furnace fire', 'fire_lk_5': 'hanukkah candles', 'fire_ch_0': 'mount carmel', 'fire_ch_1': 'dancing silhouette', 'fire_ch_2': 'water pouring jug', 'fire_ch_5': 'crowd mountain', 'fire_ko_7': 'hanukkah menorah candles'})
# Where & When place photos
Q.update({'oil_hs_0': 'Bethlehem panorama', 'stones_hs_0': 'Mount Carmel Muhraka', 'dreams_hs_0': 'Gibeon al-Jib', 'coins_hs_0': 'Cave of the Patriarchs Hebron', 'names_hs_0': 'Jabbok river Zarqa', 'bread_hs_0': 'Jericho oasis', 'fire_hs_0': 'Temple Mount Jerusalem aerial'})

# later-history cards
Q.update({'dreams_x_0': 'large oak tree field', 'dreams_x_1': 'colossal ancient statue', 'stones_x_0': "Rachel's Tomb Bethlehem", 'names_x_0': 'Mandragora officinarum mandrake', 'names_x_1': 'gray wolf', 'names_x_2': 'Rashi script', 'names_x_3': 'Medzhybizh synagogue', 'names_x_4': 'tefillin', 'fire_x_0': 'ancient chariot relief', 'fire_x_1': 'yahrzeit candle', 'fire_x_2': 'Lag BaOmer bonfire', 'fire_x_3': 'Bedikat chametz'})
Q.update({'coins_x_0': 'Israeli new shekel coin', 'coins_x_1': 'United States one-dollar bill', 'coins_x_2': 'gold wedding ring'})
Q.update({'oil_x_0': 'Mishneh Torah manuscript Maimonides', 'oil_x_1': 'Remuh Synagogue Krakow', 'oil_x_2': 'Independence Hall Philadelphia', 'oil_x_3': 'Hanukkah menorah public square night'})

Q.update({'fb_mivtzoim_0': 'tefillin', 'fb_mivtzoim_1': 'tzedakah box', 'fb_mivtzoim_2': 'mezuzah doorpost', 'fb_mivtzoim_3': 'Jewish books siddur shelf', 'fb_mivtzoim_4': 'Shabbat candles', 'fb_mivtzoim_5': 'kosher kitchen', 'fb_mivtzoim_6': 'Jewish school children classroom', 'fb_mivtzoim_7': 'sofer writing Torah scroll', 'fb_mivtzoim_8': 'Mitzvah tank', 'fb_mivtzoim_9': 'Western Wall tefillin', 'fb_mivtzoim_10': 'yellow moving truck', 'fb_mivtzoim_11': 'New York Times Building 1913', 'fb_mivtzoim_12': 'Eastern Parkway Brooklyn', 'fb_mivtzoim_13': 'Torah scroll letters', 'fb_mivtzoim_hs': 'Western Wall plaza', 'fb_shluchim_0': 'Delaware River', 'fb_shluchim_1': 'Melbourne skyline', 'fb_shluchim_2': 'Melbourne 1960s', 'fb_shluchim_3': 'Kfar Chabad', 'fb_shluchim_4': 'Nidhe Israel Synagogue Barbados', 'fb_shluchim_5': '770 Eastern Parkway', 'fb_shluchim_6': 'Minneapolis skyline', 'fb_shluchim_7': 'Los Angeles 1960s', 'fb_shluchim_8': 'Maracaibo', 'fb_shluchim_9': 'Alaska pipeline', 'fb_shluchim_10': 'Havana Capitolio', 'fb_shluchim_11': 'Shepparton', 'fb_shluchim_12': 'Boeing 707', 'fb_shluchim_13': 'old suitcase', 'fb_shluchim_hs': 'Melbourne Flinders Street', 'fb_tanya_0': 'Slavuta', 'fb_tanya_1': 'vintage radio', 'fb_tanya_2': 'Tanya book', 'fb_tanya_3': 'letterpress printing press', 'fb_tanya_4': 'Beirut', 'fb_tanya_5': "Grenada St. George's", 'fb_tanya_6': 'Tehran', 'fb_tanya_7': 'Hebrew book title page', 'fb_tanya_8': 'Cairo', 'fb_tanya_9': 'Great Wall of China', 'fb_tanya_10': 'Sao Paulo', 'fb_tanya_11': 'Moscow Red Square', 'fb_tanya_12': 'photocopier', 'fb_tanya_13': 'Lebanon mountains', 'fb_tanya_hs': 'Beirut skyline', 'fb_farbrengens_0': 'Riga old town', 'fb_farbrengens_1': '770 Eastern Parkway night', 'fb_farbrengens_2': 'Franklin Avenue Brooklyn', 'fb_farbrengens_3': 'synagogue interior wooden', 'fb_farbrengens_4': 'Albany Avenue Brooklyn', 'fb_farbrengens_5': 'rotary telephone', 'fb_farbrengens_6': 'headphones vintage', 'fb_farbrengens_7': 'vintage television', 'fb_farbrengens_8': 'kiddush cup', 'fb_farbrengens_9': 'shot glass vodka', 'fb_farbrengens_10': 'Crown Heights Brooklyn', 'fb_farbrengens_11': 'Purim megillah', 'fb_farbrengens_12': 'niggun singing hasidic', 'fb_farbrengens_13': 'farbrengen table', 'fb_farbrengens_hs': 'Riga panorama', 'fb_seven70_0': '770 Eastern Parkway', 'fb_seven70_1': 'Brooklyn 1940s street', 'fb_seven70_2': 'Eastern Parkway', 'fb_seven70_3': 'crowded synagogue', 'fb_seven70_4': 'library bookshelves old', 'fb_seven70_5': 'building construction site', 'fb_seven70_6': 'cornerstone laying ceremony', 'fb_seven70_7': 'Hebrew booklet', 'fb_seven70_8': 'old elevator door', 'fb_seven70_9': 'long corridor', 'fb_seven70_10': 'courtyard brick building', 'fb_seven70_11': 'charity box', 'fb_seven70_12': 'water well', 'fb_seven70_13': 'glass display case books', 'fb_seven70_hs': '770 Eastern Parkway building', 'fb_igros_0': 'old letters archive', 'fb_igros_1': 'Paris 1930s', 'fb_igros_2': 'stack of envelopes', 'fb_igros_3': 'typewriter', 'fb_igros_4': 'fountain pen writing', 'fb_igros_5': 'book binding', 'fb_igros_6': 'Hebrew books shelf', 'fb_igros_7': 'mail sacks', 'fb_igros_8': 'carbon paper', 'fb_igros_9': 'rubber stamp', 'fb_igros_10': 'handwritten letter Hebrew', 'fb_igros_11': 'wall clock', 'fb_igros_12': 'mailbox USA', 'fb_igros_13': 'reading glasses letter', 'fb_igros_hs': 'Crown Heights Kingston Avenue', 'fb_russia_0': 'Shpalernaya Street', 'fb_russia_1': 'Lviv railway station', 'fb_russia_2': 'Moscow Choral Synagogue', 'fb_russia_3': 'parcel post package', 'fb_russia_4': 'mikveh', 'fb_russia_5': 'shoe polish tin', 'fb_russia_6': 'Marina Roshcha synagogue', 'fb_russia_7': 'Tbilisi Great Synagogue', 'fb_russia_8': 'Tashkent', 'fb_russia_9': 'Rostov-on-Don', 'fb_russia_10': 'glass jars', 'fb_russia_11': 'Kremlin', 'fb_russia_12': 'Iron Curtain border fence', 'fb_russia_13': 'Saint Petersburg Neva', 'fb_russia_hs': 'Saint Petersburg panorama'})

if __name__ == "__main__":
    print(len(Q))
Q.update({
'fb_yudshvat_0':'memorial candle','fb_yudshvat_1':'kiddush cup wine','fb_yudshvat_2':'Hebrew manuscript','fb_yudshvat_3':'Brooklyn Avenue','fb_yudshvat_4':'handwritten letter envelope','fb_yudshvat_5':'brick house Brooklyn','fb_yudshvat_6':'signed document quill','fb_yudshvat_7':'crown','fb_yudshvat_8':'stethoscope','fb_yudshvat_9':'Psalms book','fb_yudshvat_10':'notepad pen','fb_yudshvat_11':'long table white tablecloth','fb_yudshvat_12':'old man beard portrait drawing','fb_yudshvat_13':'old newspaper','fb_yudshvat_hs':'Eastern Parkway Brooklyn',
'fb_rebbetzin_0':'Belarus village wooden houses','fb_rebbetzin_1':'telegram vintage','fb_rebbetzin_2':'Rostov-on-Don','fb_rebbetzin_3':'Leningrad 1920s','fb_rebbetzin_4':'antique key','fb_rebbetzin_5':'Warsaw old town','fb_rebbetzin_6':'Berlin Brandenburg Gate','fb_rebbetzin_7':'Statue of Liberty','fb_rebbetzin_8':'Lubyavichi','fb_rebbetzin_9':'Paris Seine','fb_rebbetzin_10':'Nice France promenade','fb_rebbetzin_11':'tulips','fb_rebbetzin_12':'Riga cathedral','fb_rebbetzin_13':'President Street Brooklyn','fb_rebbetzin_hs':'Warsaw panorama',
'fb_levik_0':'Gomel','fb_levik_1':'Mykolaiv','fb_levik_2':'matzah','fb_levik_3':'Dnipro city','fb_levik_4':'Kremlin Moscow','fb_levik_5':'old door night','fb_levik_6':'Kazakhstan steppe','fb_levik_7':'Almaty mountains','fb_levik_8':'ink bottle','fb_levik_9':'synagogue Mykolaiv','fb_levik_10':'inkwell quill','fb_levik_11':'Zohar book','fb_levik_12':'Almaty','fb_levik_13':'Torah study books','fb_levik_hs':'Kazakhstan steppe village',
'fb_berlin_0':'Berlin 1920s','fb_berlin_1':'Humboldt University Berlin','fb_berlin_2':'Warsaw old town','fb_berlin_3':'Berlin railway station old','fb_berlin_4':'doctor bag vintage','fb_berlin_5':'Reichstag building','fb_berlin_6':'Eiffel Tower','fb_berlin_7':'Vichy France','fb_berlin_8':'old seminary building Berlin','fb_berlin_9':'old library reading room','fb_berlin_10':'physics laboratory vintage','fb_berlin_11':'Schrodinger equation','fb_berlin_12':'telegram','fb_berlin_13':'letter writing desk','fb_berlin_hs':'Paris rooftops',
'fb_america_0':'1939 map Europe','fb_america_1':'New York harbor','fb_america_2':'steam train France','fb_america_3':'etrog citron','fb_america_4':'passport visa stamp','fb_america_5':'Lisbon harbor','fb_america_6':'Staten Island pier','fb_america_7':'shot glass','fb_america_8':'Vichy France park','fb_america_9':'Nice France','fb_america_10':'State Department building','fb_america_11':'typewriter office','fb_america_12':'ocean liner','fb_america_13':'Jewish school','fb_america_hs':'Lisbon Tagus',
'fb_yudtes_0':'Mezhyrich','fb_yudtes_1':'Tanya book','fb_yudtes_2':'Vilnius old town','fb_yudtes_3':'Paul I of Russia coin','fb_yudtes_4':'horse carriage black','fb_yudtes_5':'Peter and Paul Fortress','fb_yudtes_6':'old wooden house St Petersburg','fb_yudtes_7':'old letter Hebrew','fb_yudtes_8':'old man beard drawing','fb_yudtes_9':'Berdychiv','fb_yudtes_10':'quill parchment','fb_yudtes_11':'Liozna','fb_yudtes_12':'Saint Petersburg Neva','fb_yudtes_13':'candle flame','fb_yudtes_hs':'Peter and Paul Fortress aerial',
'fb_lagbomer_0':'children rally','fb_lagbomer_1':'singing children','fb_lagbomer_2':'school bus vintage','fb_lagbomer_3':'Medzhybizh','fb_lagbomer_4':'vintage radio microphone','fb_lagbomer_5':'parade floats','fb_lagbomer_6':'skywriting plane','fb_lagbomer_7':'commemorative coin','fb_lagbomer_8':'candy','fb_lagbomer_9':'parade marching band','fb_lagbomer_10':'stopwatch','fb_lagbomer_11':'radio studio microphone','fb_lagbomer_12':'dollar bills','fb_lagbomer_13':'bow and arrow','fb_lagbomer_hs':'Eastern Parkway Brooklyn',
'fb_tzivos_0':'Torah scroll','fb_tzivos_1':'father and child','fb_tzivos_2':'matzah ball soup','fb_tzivos_3':'megaphone','fb_tzivos_4':'medal ribbon','fb_tzivos_5':'Simchat Torah dancing','fb_tzivos_6':'mailbox letters','fb_tzivos_7':'military rank insignia','fb_tzivos_8':'Hanukkah menorah','fb_tzivos_9':'shield emblem','fb_tzivos_10':'Rachel tomb','fb_tzivos_11':'Cave of the Patriarchs','fb_tzivos_12':'Western Wall','fb_tzivos_13':'children singing','fb_tzivos_hs':'Eastern Parkway Brooklyn'})
