import re
s=open('data.js').read()
old="which put him in Columbia, Missouri about 1948 to 1951, and is how a Washington newspaperman came to marry a St. Louis woman. He joined the Post in 1952."
new="He joined the Post in 1952. Where exactly he was in 1950 is unsettled: the commissioned report has him living that year with his aunt Tissa Markusfeld in Knickerbocker Village in New York and attending Columbia, which sits awkwardly beside the Post\u2019s Missouri. Both may be true in sequence. Either way, how a Washington newspaperman met a woman from St. Louis is still unexplained."
assert s.count(old)==1, s.count(old)
s=s.replace(old,new)
old2="Two clues point the way, and both are surnames hiding inside given names: her own middle name, Jule, and her son\u2019s name, Gunther, which the family confirms is a surname from her side. A Davis who married a Gunther in St. Louis in the early 1920s is what to look for."
new2="Two clues point the way, and both are surnames hiding inside given names: her own middle name, Jule, and her son\u2019s name, Gunther, which the family confirms is a surname from her side. In December 2026 a search of the Social Security applications index turned up one strong candidate for her own record \u2014 an Ann Jule Davis, born in Missouri, who died in 2001, and the only woman in the whole national index with that combination of forename, middle name, surname and birth state. Her application papers would name both of her parents outright."
assert s.count(old2)==1
s=s.replace(old2,new2)
open('data.js','w').write(s)
print('ok')
