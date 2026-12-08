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

if __name__ == "__main__":
    print(len(Q))
