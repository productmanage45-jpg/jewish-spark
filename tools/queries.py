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

if __name__ == "__main__":
    print(len(Q))
